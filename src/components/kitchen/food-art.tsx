import { cn } from "@/lib/utils";

type Palette = {
  bg: string;
  line: string;
  fill: string;
  soft: string;
  cream: string;
};

export type CoverVariant = "bowl" | "tart" | "bake" | "soup" | "jar" | "bread";
export type CoverAccent = "terracotta" | "sage" | "butter" | "blush";

const palettes: Record<CoverAccent, Palette> = {
  terracotta: { bg: "#F8E3DA", line: "#B23E2C", fill: "#CE4A34", soft: "#EEB1A6", cream: "#FFF8EA" },
  sage: { bg: "#E4EFF8", line: "#4F7C95", fill: "#A9CFE7", soft: "#CDE5F3", cream: "#FBF8F0" },
  butter: { bg: "#FBF0D3", line: "#B08A3E", fill: "#F2D28C", soft: "#F3E3BC", cream: "#FFFBF0" },
  blush: { bg: "#FBE7E3", line: "#B25A52", fill: "#E89084", soft: "#F1C4BC", cream: "#FFF8F4" },
};

function Steam({ line }: { line: string }) {
  return (
    <g stroke={line} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55">
      <path d="M170 92c7-7 7-14 0-21" />
      <path d="M200 82c8-8 8-16 0-24" />
      <path d="M230 92c7-7 7-14 0-21" />
    </g>
  );
}

const coverVariants = ["bowl", "tart", "bake", "soup", "jar", "bread"] as const;
const coverAccents = ["terracotta", "sage", "butter", "blush"] as const;

/** Stable illustrated cover for a recipe without a photo. */
export function coverFor(seed: string): { variant: CoverVariant; accent: CoverAccent } {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0;
  }
  return {
    variant: coverVariants[hash % coverVariants.length],
    accent: coverAccents[Math.floor(hash / 7) % coverAccents.length],
  };
}

export function FoodArt({
  variant,
  accent,
  className,
}: {
  variant: CoverVariant;
  accent: CoverAccent;
  className?: string;
}) {
  const p = palettes[accent];

  return (
    <svg
      viewBox="0 0 400 300"
      className={cn("h-full w-full", className)}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="400" height="300" fill={p.bg} />
      <circle cx="336" cy="52" r="86" fill="#FFFFFF" opacity="0.22" />
      <circle cx="56" cy="256" r="94" fill={p.soft} opacity="0.38" />
      <circle cx="30" cy="44" r="5" fill={p.fill} opacity="0.35" />
      <circle cx="366" cy="244" r="7" fill={p.fill} opacity="0.28" />
      <circle cx="352" cy="212" r="3.5" fill={p.line} opacity="0.3" />

      {variant === "bowl" && (
        <g>
          <Steam line={p.line} />
          <ellipse cx="200" cy="238" rx="126" ry="22" fill={p.line} opacity="0.12" />
          <path d="M100 158c0 58 45 100 100 100s100-42 100-100z" fill={p.fill} />
          <ellipse cx="200" cy="158" rx="101" ry="26" fill={p.cream} />
          <ellipse cx="200" cy="157" rx="86" ry="19" fill={p.soft} />
          <circle cx="172" cy="154" r="11" fill={p.line} opacity="0.55" />
          <circle cx="206" cy="150" r="8" fill={p.cream} />
          <circle cx="232" cy="157" r="9" fill={p.line} opacity="0.4" />
          <path d="M186 148c8-8 18-8 26 0" stroke={p.cream} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M132 208c14 18 40 30 68 30" stroke={p.cream} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
        </g>
      )}

      {variant === "tart" && (
        <g>
          <ellipse cx="200" cy="244" rx="122" ry="20" fill={p.line} opacity="0.12" />
          <circle cx="200" cy="162" r="112" fill={p.cream} />
          <circle cx="200" cy="162" r="99" fill={p.soft} />
          <circle cx="200" cy="162" r="99" fill="none" stroke={p.fill} strokeWidth="15" strokeDasharray="9 7" />
          <circle cx="200" cy="162" r="72" fill={p.cream} opacity="0.7" />
          {[0, 60, 120, 180, 240, 300].map((angle, index) => {
            const radians = (angle * Math.PI) / 180;
            const cx = 200 + Math.cos(radians) * 44;
            const cy = 162 + Math.sin(radians) * 44;
            return (
              <g key={angle}>
                <circle cx={cx} cy={cy} r={index % 2 ? 17 : 20} fill={p.fill} opacity="0.9" />
                <circle cx={cx} cy={cy} r={index % 2 ? 7 : 8} fill={p.cream} opacity="0.65" />
              </g>
            );
          })}
          <path d="M200 124c-10 10-12 22-6 32" stroke={p.line} strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )}

      {variant === "bake" && (
        <g>
          <Steam line={p.line} />
          <ellipse cx="200" cy="250" rx="130" ry="20" fill={p.line} opacity="0.12" />
          <rect x="72" y="118" width="256" height="116" rx="34" fill={p.fill} />
          <rect x="88" y="132" width="224" height="88" rx="26" fill={p.cream} opacity="0.92" />
          <ellipse cx="200" cy="118" rx="132" ry="24" fill={p.line} />
          <ellipse cx="200" cy="117" rx="118" ry="17" fill={p.soft} />
          <circle cx="150" cy="116" r="15" fill={p.line} opacity="0.55" />
          <circle cx="188" cy="110" r="13" fill={p.cream} />
          <circle cx="222" cy="118" r="16" fill={p.line} opacity="0.35" />
          <circle cx="256" cy="112" r="11" fill={p.cream} opacity="0.9" />
          <path d="M118 92c-8-8-8-16 0-24" stroke={p.line} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.4" />
          <path d="M282 92c-8-8-8-16 0-24" stroke={p.line} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.4" />
        </g>
      )}

      {variant === "soup" && (
        <g>
          <Steam line={p.line} />
          <ellipse cx="200" cy="246" rx="120" ry="20" fill={p.line} opacity="0.12" />
          <path d="M104 156h192v22c0 40-43 68-96 68s-96-28-96-68z" fill={p.fill} />
          <rect x="94" y="146" width="212" height="20" rx="10" fill={p.line} />
          <ellipse cx="200" cy="147" rx="92" ry="12" fill={p.soft} />
          <path d="M104 172H78a12 12 0 0 0 0 24h24" stroke={p.line} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M296 172h26a12 12 0 0 1 0 24h-24" stroke={p.line} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M154 186c12 8 26 12 42 12" stroke={p.cream} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
          <circle cx="240" cy="196" r="5" fill={p.cream} opacity="0.7" />
          <circle cx="172" cy="204" r="4" fill={p.cream} opacity="0.6" />
        </g>
      )}

      {variant === "jar" && (
        <g>
          <ellipse cx="200" cy="250" rx="118" ry="18" fill={p.line} opacity="0.12" />
          <g transform="rotate(-6 150 170)">
            <rect x="112" y="128" width="80" height="112" rx="16" fill={p.cream} stroke={p.soft} strokeWidth="3" />
            <rect x="112" y="196" width="80" height="44" rx="14" fill={p.fill} opacity="0.8" />
            <rect x="106" y="114" width="92" height="18" rx="9" fill={p.line} />
            <ellipse cx="152" cy="160" rx="26" ry="9" fill={p.soft} />
          </g>
          <g transform="rotate(7 252 166)">
            <rect x="214" y="122" width="80" height="112" rx="16" fill={p.cream} stroke={p.soft} strokeWidth="3" />
            <rect x="214" y="188" width="80" height="46" rx="14" fill={p.line} opacity="0.65" />
            <rect x="208" y="108" width="92" height="18" rx="9" fill={p.line} />
            <circle cx="243" cy="160" r="8" fill={p.fill} />
            <circle cx="266" cy="168" r="6" fill={p.fill} opacity="0.7" />
          </g>
          <path d="M300 96c-10 6-16 16-16 26" stroke={p.line} strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.35" />
        </g>
      )}

      {variant === "bread" && (
        <g>
          <Steam line={p.line} />
          <ellipse cx="200" cy="248" rx="124" ry="20" fill={p.line} opacity="0.12" />
          <path
            d="M84 208c0-48 18-84 44-84 18 0 26 12 44 12s26-12 44-12c34 0 60 36 60 84 0 14-60 24-96 24s-96-10-96-24z"
            fill={p.fill}
          />
          <path d="M100 196c0-34 14-58 32-58" stroke={p.cream} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5" />
          <path d="M150 156c14 18 20 34 18 52" stroke={p.line} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.45" />
          <path d="M204 150c14 18 20 36 18 56" stroke={p.line} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.45" />
          <path d="M256 158c12 16 18 32 16 50" stroke={p.line} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.45" />
        </g>
      )}
    </svg>
  );
}
