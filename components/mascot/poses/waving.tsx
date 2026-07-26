import { MASCOT_COLORS } from "../mascot-config";

export function WavingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is waving</title>
      {/* Body */}
      <ellipse cx="50" cy="58" rx="28" ry="26" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M26 38 L30 18 L40 32Z" fill={MASCOT_COLORS.body} />
      <path d="M74 38 L70 18 L60 32Z" fill={MASCOT_COLORS.body} />
      <path d="M28 36 L32 20 L38 32Z" fill="#333" />
      <path d="M72 36 L68 20 L62 32Z" fill="#333" />
      {/* Waving paw raised */}
      <ellipse cx="78" cy="34" rx="6" ry="5" fill={MASCOT_COLORS.body} />
      <line x1="68" y1="44" x2="78" y2="34" stroke={MASCOT_COLORS.body} strokeWidth="4" strokeLinecap="round" />
      {/* Wave motion lines */}
      <path d="M86 28 Q90 24, 88 20" stroke={MASCOT_COLORS.eyePrimary} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M88 32 Q92 28, 90 24" stroke={MASCOT_COLORS.eyeSecondary} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Eyes - friendly */}
      <ellipse cx="42" cy="50" rx="4" ry="4.5" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="58" cy="50" rx="4" ry="4.5" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="42" cy="50" r="2" fill="#1a1a1a" />
      <circle cx="58" cy="50" r="2" fill="#1a1a1a" />
      {/* Nose */}
      <ellipse cx="50" cy="55" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - smile */}
      <path
        d="M44 61 Q50 66, 56 61"
        stroke="#333"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Whiskers */}
      <line x1="20" y1="54" x2="36" y2="56" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="20" y1="60" x2="36" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="64" y1="56" x2="78" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="64" y1="60" x2="78" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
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
