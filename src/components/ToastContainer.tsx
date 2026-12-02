import React from 'react';
import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-[340px] w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-white/14 bg-[#141417]/95 px-4 py-3.5 shadow-2xl backdrop-blur-xl transition-all duration-200"
        >
          <div
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              toast.tone === 'accent'
                ? 'bg-[#D9541E] text-white'
                : toast.tone === 'error'
                ? 'bg-red-500/20 text-red-300'
                : 'bg-white text-[#0B0B0C]'
            }`}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white leading-snug">{toast.title}</p>
            {toast.subtitle && (
              <p className="mt-0.5 text-xs text-[#9A9A9F] truncate">{toast.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#9A9A9F] hover:text-white transition-colors p-0.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
