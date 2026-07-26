import { MASCOT_COLORS } from "../mascot-config";

export function CelebratingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is celebrating</title>
      {/* Confetti dots */}
      <circle cx="15" cy="20" r="2.5" fill={MASCOT_COLORS.eyePrimary} />
      <circle cx="85" cy="18" r="2" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="25" cy="12" r="1.5" fill="#dc2626" />
      <circle cx="75" cy="10" r="2" fill={MASCOT_COLORS.eyePrimary} />
      <circle cx="10" cy="35" r="1.5" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="90" cy="32" r="1.5" fill="#dc2626" />
      <circle cx="35" cy="8" r="1" fill={MASCOT_COLORS.eyePrimary} />
      <circle cx="65" cy="6" r="1.5" fill={MASCOT_COLORS.eyeSecondary} />
      {/* Body */}
      <ellipse cx="50" cy="58" rx="28" ry="26" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M26 38 L30 18 L40 32Z" fill={MASCOT_COLORS.body} />
      <path d="M74 38 L70 18 L60 32Z" fill={MASCOT_COLORS.body} />
      <path d="M28 36 L32 20 L38 32Z" fill="#333" />
      <path d="M72 36 L68 20 L62 32Z" fill="#333" />
      {/* Paws up */}
      <ellipse cx="22" cy="42" rx="6" ry="5" fill={MASCOT_COLORS.body} />
      <ellipse cx="78" cy="42" rx="6" ry="5" fill={MASCOT_COLORS.body} />
      {/* Eyes - excited */}
      <ellipse cx="42" cy="50" rx="4" ry="4.5" fill="white" />
      <ellipse cx="58" cy="50" rx="4" ry="4.5" fill="white" />
      <circle cx="42" cy="50" r="2.5" fill={MASCOT_COLORS.eyePrimary} />
      <circle cx="58" cy="50" r="2.5" fill={MASCOT_COLORS.eyeSecondary} />
      {/* Star sparkles in eyes */}
      <text x="40" y="51" fontSize="5" fill="white" fontFamily="sans-serif">✦</text>
      <text x="56" y="51" fontSize="5" fill="white" fontFamily="sans-serif">✦</text>
      {/* Nose */}
      <ellipse cx="50" cy="55" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - big grin */}
      <path
        d="M42 60 Q50 68, 58 60"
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
