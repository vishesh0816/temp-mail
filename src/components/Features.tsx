import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Icon, type IconName } from "./icons";

const FEATURES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "zap",
    title: "Ready in one click",
    body: "Get a working address instantly. No sign-up form, no password, no waiting.",
  },
  {
    icon: "clock",
    title: "Auto-expiring inboxes",
    body: "Each inbox lasts 10 minutes. When the timer runs out, the inbox closes and its messages are deleted.",
  },
  {
    icon: "filter",
    title: "Keep your real inbox clean",
    body: "Use a temporary address for free trials, newsletters and downloads you won't need again.",
  },
  {
    icon: "inbox",
    title: "Read codes and links fast",
    body: "Verification codes and confirmation emails show up right in your browser.",
  },
  {
    icon: "globe",
    title: "Works on any device",
    body: "Use it on your phone, tablet or laptop. There is nothing to install.",
  },
  {
    icon: "lock",
    title: "Nothing personal needed",
    body: "No account, no name and no password. Just an address you can throw away.",
  },
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          id="features-title"
          eyebrow="Features"
          title="Everything you need. Nothing you don't."
          description="A simple tool for one job: keeping your real email address out of the way."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 transition-colors duration-300 hover:border-indigo-200">
                <span className="grid size-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon name={feature.icon} />
                </span>
                <h3 className="mt-5 font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
