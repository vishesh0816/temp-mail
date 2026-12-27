import Reveal from "./Reveal";
import { Icon } from "./icons";

export default function CTA() {
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="rounded-3xl bg-indigo-600 px-6 py-14 text-center sm:px-12 sm:py-20">
            <h2
              id="cta-title"
              className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Need an address right now?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-indigo-100">
              Create one in a second. It is free, needs no account and expires on its own.
            </p>
            <a
              href="#inbox"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              Get a free address
              <Icon name="arrow-right" className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
