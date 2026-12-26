import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ctaVaultImg from '../assets/cta-vault.jpg';
import { Reveal } from './MotionPrimitives';
import { ToastTone } from './Toast';

interface FinalCTAProps {
  onGenerateFresh: () => void;
  onNotify: (text: string, tone?: ToastTone) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onGenerateFresh, onNotify }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setJoined(true);
    onNotify('You are subscribed to monthly privacy tips!', 'success');
  };

  return (
    <section className="bg-gradient-to-b from-[#FAFAF8] to-[#F4F4F0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#0A0E17] px-6 py-12 text-white shadow-[0_28px_72px_-24px_rgba(10,14,23,0.45)] sm:px-12 sm:py-16 lg:px-16">
            <img
              src={ctaVaultImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-50 sm:opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0E17] via-[#0A0E17]/90 to-[#0A0E17]/25"
            />

            <div className="relative z-10 max-w-md">
              <h2 className="text-[30px] leading-[1.1] font-extrabold tracking-[-0.03em] text-white sm:text-[40px]">
                Ready for a quieter inbox?
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-slate-300">
                Always free, with nothing to unlock. Grab a fresh address anytime you need one.
              </p>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onGenerateFresh}
                className="group mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#0C1220] transition-colors hover:bg-[#EFF6FF]"
              >
                <span>Get a fresh address</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.button>

              <div className="mt-9 border-t border-white/10 pt-6">
                {!joined ? (
                  <form onSubmit={handleSubmit} noValidate>
                    <label htmlFor="tips-email" className="block text-[13px] text-slate-300">
                      Get one short privacy tip a month
                    </label>
                    <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                      <input
                        id="tips-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="you@example.com"
                        className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 text-[14px] text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-[#1D4ED8] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
                      >
                        Subscribe
                      </button>
                    </div>
                    {error && <p className="mt-2 text-[12.5px] text-amber-300">{error}</p>}
                  </form>
                ) : (
                  <div className="flex items-center gap-2.5 text-[14px] text-emerald-300">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
                    <span>Thanks for joining — see you next month.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
