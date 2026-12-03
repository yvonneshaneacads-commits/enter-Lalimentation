import { cn } from "@/lib/utils";

/** A warm scene with the little cook: cake, pot, hearts and a wooden table. */
export function KitchenMascot({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 260"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="A little cat cook behind a kitchen table with a cake and a steaming pot"
    >
      {/* floor shadow */}
      <ellipse cx="170" cy="234" rx="122" ry="18" fill="#E9D6BE" opacity="0.55" />

      {/* steam hearts above the pot */}
      <path
        d="M246 92c-2.4-2-3.7-3.6-3.7-5.6a3.3 3.3 0 0 1 6-1.6 3.3 3.3 0 0 1 6 1.6c0 2-1.3 3.6-3.7 5.6l-2.3 2z"
        fill="#CE4A34"
        opacity="0.9"
      />
      <path
        d="M276 108c-1.8-1.5-2.8-2.7-2.8-4.2a2.5 2.5 0 0 1 4.5-1.2 2.5 2.5 0 0 1 4.5 1.2c0 1.5-1 2.7-2.8 4.2l-1.7 1.5z"
        fill="#7FAFCC"
        opacity="0.85"
      />

      {/* table */}
      <ellipse cx="170" cy="196" rx="122" ry="27" fill="#A9CFE7" />
      <ellipse cx="170" cy="192" rx="122" ry="27" fill="#CFE6F4" />
      <rect x="48" y="192" width="244" height="12" rx="6" fill="#7FAFCC" />

      {/* cake on a plate */}
      <ellipse cx="76" cy="188" rx="38" ry="9" fill="#7FAFCC" opacity="0.55" />
      <ellipse cx="76" cy="185" rx="38" ry="9" fill="#FDF6E9" stroke="#E4C4A0" strokeWidth="1.4" />
      <path d="M58 160c0-4 3-6 6-6h24c3 0 6 2 6 6v22H58z" fill="#F2D28C" stroke="#D9B06C" strokeWidth="1.4" />
      <path d="M58 160c0-4 3-6 6-6h24c3 0 6 2 6 6v4c-6 3-12-2-18 0s-12 2-18-1z" fill="#CE4A34" opacity="0.85" />
      <rect x="73" y="140" width="4" height="14" rx="2" fill="#A9CFE7" />
      <path d="M75 133c4 2 4 6 0 8-4-2-4-6 0-8z" fill="#F2B33D" />
      <path d="M66 176h20" stroke="#D9B06C" strokeWidth="1.3" strokeLinecap="round" />

      {/* the cat */}
      <g>
        <path d="M102 190v-22c0-22 17-38 38-38s38 16 38 38v22z" fill="#FCEEDB" />
        <path d="M118 148h44v34a22 22 0 0 1-22 22 22 22 0 0 1-22-22z" fill="#A9CFE7" />
        <path d="M118 148h44v6c-7 4-15-2-22 0s-15 2-22-1z" fill="#CFE6F4" />
        <path d="M125 164h30v18h-30z" fill="#CFE6F4" />
        <path d="M122 178c6 4 32 4 36 0" stroke="#7FAFCC" strokeWidth="1.4" fill="none" strokeLinecap="round" />

        {/* arms */}
        <path d="M104 158c-6 4-8 12-5 18" stroke="#FCEEDB" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M176 158c6 4 8 12 5 18" stroke="#FCEEDB" strokeWidth="10" strokeLinecap="round" fill="none" />

        {/* ears */}
        <path d="M111 102L107 68l27 17z" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M169 102l4-34-27 17z" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M112 95l-2.5-20 15 9.5z" fill="#F3BFB4" />
        <path d="M168 95l2.5-20-15 9.5z" fill="#F3BFB4" />

        {/* head */}
        <circle cx="140" cy="112" r="34" fill="#FCEEDB" stroke="#E4C4A0" strokeWidth="1.8" />
        <path d="M122 112c3-5 9-5 12 0" stroke="#4A3B32" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M146 112c3-5 9-5 12 0" stroke="#4A3B32" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M136 120h8l-4 5z" fill="#D97A6C" />
        <path d="M140 124c0 3 3 4 5 2" stroke="#B9897A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path
          d="M107 118l-11-2M108 124l-11 2M173 118l11-2M172 124l11 2"
          stroke="#CBB096"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* scarf */}
        <path d="M120 140h40l-2 6c-.8 3-3.6 5-6.7 5h-22.6c-3.1 0-5.9-2-6.7-5z" fill="#CE4A34" />
        <path d="M137 150l-6 12 6 2 4-12z" fill="#B73E2B" />
      </g>

      {/* pot on the table */}
      <g>
        <path d="M212 148h72v18c0 12-16 20-36 20s-36-8-36-20z" fill="#A9CFE7" stroke="#7FAFCC" strokeWidth="1.6" />
        <rect x="207" y="142" width="82" height="9" rx="4.5" fill="#7FAFCC" />
        <path d="M207 152h-8a6 6 0 0 0 0 12h8" stroke="#7FAFCC" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M289 152h8a6 6 0 0 1 0 12h-8" stroke="#7FAFCC" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M226 162c2 6 8 10 14 11" stroke="#CFE6F4" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* doodles */}
      <path
        d="M36 74c0-8 6-13 14-13 3 0 5 1 6 3 1-2 3-3 6-3 8 0 14 5 14 13 0 2-1 3-3 3H39c-2 0-3-1-3-3z"
        fill="#F2D28C"
        stroke="#D9B06C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M48 64v8M56 61v9M64 64v8" stroke="#D9B06C" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M296 52l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#CE4A34" opacity="0.75" />
      <path d="M44 224l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#7FAFCC" opacity="0.8" />
      <circle cx="300" cy="196" r="4" fill="#F3BFB4" />
      <circle cx="184" cy="58" r="4" fill="#F3BFB4" opacity="0.8" />
    </svg>
  );
}

export function DoodleHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-5 w-5", className)} aria-hidden="true" fill="none">
      <path
        d="M12 20C7 16 3 13 3 9a4.5 4.5 0 0 1 9-1.2A4.5 4.5 0 0 1 21 9c0 4-4 7-9 11z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-5 w-5", className)} aria-hidden="true" fill="none">
      <path
        d="M12 3l2.6 6.1 6.4.6-4.9 4.3 1.5 6.4L12 17l-5.6 3.4 1.5-6.4L3 9.7l6.4-.6z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleSparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-5 w-5", className)} aria-hidden="true" fill="none">
      <path
        d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleCroissant({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={cn("h-8 w-12", className)} aria-hidden="true" fill="none">
      <path
        d="M3 25C3 13 11 6 24 6s21 7 21 19c0 2-2 4-4 4H7c-2 0-4-2-4-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 9c-1 5 0 10 2 14M32 9c1 5 0 10-2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
