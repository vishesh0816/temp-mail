import React from 'react';
import { Clock, Copy, ShieldCheck, Zap } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant, no sign-up',
    description: 'Skip passwords, forms, and personal details. Open Temp Mail and start right away.',
  },
  {
    icon: Copy,
    title: 'One-click code copy',
    description: 'Verification codes and discount coupons pop right to the top so you can grab them fast.',
  },
  {
    icon: ShieldCheck,
    title: 'Blocks spam & trackers',
    description: 'Keep marketing blasts and hidden email trackers far away from your real inbox.',
  },
  {
    icon: Clock,
    title: 'Auto-deletes cleanly',
    description: 'Your messages disappear automatically after your session — nothing lingers behind.',
  },
];

export const Features: React.FC = () => {
  return (
    <section
      id="features"
      className="border-y border-slate-900/[0.06] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#1D4ED8] uppercase">
            Features
          </p>
          <h2 className="mt-3 text-[30px] leading-[1.14] font-bold tracking-[-0.03em] text-[#0C1220] sm:text-[38px]">
            Simple by design.
          </h2>
          <p className="mt-3 text-[16px] text-slate-600">
            Just the essentials you need for a calmer inbox—nothing confusing or cluttered.
          </p>
        </Reveal>

        <StaggerGroup stagger={0.07} className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title} className="h-full">
                <div className="shadow-card hover:shadow-card-hover h-full rounded-3xl border border-slate-900/[0.07] bg-[#FAFAF8]/65 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:p-8">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs ring-1 ring-slate-900/[0.07]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[19px] font-bold tracking-[-0.02em] text-[#0C1220]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};
