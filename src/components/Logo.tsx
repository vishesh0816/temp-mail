import { cn } from "@/utils/cn";

export default function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-600", className)}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-[18px] text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    </span>
  );
}
