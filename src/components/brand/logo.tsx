import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-10 w-10", className)}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="23" fill="#FBF2E6" stroke="#C4644B" strokeWidth="1.5" />
      <path
        d="M19 14.2c1.7 1.6 1.7 3.2 0 4.8"
        stroke="#7E9478"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M26 12.6c1.9 1.8 1.9 3.6 0 5.4"
        stroke="#7E9478"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="10.4" y="20" width="27.2" height="4.4" rx="2.2" fill="#A9503A" />
      <path d="M13.6 24.4h20.8v3.9c0 4.9-4.6 8.6-10.4 8.6s-10.4-3.7-10.4-8.6z" fill="#C4644B" />
      <path
        d="M10.6 24.9H8.9a2.1 2.1 0 0 0 0 4.2h1.9"
        stroke="#A9503A"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M37.4 24.9h1.7a2.1 2.1 0 0 1 0 4.2h-1.9"
        stroke="#A9503A"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M17.6 27.6c.3 2.6 2 4.5 4.4 5.5"
        stroke="#E6A48F"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-[1.3rem] font-semibold leading-none tracking-[-0.015em] text-foreground">
        L&apos;alimentation
      </span>
    </span>
  );
}
