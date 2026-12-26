import React from 'react';
import { InfoModalTopic } from '../data/content';
import { Logo } from './Logo';

interface FooterProps {
  onOpenInfo: (topic: InfoModalTopic) => void;
  onJumpToGenerator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInfo, onJumpToGenerator }) => {
  return (
    <footer className="border-t border-slate-900/[0.07] bg-[#F4F4F0] py-12 text-slate-600">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <a href="#top" className="group inline-flex items-center" aria-label="Temp Mail home">
              <Logo />
            </a>
            <p className="mt-2.5 text-[13.5px] text-slate-500">
              Simple, free temporary email for everyone.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] font-medium"
          >
            <button
              type="button"
              onClick={onJumpToGenerator}
              className="cursor-pointer transition-colors hover:text-[#0C1220]"
            >
              Get Inbox
            </button>
            <a href="#how-it-works" className="transition-colors hover:text-[#0C1220]">
              How it works
            </a>
            <a href="#features" className="transition-colors hover:text-[#0C1220]">
              Features
            </a>
            <a href="#faq" className="transition-colors hover:text-[#0C1220]">
              FAQ
            </a>
            <button
              type="button"
              onClick={() => onOpenInfo('privacy')}
              className="cursor-pointer transition-colors hover:text-[#0C1220]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('terms')}
              className="cursor-pointer transition-colors hover:text-[#0C1220]"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('contact')}
              className="cursor-pointer transition-colors hover:text-[#0C1220]"
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-900/[0.07] pt-6 text-[12.5px] text-slate-500">
          © {new Date().getFullYear()} Temp Mail. 100% free — no sign-up required.
        </div>
      </div>
    </footer>
  );
};
