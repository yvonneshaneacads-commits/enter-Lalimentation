import { cn } from "@/lib/utils";

/** Original little cook: a cat sitting in a blue pot, steam hearts above. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-9 w-9 sm:h-10 sm:w-10", className)}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="23" fill="#FFF8EA" stroke="#E7CDAC" strokeWidth="1.6" />

      {/* steam hearts */}
      <path
        d="M11.6 11.4c-1-.8-1.6-1.5-1.6-2.4a1.4 1.4 0 0 1 2.5-.6 1.4 1.4 0 0 1 2.5.6c0 .9-.6 1.6-1.6 2.4l-.9.9z"
        fill="#CE4A34"
        opacity="0.9"
      />
      <path
        d="M33.9 10.9c-1.1-.9-1.8-1.7-1.8-2.7a1.6 1.6 0 0 1 2.9-.7 1.6 1.6 0 0 1 2.9.7c0 1-.7 1.8-1.8 2.7l-1.1 1z"
        fill="#7FAFCC"
        opacity="0.9"
      />

      {/* pot */}
      <path d="M12.6 25.6h22.8v3.9c0 5.5-5 9.6-11.4 9.6s-11.4-4.1-11.4-9.6z" fill="#A9CFE7" />
      <rect x="10.6" y="23.6" width="26.8" height="3.6" rx="1.8" fill="#7FAFCC" />
      <path
        d="M10.6 26.6H9a2.1 2.1 0 0 0 0 4.2h1.8"
        stroke="#7FAFCC"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M37.4 26.6h1.6a2.1 2.1 0 0 1 0 4.2h-1.8"
        stroke="#7FAFCC"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M16.6 29.6c.4 2.4 2 4.2 4.4 5.1" stroke="#CFE6F4" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* ears */}
      <path d="M17.2 18.2l-1.4-8.2 7.2 4.2z" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="1" strokeLinejoin="round" />
      <path d="M30.8 18.2l1.4-8.2-7.2 4.2z" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="1" strokeLinejoin="round" />
      <path d="M17.1 16.4l-.7-4 3.4 2z" fill="#F3BFB4" />
      <path d="M30.9 16.4l.7-4-3.4 2z" fill="#F3BFB4" />

      {/* head */}
      <circle cx="24" cy="20.4" r="6.6" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="1.1" />
      <path d="M20.5 20.4c.5-.8 1.5-.8 2 0" stroke="#4A3B32" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M25.5 20.4c.5-.8 1.5-.8 2 0" stroke="#4A3B32" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M23.4 22.2h1.2l-.6.9z" fill="#D97A6C" />
      <path
        d="M18.2 21.3l-2.5-.4M18.4 22.5l-2.5.5M29.8 21.3l2.5-.4M29.6 22.5l2.5.5"
        stroke="#CBB096"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* scarf and paws */}
      <path d="M18.2 24.6h11.6l-.7 2.1c-.3 1-1.3 1.7-2.4 1.7h-5.4c-1.1 0-2.1-.7-2.4-1.7z" fill="#CE4A34" />
      <circle cx="17.4" cy="27" r="1.5" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="0.8" />
      <circle cx="30.6" cy="27" r="1.5" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="0.8" />
    </svg>
  );
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <LogoMark />
      <span className="font-hand text-[1.6rem] font-semibold leading-none text-foreground sm:text-[1.85rem]">
        L&apos;alimentation
      </span>
    </span>
  );
}
