import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const TESTIMONIALS = [
  {
    quote:
      "I use it for every free trial now. My real inbox stopped filling up with promotions I never asked for.",
    name: "Maya Chen",
    role: "Product designer",
    initials: "MC",
  },
  {
    quote: "It's the fastest way I know to get past a sign-up wall. Copy, paste, done.",
    name: "Daniel Okafor",
    role: "Freelance developer",
    initials: "DO",
  },
  {
    quote:
      "My personal email stays personal, and I still get the verification codes I need within seconds.",
    name: "Sofia Rossi",
    role: "Small shop owner",
    initials: "SR",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading id="testimonials-title" eyebrow="Testimonials" title="Simple, and people notice." />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7">
                <blockquote className="flex-1 leading-relaxed text-slate-700">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-6">
                  <span className="grid size-10 place-items-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
