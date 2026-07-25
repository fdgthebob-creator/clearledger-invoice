import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBekhXNuN6p1L-E4o0-5NAtXAdZqxlcqFk',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'clearledgeai.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'clearledgeai',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'clearledgeai.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '582488342860',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:582488342860:web:3a4eb272e6373723564fe9',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-4B9Y7QXD8P',
};

// Initialize Firebase app if not already initialized
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export default app;
