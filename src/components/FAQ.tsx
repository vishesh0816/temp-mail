import Reveal from "./Reveal";

const FAQS = [
  {
    q: "Is Temp Mail really free?",
    a: "Yes. Every feature is free. There are no paid plans, no credit card and no account to create.",
  },
  {
    q: "What is a temporary email address?",
    a: "It's a working inbox you can use for a short time. It's handy for sign-ups, free trials and downloads you don't want tied to your personal email.",
  },
  {
    q: "How long do addresses last?",
    a: "Each address lasts 10 minutes. The timer keeps running if you reload or close the page, and the same address is waiting when you come back in the same browser. When the time is up, the inbox closes and its messages are deleted.",
  },
  {
    q: "How long do emails take to arrive?",
    a: "Most emails arrive within a minute or so. New mail appears on its own, so there is no need to reload the page.",
  },
  {
    q: "Why won't a website accept my address?",
    a: "Some websites block temporary email addresses. If a site refuses the address, getting a new one is unlikely to help.",
  },
  {
    q: "Can I reply to emails?",
    a: "Temp Mail is for receiving only. Use it to get verification codes, confirmation links and receipts.",
  },
  {
    q: "Should I use it for banking or important accounts?",
    a: "No. Accounts you rely on long term need an address you control, for password resets and security alerts.",
  },
  {
    q: "Who can see my messages?",
    a: "Emails are received by Guerrilla Mail, the free service that powers this inbox, and shown here in your browser. A temporary inbox has no password, so anyone who knows the address could open it. Never use it for anything private.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-semibold text-indigo-600">FAQ</p>
          <h2 id="faq-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Questions, answered.
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {FAQS.map((item) => (
              <details key={item.q} className="group px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-medium text-slate-900 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-5 shrink-0 text-slate-500 transition-transform duration-300 group-open:rotate-180"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <p className="pr-10 pb-5 leading-relaxed text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
