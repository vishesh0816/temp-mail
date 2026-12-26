import React from 'react';
import { Download, Globe, ShoppingBag, Wifi } from 'lucide-react';
import privacyPrismImg from '../assets/privacy-prism.jpg';
import { Reveal } from './MotionPrimitives';

const USES = [
  {
    icon: ShoppingBag,
    title: 'Shopping & discount codes',
    text: 'Claim a welcome coupon without getting daily store emails.',
  },
  {
    icon: Download,
    title: 'Quick downloads & guides',
    text: 'Unlock PDFs, recipes, and checklists without giving up your address.',
  },
  {
    icon: Wifi,
    title: 'Café & airport Wi-Fi',
    text: 'Log into public guest Wi-Fi safely while you travel.',
  },
  {
    icon: Globe,
    title: 'Trying new websites',
    text: 'Check out a new app or forum before deciding to share your real email.',
  },
];

export const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="shadow-card overflow-hidden rounded-3xl border border-slate-900/[0.07] bg-[#F5F2EC]">
              <img
                src={privacyPrismImg}
                alt="Frosted translucent glass envelope resting above crisp white paper"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-[62%_50%]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#1D4ED8] uppercase">
              Everyday privacy
            </p>
            <h2 className="mt-3 text-[30px] leading-[1.14] font-bold tracking-[-0.03em] text-[#0C1220] sm:text-[38px]">
              Made for the sites you only visit once.
            </h2>

            <ul className="mt-7 space-y-5">
              {USES.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0C1220] shadow-xs ring-1 ring-slate-900/[0.08]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-[#0C1220]">{item.title}</h3>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
