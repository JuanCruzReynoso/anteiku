import type { ReactNode } from "react";

interface GrindIconProps {
  value: string;
  className?: string;
}

/**
 * One line-art diagram per grind method, drawn on a 48x48 grid with a single
 * stroke. Each method is recognizable at a glance without color or fill, so it
 * matches the site's minimal, editorial tone instead of an icon-set look.
 */
const PATHS: Record<string, ReactNode> = {
  grano: (
    <>
      <ellipse cx="24" cy="24" rx="10" ry="15" transform="rotate(32 24 24)" />
      <path d="M18.5 14.5c6.5 5 6.5 14 0 19" />
    </>
  ),
  espresso: (
    <>
      <path d="M14 26h16v3.5a8 8 0 0 1-16 0z" />
      <path d="M30 27h2.5a3.5 3.5 0 0 1 0 7H30" />
      <path d="M18 22c-1.6-1.6 1.6-3.2 0-4.8" />
      <path d="M24 22c-1.6-1.6 1.6-3.2 0-4.8" />
      <path d="M11 37h22" />
    </>
  ),
  moka: (
    <>
      <path d="M19 25h10l3 9H16z" />
      <path d="M19 25h10l-1.5-7h-7z" />
      <path d="M20 20l-4-2" />
      <path d="M29 20h2.5a3 3 0 0 1 0 6H29" />
      <path d="M24 18v-2" />
    </>
  ),
  "prensa-francesa": (
    <>
      <path d="M17 17h14v18a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z" />
      <path d="M15 17h18" />
      <path d="M24 17V8" />
      <path d="M19 8h10" />
      <path d="M19 24h10" />
      <path d="M15 17l-3-2" />
      <path d="M14 38h20" />
    </>
  ),
  v60: (
    <>
      <path d="M14 15h20L24 30z" />
      <path d="M24 30v3" />
      <path d="M17 36h14" />
      <path d="M18.5 36a5.5 5.5 0 0 0 11 0" />
    </>
  ),
  aeropress: (
    <>
      <rect x="19" y="19" width="10" height="16" rx="2" />
      <path d="M24 19V9" />
      <path d="M18 12h12" />
      <path d="M17 35h14" />
      <path d="M19 38h10" />
    </>
  ),
  "cold-brew": (
    <>
      <path d="M16 18h16v16a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3z" />
      <path d="M15 18h18" />
      <path d="M16 28h16" />
      <rect x="22" y="22" width="4.5" height="4.5" rx="1" />
    </>
  ),
};

export function GrindIcon({ value, className }: GrindIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {PATHS[value] ?? PATHS.grano}
    </svg>
  );
}
