import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';
import { cn } from '../utils/cn';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="border-t border-slate-900/[0.06] bg-[#FAFAF8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#1D4ED8] uppercase">
            FAQ
          </p>
          <h2 className="mt-3 text-[30px] leading-[1.14] font-bold tracking-[-0.03em] text-[#0C1220] sm:text-[38px]">
            Common questions.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-slate-900/[0.08] border-y border-slate-900/[0.08]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-[16px] font-semibold text-[#0C1220] transition-colors group-hover:text-[#1D4ED8]">
                    {item.question}
                  </span>
                  <Plus
                    className={cn(
                      'h-4.5 w-4.5 shrink-0 text-slate-400 transition-transform duration-200',
                      isOpen && 'rotate-45 text-[#0C1220]'
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-6 text-[14.5px] leading-[1.7] text-slate-600">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
