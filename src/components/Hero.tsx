import Reveal from "./Reveal";
import Inbox from "./Inbox";
import { Icon } from "./icons";

const POINTS = ["No account needed", "No credit card", "Expires in 10 minutes"];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-linear-to-b from-indigo-50/60 via-white to-white pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div className="text-center lg:text-left">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm text-slate-600 ring-1 ring-slate-200">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
              Free, instant and no sign-up
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              A temporary email address in one click.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-600 lg:mx-0">
              Temp Mail gives you a free, disposable inbox for sign-ups, trials and downloads. Use it, then let it
              disappear. Your real inbox stays clean.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
              <a href="#inbox" className="btn-primary">
                Get a free address
                <Icon name="arrow-right" className="size-4" />
              </a>
              <a href="#how-it-works" className="btn-secondary">
                How it works
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500 lg:justify-start">
              {POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Icon name="check" className="size-4 text-emerald-600" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div id="inbox" className="mx-auto w-full max-w-md scroll-mt-24 lg:max-w-none">
            <Inbox />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
