"use client";

import type { ReactNode } from "react";

type TravelTheme =
  | "paris"
  | "italy"
  | "switzerland"
  | "montenegro"
  | "bosnia"
  | "croatia";

interface TravelCardOverlayProps {
  theme: TravelTheme;
  index: number;
  year: string;
}

function uid(theme: TravelTheme, index: number, name: string) {
  return `${theme}-${index}-${name}`;
}

function SharedGrain() {
  return (
    <div
      className="absolute inset-0 opacity-[0.17] mix-blend-soft-light"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

function DotGrid({ id }: { id: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="white" opacity="0.28" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function TinyCrosses({ color = "white" }: { color?: string }) {
  const positions = [
    [8, 12],
    [86, 24],
    [72, 52],
    [18, 38],
    [48, 16],
    [62, 72],
  ];
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden>
      {positions.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x}%, ${y}%)`} opacity="0.32">
          <line x1="-6" y1="0" x2="6" y2="0" stroke={color} strokeWidth="1" />
          <line x1="0" y1="-6" x2="0" y2="6" stroke={color} strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

function EditorialNumber({ index, year }: { index: number; year: string }) {
  return (
    <>
      <span className="absolute top-4 right-5 text-[10px] tracking-[0.35em] uppercase text-white/58 font-medium [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">
        No.{String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute top-11 right-5 text-display text-3xl md:text-4xl font-light text-white/44 tabular-nums leading-none [text-shadow:0_2px_12px_rgba(0,0,0,0.35)]">
        {year.slice(2)}
      </span>
    </>
  );
}

function ParisOverlay({ gridId }: { gridId: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full drop-shadow-sm" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <pattern id={gridId} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#c9a45c" strokeWidth="0.75" opacity="0.36" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${gridId})`} />
      <circle cx="305" cy="72" r="58" fill="none" stroke="#c9a45c" strokeWidth="1.1" opacity="0.38" />
      <circle cx="305" cy="72" r="38" fill="none" stroke="white" strokeWidth="0.9" opacity="0.30" />
      <circle cx="305" cy="72" r="20" fill="none" stroke="#c9a45c" strokeWidth="0.75" opacity="0.26" />
      <rect x="18" y="98" width="5" height="26" fill="#002395" opacity="0.36" />
      <rect x="23" y="98" width="5" height="26" fill="white" opacity="0.34" />
      <rect x="28" y="98" width="5" height="26" fill="#ED2939" opacity="0.36" />
      <path d="M40 185 L100 130 L160 168 L220 118 L305 158" fill="none" stroke="#c9a45c" strokeWidth="1" opacity="0.34" strokeDasharray="5 7" />
      <path d="M24 230 L160 230 M24 252 L120 252 M24 274 L200 274" stroke="white" strokeWidth="0.7" opacity="0.26" />
      <text x="22" y="84" fill="white" opacity="0.30" fontSize="11" fontFamily="Georgia, serif" letterSpacing="4">
        PARIS
      </text>
      <text x="22" y="102" fill="#c9a45c" opacity="0.38" fontSize="9" fontFamily="Georgia, serif" letterSpacing="2">
        ÉDITORIAL
      </text>
    </svg>
  );
}

function ItalyOverlay(_props: { gridId: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <path d="M265 40 C225 100 285 160 245 220 C205 280 265 332 225 382" fill="none" stroke="#c4724a" strokeWidth="11" opacity="0.18" strokeLinecap="round" />
      <path d="M42 78 Q102 58 122 118 T162 178" fill="none" stroke="white" strokeWidth="1" opacity="0.30" />
      <path d="M185 168 Q245 128 285 188 T345 248" fill="none" stroke="#c4724a" strokeWidth="0.9" opacity="0.36" strokeDasharray="3 5" />
      <path d="M62 148 L62 238 M50 148 L74 148 M50 238 L74 238" stroke="white" strokeWidth="0.8" opacity="0.28" />
      <path d="M82 148 Q122 98 162 148 Q202 198 242 148" fill="none" stroke="white" strokeWidth="0.85" opacity="0.30" />
      <ellipse cx="285" cy="88" rx="48" ry="34" fill="none" stroke="#c4724a" strokeWidth="0.85" opacity="0.32" />
      <text x="20" y="36" fill="#c4724a" opacity="0.38" fontSize="10" fontFamily="Georgia, serif" fontStyle="italic">
        Venezia
      </text>
      <text x="20" y="54" fill="white" opacity="0.28" fontSize="9" letterSpacing="2">
        RENAISSANCE
      </text>
    </svg>
  );
}

function SwitzerlandOverlay({ gridId }: { gridId: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <pattern id={gridId} width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="white" strokeWidth="0.5" opacity="0.28" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${gridId})`} />
      <path d="M0 158 Q100 138 200 158 T400 148" fill="none" stroke="#2d6a4f" strokeWidth="0.9" opacity="0.36" />
      <path d="M0 198 Q120 168 240 193 T400 178" fill="none" stroke="white" strokeWidth="0.75" opacity="0.28" />
      <path d="M0 238 Q80 218 160 233 T320 223 T400 228" fill="none" stroke="#2d6a4f" strokeWidth="0.7" opacity="0.32" />
      <g transform="translate(295, 52)" opacity="0.34">
        <rect x="-10" y="-3" width="20" height="6" fill="#ED2939" />
        <rect x="-3" y="-10" width="6" height="20" fill="#ED2939" />
      </g>
      <line x1="28" y1="88" x2="175" y2="88" stroke="white" strokeWidth="0.6" opacity="0.26" />
      <line x1="28" y1="88" x2="28" y2="168" stroke="white" strokeWidth="0.6" opacity="0.26" />
      <text x="32" y="84" fill="white" opacity="0.28" fontSize="8" letterSpacing="1">
        1200m
      </text>
      <text x="20" y="32" fill="#2d6a4f" opacity="0.36" fontSize="10" letterSpacing="3">
        ALPS
      </text>
    </svg>
  );
}

function MontenegroOverlay(_props: { gridId: string }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/18 via-amber-400/13 to-rose-400/14" />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <path d="M0 118 Q50 106 100 120 T200 110 T300 126 T400 116" fill="none" stroke="white" strokeWidth="0.8" opacity="0.28" />
        <path d="M0 156 Q60 140 120 153 T240 143 T400 150" fill="none" stroke="#e8653a" strokeWidth="0.8" opacity="0.38" />
        <path d="M0 194 Q40 184 80 196 T160 188 T240 198 T320 186 T400 192" fill="none" stroke="white" strokeWidth="0.65" opacity="0.24" />
        <path d="M285 54 L324 112 L304 112 L334 168 L294 122 L314 122 Z" fill="none" stroke="#e8653a" strokeWidth="0.9" opacity="0.34" />
        <circle cx="48" cy="74" r="26" fill="none" stroke="white" strokeWidth="0.7" opacity="0.28" />
        <text x="20" y="32" fill="#e8653a" opacity="0.38" fontSize="10" letterSpacing="2">
          KOTOR
        </text>
        <text x="20" y="50" fill="white" opacity="0.28" fontSize="9" letterSpacing="1">
          ADVENTURE
        </text>
      </svg>
    </>
  );
}

function BosniaOverlay(_props: { gridId: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <path d="M115 58 Q195 18 275 58 Q355 98 275 138 Q195 178 115 138 Q35 98 115 58" fill="none" stroke="white" strokeWidth="1" opacity="0.32" />
      <path d="M0 200 Q80 180 160 208 T320 188 T400 202" fill="none" stroke="#1e4d8c" strokeWidth="0.9" opacity="0.38" />
      <path d="M0 238 Q100 218 200 242 T400 228" fill="none" stroke="white" strokeWidth="0.7" opacity="0.28" />
      <path d="M42 278 C82 268 122 288 162 278" fill="none" stroke="#1e4d8c" strokeWidth="1" opacity="0.30" strokeLinecap="round" />
      <text x="20" y="34" fill="#1e4d8c" opacity="0.38" fontSize="10" fontFamily="Georgia, serif" fontStyle="italic">
        Mostar
      </text>
      <text x="20" y="52" fill="white" opacity="0.28" fontSize="9" letterSpacing="2">
        RIVER
      </text>
    </svg>
  );
}

function CroatiaOverlay(_props: { gridId: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <path d="M0 278 Q50 258 100 278 T200 268 T300 283 T400 273" fill="none" stroke="#1a5276" strokeWidth="0.9" opacity="0.38" />
      <path d="M0 306 Q60 290 120 306 T240 296 T400 302" fill="none" stroke="white" strokeWidth="0.7" opacity="0.28" />
      <path d="M0 334 Q40 324 80 336 T160 328 T240 338 T320 326 T400 332" fill="none" stroke="#1a5276" strokeWidth="0.65" opacity="0.30" />
      <g transform="translate(285, 78)" opacity="0.34">
        <circle cx="0" cy="0" r="34" fill="none" stroke="white" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="22" fill="none" stroke="#1a5276" strokeWidth="0.6" />
        <polygon points="0,-17 5,0 0,17 -5,0" fill="white" opacity="0.34" />
        <line x1="0" y1="-34" x2="0" y2="-42" stroke="white" strokeWidth="0.65" />
        <text x="-9" y="50" fill="white" fontSize="8" opacity="0.34">
          N
        </text>
      </g>
      <path d="M28 98 L108 158 L188 98" fill="none" stroke="white" strokeWidth="0.65" opacity="0.26" strokeDasharray="4 6" />
      <text x="20" y="34" fill="#1a5276" opacity="0.38" fontSize="10" letterSpacing="2">
        ADRIATIC
      </text>
      <text x="20" y="52" fill="white" opacity="0.28" fontSize="9" letterSpacing="1">
        NAVIGATION
      </text>
    </svg>
  );
}

const themeOverlays: Record<TravelTheme, (props: { gridId: string }) => ReactNode> = {
  paris: ParisOverlay,
  italy: ItalyOverlay,
  switzerland: SwitzerlandOverlay,
  montenegro: MontenegroOverlay,
  bosnia: BosniaOverlay,
  croatia: CroatiaOverlay,
};

export function TravelCardOverlay({ theme, index, year }: TravelCardOverlayProps) {
  const ThemeSvg = themeOverlays[theme];
  const gridId = uid(theme, index, "grid");
  const dotsId = uid(theme, index, "dots");

  return (
    <div className="absolute inset-0 z-[3] pointer-events-none overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/[0.07] via-foreground/[0.02] to-transparent" />
      <ThemeSvg gridId={gridId} />
      <DotGrid id={dotsId} />
      <TinyCrosses />
      <SharedGrain />
      <EditorialNumber index={index} year={year} />
    </div>
  );
}

export function placeToTheme(place: string): TravelTheme {
  const map: Record<string, TravelTheme> = {
    Paris: "paris",
    Italy: "italy",
    Switzerland: "switzerland",
    Montenegro: "montenegro",
    "Bosnia & Herzegovina": "bosnia",
    Croatia: "croatia",
  };
  return map[place] ?? "paris";
}
