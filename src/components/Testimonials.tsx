import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS, Testimonial } from '../data/content';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

const TestimonialAvatar: React.FC<{ person: Testimonial }> = ({ person }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[12px] font-bold text-[#1D4ED8]">
        {person.initials}
      </span>
    );
  }

  return (
    <img
      src={person.avatar}
      alt={person.name}
      width={36}
      height={36}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-9 w-9 shrink-0 rounded-full object-cover object-top ring-1 ring-slate-900/10"
    />
  );
};

export const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="border-t border-slate-900/[0.06] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#1D4ED8] uppercase">
            Kind words
          </p>
          <h2 className="mt-3 text-[30px] leading-[1.14] font-bold tracking-[-0.03em] text-[#0C1220] sm:text-[38px]">
            Trusted by everyday people.
          </h2>
        </Reveal>

        <StaggerGroup stagger={0.08} className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((person) => (
            <StaggerItem key={person.id} className="h-full">
              <figure className="shadow-card flex h-full flex-col justify-between rounded-3xl border border-slate-900/[0.07] bg-[#FAFAF8]/65 p-7">
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-[14.5px] leading-[1.68] text-slate-700">
                    “{person.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3">
                  <TestimonialAvatar person={person} />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-semibold text-[#0C1220]">
                      {person.name}
                    </div>
                    <div className="truncate text-[12.5px] text-slate-500">{person.role}</div>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};
