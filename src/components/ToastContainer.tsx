import React from 'react';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'warning'
            ? AlertTriangle
            : toast.type === 'error'
            ? XCircle
            : Info;
        const iconColor =
          toast.type === 'success'
            ? 'text-[#27866D]'
            : toast.type === 'warning'
            ? 'text-[#D99C35]'
            : toast.type === 'error'
            ? 'text-[#C85858]'
            : 'text-[#2C5058]';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto bg-white border border-[#DEE7E4] shadow-lg rounded-lg px-4 py-3 flex items-start gap-3 transition-all"
          >
            <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#243A40] leading-snug">{toast.title}</p>
              {toast.message && (
                <p className="text-[12px] text-[#647B80] mt-0.5 leading-snug">{toast.message}</p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-[#647B80] hover:text-[#243A40] p-0.5 rounded shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
