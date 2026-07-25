import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  sendEmailVerification,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  error: string | null;
  signUpWithEmail: (name: string, email: string, pass: string) => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resendVerification: () => Promise<void>;
  clearError: () => void;
  verificationSent: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function formatAuthError(error: any): string {
  if (!error) return 'An unknown error occurred.';
  const code = error.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email address is already registered. Please log in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please verify and try again.';
    case 'auth/user-not-found':
      return 'No account found with this email address. Please sign up.';
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing. Please try again.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Attempting redirect...';
    case 'auth/network-request-failed':
      return 'Network connection issue. Please check your internet connection.';
    case 'auth/too-many-requests':
      return 'Too many failed login attempts. Please wait a moment and try again.';
    case 'auth/user-disabled':
      return 'This user account has been disabled.';
    default:
      return error.message || 'Authentication failed. Please try again.';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [verificationSent, setVerificationSent] = useState<boolean>(false);

  // Sync or create user profile document in Firestore
  const syncProfileDoc = async (currentUser: User, fallbackName?: string): Promise<UserProfile> => {
    const userRef = doc(db, 'users', currentUser.uid);
    try {
      const docSnap = await getDoc(userRef);
      if (docSnap.exists()) {
        const data = docSnap.data() as UserProfile;
        setUserProfile(data);
        return data;
      } else {
        const newProfile: UserProfile = {
          uid: currentUser.uid,
          name: currentUser.displayName || fallbackName || currentUser.email?.split('@')[0] || 'User',
          email: currentUser.email || '',
          plan: 'free',
          createdAt: new Date().toISOString(),
        };
        await setDoc(userRef, newProfile);
        setUserProfile(newProfile);
        return newProfile;
      }
    } catch (err: any) {
      console.error('Error syncing profile doc:', err);
      // Fallback local state if Firestore write/read is offline or delayed
      const fallbackProfile: UserProfile = {
        uid: currentUser.uid,
        name: currentUser.displayName || fallbackName || 'User',
        email: currentUser.email || '',
        plan: 'free',
        createdAt: new Date().toISOString(),
      };
      setUserProfile(fallbackProfile);
      return fallbackProfile;
    }
  };

  useEffect(() => {
    // Check for redirect result from Google sign in
    getRedirectResult(auth)
      .then(async (result) => {
        if (result?.user) {
          await syncProfileDoc(result.user);
        }
      })
      .catch((err) => {
        console.error('Google redirect result error:', err);
      });

    // Listen to Firebase auth state
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await syncProfileDoc(currentUser);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const clearError = () => setError(null);

  const signUpWithEmail = async (name: string, email: string, pass: string) => {
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const newUser = userCredential.user;

      // Update Firebase Auth profile displayName
      if (name) {
        await updateProfile(newUser, { displayName: name });
      }

      // Create matching user profile document in Firestore under users/{uid}
      await syncProfileDoc(newUser, name);

      // Requirement 7: Send email verification
      try {
        await sendEmailVerification(newUser);
        setVerificationSent(true);
      } catch (verr) {
        console.warn('Could not send verification email immediately:', verr);
      }
    } catch (err: any) {
      const formatted = formatAuthError(err);
      setError(formatted);
      throw new Error(formatted);
    }
  };

  const loginWithEmail = async (email: string, pass: string) => {
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      await syncProfileDoc(userCredential.user);
    } catch (err: any) {
      const formatted = formatAuthError(err);
      setError(formatted);
      throw new Error(formatted);
    }
  };

  const signInWithGoogle = async () => {
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        await syncProfileDoc(result.user);
      }
    } catch (err: any) {
      if (err.code === 'auth/popup-blocked' || err.code === 'auth/popup-closed-by-user') {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr: any) {
          const formatted = formatAuthError(redirectErr);
          setError(formatted);
          throw new Error(formatted);
        }
      }
      const formatted = formatAuthError(err);
      setError(formatted);
      throw new Error(formatted);
    }
  };

  const logout = async () => {
    setError(null);
    try {
      await signOut(auth);
      setUser(null);
      setUserProfile(null);
    } catch (err: any) {
      setError('Failed to sign out. Please try again.');
    }
  };

  const resendVerification = async () => {
    if (!auth.currentUser) return;
    try {
      await sendEmailVerification(auth.currentUser);
      setVerificationSent(true);
    } catch (err: any) {
      console.error('Failed to resend verification email:', err);
      throw new Error('Failed to send verification email. Please try again later.');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        error,
        signUpWithEmail,
        loginWithEmail,
        signInWithGoogle,
        logout,
        resendVerification,
        clearError,
        verificationSent,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
