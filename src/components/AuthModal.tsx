import React, { useEffect, useState } from 'react';
import { Lock, Mail, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandLogoMark } from './Navbar';

export const AuthFormContent: React.FC<{
  mode: 'login' | 'signup';
  onSwitchMode: (mode: 'login' | 'signup') => void;
  onSuccess?: () => void;
}> = ({ mode, onSwitchMode, onSuccess }) => {
  const { login, showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    login(email.trim(), mode === 'signup' ? name.trim() : undefined);
    onSuccess?.();
  };

  const handleSocial = (provider: string) => {
    login(`member.${provider.toLowerCase()}@chicx.studio`, `${provider} Member`);
    showToast(`Signed in with ${provider}`);
    onSuccess?.();
  };

  return (
    <div className="w-full">
      <div className="flex items-center gap-2.5">
        <BrandLogoMark className="h-8 w-8" />
        <span className="text-sm font-semibold tracking-[0.14em] text-white">CHICX</span>
      </div>

      <h2 className="mt-5 text-2xl sm:text-3xl font-semibold text-white">
        {mode === 'login' ? 'Welcome back' : 'Create your account'}
      </h2>
      <p className="mt-1.5 text-sm text-[#9A9A9F]">
        {mode === 'login'
          ? 'Sign in to access saved pieces, order tracking, and private sales.'
          : 'Join CHICX for early capsule releases and complimentary express delivery.'}
      </p>

      {/* Social Buttons */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleSocial('Google')}
          className="flex items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] py-3 text-xs font-medium text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.48-1.7 4.35-5.27 4.35-3.17 0-5.76-2.62-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.01.77 3.7 1.43l2.52-2.43C16.77 4.13 14.68 3.2 12.17 3.2 7.2 3.2 3.17 7.23 3.17 12.2s4.03 9 9 9c5.2 0 8.64-3.66 8.64-8.8 0-.59-.06-1.04-.14-1.3z"
            />
          </svg>
          <span>Google</span>
        </button>
        <button
          type="button"
          onClick={() => handleSocial('Apple')}
          className="flex items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] py-3 text-xs font-medium text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
          <span>Apple</span>
        </button>
      </div>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/[0.08]" />
        <span className="text-xs text-[#6C6C72]">or with email</span>
        <span className="h-px flex-1 bg-white/[0.08]" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        {mode === 'signup' && (
          <div>
            <label htmlFor="auth-name" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6C72]" />
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded-full border border-white/[0.12] bg-[#18181C] py-3 pl-11 pr-4 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40 transition-colors"
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6C72]" />
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@domain.com"
              className="w-full rounded-full border border-white/[0.12] bg-[#18181C] py-3 pl-11 pr-4 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40 transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6C72]" />
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              className="w-full rounded-full border border-white/[0.12] bg-[#18181C] py-3 pl-11 pr-4 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40 transition-colors"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="px-3 text-xs text-[#F28258]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-2 w-full rounded-full bg-white py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
        >
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-[#9A9A9F]">
        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
        <button
          type="button"
          onClick={() => onSwitchMode(mode === 'login' ? 'signup' : 'login')}
          className="font-medium text-white underline underline-offset-4 hover:text-[#D9541E] transition-colors cursor-pointer"
        >
          {mode === 'login' ? 'Sign up' : 'Log in'}
        </button>
      </p>
    </div>
  );
};

export const AuthModal: React.FC = () => {
  const { authModalMode, setAuthModalMode } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && authModalMode) setAuthModalMode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalMode, setAuthModalMode]);

  if (!authModalMode) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={authModalMode === 'login' ? 'Login to CHICX' : 'Sign up for CHICX'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
        onClick={() => setAuthModalMode(null)}
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/[0.12] bg-[#111114] p-7 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={() => setAuthModalMode(null)}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#9A9A9F] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <AuthFormContent
          mode={authModalMode}
          onSwitchMode={(next) => setAuthModalMode(next)}
          onSuccess={() => setAuthModalMode(null)}
        />
      </div>
    </div>
  );
};
