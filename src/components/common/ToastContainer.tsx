import React from 'react';
import { useDatabase } from '../../context/DatabaseContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useDatabase();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-2 pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
          error: <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />,
          info: <Info className="w-5 h-5 text-forest-600 shrink-0" />,
          warning: <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
        };

        const bgStyles = {
          success: 'bg-white border-emerald-200 text-slate-800 shadow-premium',
          error: 'bg-white border-rose-200 text-slate-800 shadow-premium',
          info: 'bg-white border-forest-200 text-slate-800 shadow-premium',
          warning: 'bg-white border-amber-200 text-slate-800 shadow-premium'
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-xl border max-w-sm sm:max-w-md ${bgStyles[toast.type]} animate-in slide-in-from-bottom-3 duration-200`}
          >
            <div className="flex items-center space-x-3">
              {icons[toast.type]}
              <p className="text-xs sm:text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-3 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
