import React from 'react';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

const STEPS = [
  {
    number: '1',
    title: 'Copy your address',
    description: 'A fresh temporary email is already waiting the moment you open the page.',
  },
  {
    number: '2',
    title: 'Use it anywhere',
    description: 'Paste it into any form asking for your email — stores, Wi-Fi, or downloads.',
  },
  {
    number: '3',
    title: 'Read and forget',
    description: 'Grab your code or link right here. The inbox clears itself automatically.',
  },
];

export const ProductShowcase: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#1D4ED8] uppercase">
            How it works
          </p>
          <h2 className="mt-3 text-[30px] leading-[1.14] font-bold tracking-[-0.03em] text-[#0C1220] sm:text-[38px]">
            Three simple steps.
          </h2>
        </Reveal>

        <StaggerGroup stagger={0.08} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <StaggerItem key={step.number} className="h-full">
              <div className="shadow-card flex h-full flex-col rounded-3xl border border-slate-900/[0.07] bg-white p-7 text-center sm:p-8">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF6FF] text-[15px] font-bold text-[#1D4ED8]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-[18px] font-bold tracking-[-0.02em] text-[#0C1220]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};
