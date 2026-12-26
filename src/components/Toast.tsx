import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, Mail } from 'lucide-react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export type ToastTone = 'success' | 'mail' | 'info';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: ToastTone;
}

interface ToastProps {
  toast: ToastMessage | null;
}

export const Toast: React.FC<ToastProps> = ({ toast }) => {
  const renderIcon = (tone: ToastTone = 'success') => {
    if (tone === 'mail') return <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    if (tone === 'info') return <Info className="h-4 w-4 text-slate-300" aria-hidden="true" />;
    return (
      <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
        <Check className="h-3 w-3 stroke-[2.6]" aria-hidden="true" />
      </span>
    );
  };

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="pointer-events-auto inline-flex max-w-md items-center gap-2.5 rounded-full bg-[#0C1220]/95 px-4 py-2.5 text-[13.5px] font-medium text-white shadow-[0_14px_34px_-10px_rgba(12,18,32,0.45)] backdrop-blur-lg"
          >
            {renderIcon(toast.tone)}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
