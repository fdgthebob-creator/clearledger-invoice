import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const AuthView: React.FC = () => {
  const { signUpWithEmail, loginWithEmail, signInWithGoogle, error, clearError } = useAuth();

  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Local inline validation errors
  const [localErrors, setLocalErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    form?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const errors: typeof localErrors = {};
    clearError();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === 'signup') {
      if (!name.trim()) {
        errors.name = 'Please enter your full name.';
      }
    }

    if (!email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      errors.email = 'Please enter a valid email address (e.g. name@example.com).';
    }

    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters long.';
    }

    if (mode === 'signup') {
      if (!confirmPassword) {
        errors.confirmPassword = 'Please confirm your password.';
      } else if (password !== confirmPassword) {
        errors.confirmPassword = 'Passwords do not match.';
      }
    }

    setLocalErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setLocalErrors({});

    try {
      if (mode === 'signup') {
        await signUpWithEmail(name.trim(), email.trim(), password);
      } else {
        await loginWithEmail(email.trim(), password);
      }
    } catch (err: any) {
      // AuthContext handles formatting Firebase error string
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleAuth = async () => {
    clearError();
    setLocalErrors({});
    setIsGoogleSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      // Handled in AuthContext
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  const toggleMode = (newMode: 'signup' | 'login') => {
    setMode(newMode);
    clearError();
    setLocalErrors({});
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] flex flex-col justify-center items-center px-4 py-12 paper-texture">
      {/* Brand Header */}
      <div className="text-center mb-8 max-w-md">
        <div className="inline-flex items-center gap-2 mb-2 bg-[#fde047] border border-[#1b1c19] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-sm text-[#1b1c19]">receipt_long</span>
          CLEARLEDGER AI
        </div>
        <h1 className="font-display-md text-3xl sm:text-4xl text-[#1b1c19] font-bold">
          {mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}
        </h1>
        <p className="text-xs text-[#444748] mt-2 leading-relaxed">
          {mode === 'signup'
            ? 'Sign up for free to automate invoice tracking, extraction, and financial ledgers.'
            : 'Log in to access your saved invoices, shop settings, and financial exports.'}
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md bg-white border-2 border-[#1b1c19] p-6 sm:p-8 shadow-md">
        {/* Sign Up / Login Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#f0eee9] border border-[#1b1c19]/20 mb-6">
          <button
            type="button"
            onClick={() => toggleMode('signup')}
            className={`py-2 text-xs font-label-caps font-bold transition-all cursor-pointer ${
              mode === 'signup'
                ? 'bg-[#1b1c19] text-white shadow-xs'
                : 'text-[#444748] hover:text-[#1b1c19]'
            }`}
          >
            SIGN UP
          </button>
          <button
            type="button"
            onClick={() => toggleMode('login')}
            className={`py-2 text-xs font-label-caps font-bold transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-[#1b1c19] text-white shadow-xs'
                : 'text-[#444748] hover:text-[#1b1c19]'
            }`}
          >
            LOG IN
          </button>
        </div>

        {/* Global Error Alert Banner */}
        {error && (
          <div className="mb-6 p-3 bg-[#ed4a15]/10 border border-[#ed4a15] text-[#ed4a15] text-xs font-sans flex items-start gap-2">
            <span className="material-symbols-outlined text-base shrink-0 mt-0.5">error</span>
            <div>
              <p className="font-bold font-label-caps">Authentication Error</p>
              <p className="mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Google Auth Button */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={isGoogleSubmitting || isSubmitting}
          className="w-full bg-white border-2 border-[#1b1c19] py-3 px-4 flex items-center justify-center gap-3 font-label-caps text-xs text-[#1b1c19] font-bold hover:bg-[#f5f3ee] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mb-6 shadow-xs"
        >
          {isGoogleSubmitting ? (
            <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
          ) : (
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          )}
          {mode === 'signup' ? 'SIGN UP WITH GOOGLE' : 'LOG IN WITH GOOGLE'}
        </button>

        {/* Divider */}
        <div className="relative flex py-2 items-center mb-6">
          <div className="flex-grow border-t border-[#1b1c19]/20"></div>
          <span className="flex-shrink mx-3 font-mono text-[11px] text-[#444748] uppercase">
            or with email
          </span>
          <div className="flex-grow border-t border-[#1b1c19]/20"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1 font-bold">
                FULL NAME <span className="text-[#ed4a15]">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Jane Doe"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (localErrors.name) setLocalErrors((prev) => ({ ...prev, name: undefined }));
                }}
                className={`w-full bg-[#fbf9f4] border p-2.5 font-sans text-sm outline-none transition-colors ${
                  localErrors.name
                    ? 'border-[#ed4a15] bg-[#ed4a15]/5'
                    : 'border-[#1b1c19]/30 focus:border-[#1b1c19] focus:bg-white'
                }`}
              />
              {localErrors.name && (
                <p className="text-[11px] text-[#ed4a15] mt-1 font-medium">{localErrors.name}</p>
              )}
            </div>
          )}

          <div>
            <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1 font-bold">
              EMAIL ADDRESS <span className="text-[#ed4a15]">*</span>
            </label>
            <input
              type="email"
              placeholder="e.g. jane@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (localErrors.email) setLocalErrors((prev) => ({ ...prev, email: undefined }));
              }}
              className={`w-full bg-[#fbf9f4] border p-2.5 font-sans text-sm outline-none transition-colors ${
                localErrors.email
                  ? 'border-[#ed4a15] bg-[#ed4a15]/5'
                  : 'border-[#1b1c19]/30 focus:border-[#1b1c19] focus:bg-white'
              }`}
            />
            {localErrors.email && (
              <p className="text-[11px] text-[#ed4a15] mt-1 font-medium">{localErrors.email}</p>
            )}
          </div>

          <div>
            <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1 font-bold">
              PASSWORD <span className="text-[#ed4a15]">*</span>
            </label>
            <input
              type="password"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (localErrors.password) setLocalErrors((prev) => ({ ...prev, password: undefined }));
              }}
              className={`w-full bg-[#fbf9f4] border p-2.5 font-sans text-sm outline-none transition-colors ${
                localErrors.password
                  ? 'border-[#ed4a15] bg-[#ed4a15]/5'
                  : 'border-[#1b1c19]/30 focus:border-[#1b1c19] focus:bg-white'
              }`}
            />
            {localErrors.password && (
              <p className="text-[11px] text-[#ed4a15] mt-1 font-medium">{localErrors.password}</p>
            )}
          </div>

          {mode === 'signup' && (
            <div>
              <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1 font-bold">
                CONFIRM PASSWORD <span className="text-[#ed4a15]">*</span>
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (localErrors.confirmPassword)
                    setLocalErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                }}
                className={`w-full bg-[#fbf9f4] border p-2.5 font-sans text-sm outline-none transition-colors ${
                  localErrors.confirmPassword
                    ? 'border-[#ed4a15] bg-[#ed4a15]/5'
                    : 'border-[#1b1c19]/30 focus:border-[#1b1c19] focus:bg-white'
                }`}
              />
              {localErrors.confirmPassword && (
                <p className="text-[11px] text-[#ed4a15] mt-1 font-medium">
                  {localErrors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {/* Submit Button with Loading State */}
          <button
            type="submit"
            disabled={isSubmitting || isGoogleSubmitting}
            className="w-full bg-[#006e06] text-white py-3.5 px-4 font-label-caps text-xs tracking-wider font-bold hover:bg-[#005204] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4 shadow-sm"
          >
            {isSubmitting ? (
              <>
                <span className="material-symbols-outlined text-base animate-spin">
                  progress_activity
                </span>
                {mode === 'signup' ? 'CREATING ACCOUNT...' : 'SIGNING IN...'}
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-base">
                  {mode === 'signup' ? 'person_add' : 'login'}
                </span>
                {mode === 'signup' ? 'CREATE FREE ACCOUNT' : 'LOG IN NOW'}
              </>
            )}
          </button>
        </form>

        {/* Footer switch prompt */}
        <div className="mt-6 text-center text-xs text-[#444748] border-t border-[#1b1c19]/10 pt-4">
          {mode === 'signup' ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => toggleMode('login')}
                className="font-bold text-[#006e06] underline hover:text-black cursor-pointer"
              >
                Log In
              </button>
            </p>
          ) : (
            <p>
              Don't have an account yet?{' '}
              <button
                type="button"
                onClick={() => toggleMode('signup')}
                className="font-bold text-[#006e06] underline hover:text-black cursor-pointer"
              >
                Sign Up
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
