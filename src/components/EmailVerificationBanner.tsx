import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const EmailVerificationBanner: React.FC = () => {
  const { user, resendVerification, verificationSent } = useAuth();
  const [isSending, setIsSending] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  // If no user, or user is already verified (e.g. Google accounts), or dismissed
  if (!user || user.emailVerified || dismissed) {
    return null;
  }

  const handleResend = async () => {
    setIsSending(true);
    setMsg(null);
    try {
      await resendVerification();
      setMsg('Verification email sent! Please check your inbox & spam folder.');
    } catch (err: any) {
      setMsg(err.message || 'Failed to send verification email.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-[#fde047] border-b-2 border-[#1b1c19] text-[#1b1c19] px-4 py-2.5 text-xs font-sans shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 z-40 relative">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-lg text-[#1b1c19] shrink-0 font-bold">
          mark_email_unread
        </span>
        <div>
          <span className="font-bold font-label-caps">Email Verification Required: </span>
          <span>
            We sent a verification link to <strong className="font-mono">{user.email}</strong>. Please check your inbox.
          </span>
          {msg && (
            <span className="block font-bold text-[#006e06] mt-0.5 font-mono">
              ✓ {msg}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
        <button
          onClick={handleResend}
          disabled={isSending || verificationSent}
          className="bg-[#1b1c19] text-white px-3 py-1 font-label-caps text-[11px] font-bold hover:bg-[#333] transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-1"
        >
          {isSending ? (
            <>
              <span className="material-symbols-outlined text-xs animate-spin">
                progress_activity
              </span>
              Sending...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-xs">send</span>
              {verificationSent || msg ? 'Resent Email' : 'Resend Email'}
            </>
          )}
        </button>

        <button
          onClick={() => setDismissed(true)}
          className="text-[#1b1c19] hover:bg-black/10 p-1 cursor-pointer"
          title="Dismiss banner"
        >
          <span className="material-symbols-outlined text-sm">close</span>
        </button>
      </div>
    </div>
  );
};
