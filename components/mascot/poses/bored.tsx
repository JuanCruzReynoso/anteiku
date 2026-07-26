import { MASCOT_COLORS } from "../mascot-config";

export function BoredPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is bored</title>
      {/* Body */}
      <ellipse cx="50" cy="58" rx="28" ry="26" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M26 38 L30 18 L40 32Z" fill={MASCOT_COLORS.body} />
      <path d="M74 38 L70 18 L60 32Z" fill={MASCOT_COLORS.body} />
      <path d="M28 36 L32 20 L38 32Z" fill="#333" />
      <path d="M72 36 L68 20 L62 32Z" fill="#333" />
      {/* Leaning paw */}
      <ellipse cx="26" cy="62" rx="6" ry="5" fill={MASCOT_COLORS.body} />
      <line x1="26" y1="62" x2="34" y2="58" stroke={MASCOT_COLORS.body} strokeWidth="4" />
      {/* Half-closed eyes */}
      <line x1="36" y1="50" x2="46" y2="50" stroke={MASCOT_COLORS.eyePrimary} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="54" y1="50" x2="64" y2="50" stroke={MASCOT_COLORS.eyeSecondary} strokeWidth="2.5" strokeLinecap="round" />
      {/* Heavy eyelids */}
      <path d="M36 48 L46 48" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M54 48 L64 48" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="50" cy="55" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - slight frown */}
      <path
        d="M44 62 Q50 58, 56 62"
        stroke="#333"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Whiskers */}
      <line x1="20" y1="54" x2="36" y2="56" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="20" y1="60" x2="36" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="64" y1="56" x2="80" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="64" y1="60" x2="80" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Tail */}
      <path
        d="M78 72 Q88 62, 84 52"
        stroke={MASCOT_COLORS.body}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
