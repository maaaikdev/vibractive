import { useId } from "react";

import { cn } from "@/lib/utils";

/** Official Vibractive mark — paths and colours unchanged from the original site. */
export function LogoMark({ className }: { className?: string }) {
  const gradientId = useId();
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true" className={cn("h-[34px] w-[46px]", className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8A4DA6" />
          <stop offset="1" stopColor="#E0306E" />
        </linearGradient>
      </defs>
      <path
        d="M6 12C28 18 38 52 50 90C62 62 72 34 88 8"
        fill="none"
        stroke="#6FD0BE"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M64 92C100 86 116 44 120 8C124 46 138 78 156 88"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-[0.02em]", className)}>
      <LogoMark className={markClassName} />
      VIBRACTIVE
    </span>
  );
}
