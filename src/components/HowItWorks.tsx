import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    title: "Copy your address",
    body: "Click Copy to grab a fresh, random address. It is ready the moment you see it.",
  },
  {
    title: "Use it anywhere",
    body: "Paste it into any sign-up, free trial or download form that asks for an email.",
  },
  {
    title: "Read, then forget",
    body: "Open messages right in your browser. When the timer ends, the inbox closes and its messages are deleted.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Three steps. Under a minute."
          description="No setup and nothing to learn."
        />

        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 100}>
                <span className="grid size-12 place-items-center rounded-full bg-indigo-600 font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
