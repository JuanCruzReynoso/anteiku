import { MASCOT_COLORS } from "../mascot-config";

export function EmptyBoxPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien with an empty box</title>
      {/* Body */}
      <ellipse cx="50" cy="55" rx="30" ry="28" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M25 35 L30 15 L40 30Z" fill={MASCOT_COLORS.body} />
      <path d="M75 35 L70 15 L60 30Z" fill={MASCOT_COLORS.body} />
      <path d="M28 32 L32 18 L38 30Z" fill="#333" />
      <path d="M72 32 L68 18 L62 30Z" fill="#333" />
      {/* Eyes - looking down at box */}
      <ellipse cx="42" cy="52" rx="3.5" ry="4.5" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="58" cy="52" rx="3.5" ry="4.5" fill={MASCOT_COLORS.eyeSecondary} />
      {/* Nose */}
      <ellipse cx="50" cy="56" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - small frown */}
      <path
        d="M45 63 Q50 60, 55 63"
        stroke="#333"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Whiskers */}
      <line x1="20" y1="52" x2="35" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="20" y1="58" x2="35" y2="58" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="65" y1="54" x2="80" y2="52" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="65" y1="58" x2="80" y2="58" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Open box */}
      <rect x="30" y="72" width="40" height="20" rx="2" stroke="#333" strokeWidth="1.5" fill="none" />
      <line x1="30" y1="78" x2="70" y2="78" stroke="#333" strokeWidth="1" />
      <line x1="50" y1="72" x2="50" y2="92" stroke="#333" strokeWidth="1" />
      {/* Box flaps */}
      <path d="M30 72 L25 66 L40 66 L40 72" stroke="#333" strokeWidth="1.5" fill="none" />
      <path d="M70 72 L75 66 L60 66 L60 72" stroke="#333" strokeWidth="1.5" fill="none" />
      {/* Tail */}
      <path
        d="M80 70 Q90 60, 85 50"
        stroke={MASCOT_COLORS.body}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
