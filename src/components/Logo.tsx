import React from 'react';
import { cn } from '../utils/cn';

interface LogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  showWordmark = true,
  className,
}) => {
  const isDark = variant === 'dark';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        className={cn(
          'relative flex h-8 w-8 items-center justify-center rounded-[10px] transition-transform duration-200 group-hover:scale-[1.03]',
          isDark
            ? 'bg-white text-[#0C1220] shadow-sm'
            : 'bg-[#0C1220] text-white shadow-[0_2px_8px_rgba(12,18,32,0.18)]'
        )}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {/* Minimalist folded envelope slipping cleanly into a tray */}
          <rect
            x="3.25"
            y="5.75"
            width="17.5"
            height="12.5"
            rx="2.6"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <path
            d="M4.4 7.3L12 13.1L19.6 7.3"
            stroke={isDark ? '#1D4ED8' : '#60A5FA'}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span
          className={cn(
            'text-[17px] font-bold tracking-[-0.03em]',
            isDark ? 'text-white' : 'text-[#0C1220]'
          )}
        >
          Temp Mail
        </span>
      )}
    </span>
  );
};
