import { MASCOT_COLORS } from "../mascot-config";

export function PeekingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is peeking</title>
      {/* Head only, peeking from bottom */}
      <ellipse cx="50" cy="65" rx="30" ry="28" fill={MASCOT_COLORS.body} />
      {/* Ears poking up */}
      <path d="M26 42 L30 22 L40 38Z" fill={MASCOT_COLORS.body} />
      <path d="M74 42 L70 22 L60 38Z" fill={MASCOT_COLORS.body} />
      <path d="M28 40 L32 24 L38 38Z" fill="#333" />
      <path d="M72 40 L68 24 L62 38Z" fill="#333" />
      {/* Eyes - wide curious */}
      <ellipse cx="40" cy="56" rx="4.5" ry="5" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="60" cy="56" rx="4.5" ry="5" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="40" cy="56" r="2.5" fill="#1a1a1a" />
      <circle cx="60" cy="56" r="2.5" fill="#1a1a1a" />
      {/* Paws on edge */}
      <ellipse cx="34" cy="78" rx="5" ry="4" fill={MASCOT_COLORS.body} />
      <ellipse cx="66" cy="78" rx="5" ry="4" fill={MASCOT_COLORS.body} />
      {/* Nose */}
      <ellipse cx="50" cy="62" rx="2.5" ry="2" fill="#333" />
      {/* Whiskers */}
      <line x1="22" y1="62" x2="36" y2="64" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="22" y1="68" x2="36" y2="68" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="64" y1="64" x2="78" y2="62" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="64" y1="68" x2="78" y2="68" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Bottom edge line */}
      <line x1="10" y1="85" x2="90" y2="85" stroke={MASCOT_COLORS.body} strokeWidth="2" />
    </svg>
  );
}
