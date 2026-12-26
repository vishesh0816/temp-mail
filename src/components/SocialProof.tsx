import React from 'react';
import { StaggerGroup, StaggerItem } from './MotionPrimitives';

const STATS = [
  { value: '2.4M+', label: 'People using Temp Mail' },
  { value: '140M+', label: 'Spam emails avoided' },
  { value: '100%', label: 'Free forever' },
];

export const SocialProof: React.FC = () => {
  return (
    <section
      aria-label="Key facts"
      className="border-y border-slate-900/[0.06] bg-white/70 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <StaggerGroup stagger={0.07} className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
          {STATS.map((item) => (
            <StaggerItem key={item.label}>
              <div className="tabular-nums text-[28px] font-extrabold tracking-[-0.03em] text-[#0C1220] sm:text-[32px]">
                {item.value}
              </div>
              <div className="mt-0.5 text-[13.5px] text-slate-500">{item.label}</div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};
