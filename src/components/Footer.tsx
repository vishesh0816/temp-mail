import Logo from "./Logo";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2.5 rounded-lg font-semibold text-slate-900">
            <Logo />
            Temp Mail
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
            Free temporary email for sign-ups, trials and downloads.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-slate-900">
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <p className="mt-10 px-5 text-center text-sm text-slate-500">
        &copy; {year} Temp Mail. All rights reserved. Mail delivery by{" "}
        <a
          href="https://www.guerrillamail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-slate-900"
        >
          Guerrilla Mail
        </a>
        .
      </p>
    </footer>
  );
}
