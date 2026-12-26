import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { INFO_TOPICS, InfoModalTopic } from '../data/content';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ActionModalProps {
  topic: InfoModalTopic | null;
  onClose: () => void;
}

export const ActionModal: React.FC<ActionModalProps> = ({ topic, onClose }) => {
  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [topic, onClose]);

  const content = topic ? INFO_TOPICS[topic] : null;

  return (
    <AnimatePresence>
      {content && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={content.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C1220]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-slate-900/10 bg-white p-6 shadow-[0_28px_80px_-20px_rgba(12,18,32,0.3)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-[#0C1220]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="pr-8 text-[22px] font-bold tracking-[-0.02em] text-[#0C1220]">
              {content.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{content.subtitle}</p>

            <div className="mt-5 space-y-4">
              {content.points.map((pt) => (
                <div key={pt.heading}>
                  <h4 className="text-[14px] font-semibold text-[#0C1220]">{pt.heading}</h4>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">{pt.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full bg-[#0C1220] px-5 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
