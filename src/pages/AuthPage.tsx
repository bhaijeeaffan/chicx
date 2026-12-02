import React from 'react';
import { AuthFormContent } from '../components/AuthModal';
import { useStore } from '../context/StoreContext';

export const AuthPage: React.FC<{ mode: 'login' | 'signup' }> = ({ mode }) => {
  const { navigate } = useStore();

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="w-full max-w-md rounded-[32px] border border-white/[0.1] bg-[#121215] p-7 sm:p-9 shadow-2xl">
        <AuthFormContent
          mode={mode}
          onSwitchMode={(next) => navigate(next === 'login' ? '/login' : '/signup')}
          onSuccess={() => navigate('/')}
        />
      </div>
    </div>
  );
};
