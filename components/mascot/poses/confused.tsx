import { MASCOT_COLORS } from "../mascot-config";

export function ConfusedPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is confused</title>
      {/* Body */}
      <ellipse cx="50" cy="55" rx="30" ry="28" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M25 35 L30 15 L40 30Z" fill={MASCOT_COLORS.body} />
      <path d="M75 35 L70 15 L60 30Z" fill={MASCOT_COLORS.body} />
      <path d="M28 32 L32 18 L38 30Z" fill="#333" />
      <path d="M72 32 L68 18 L62 30Z" fill="#333" />
      {/* Head tilt - left eye lower */}
      <ellipse cx="40" cy="50" rx="4" ry="5" fill={MASCOT_COLORS.eyePrimary} />
      {/* Right eye - raised eyebrow */}
      <ellipse cx="60" cy="46" rx="4" ry="5" fill={MASCOT_COLORS.eyeSecondary} />
      {/* Raised eyebrow */}
      <path
        d="M54 39 Q60 35, 66 39"
        stroke="#333"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Nose */}
      <ellipse cx="50" cy="54" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - uncertain */}
      <path
        d="M44 62 Q47 60, 50 62 Q53 64, 56 62"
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
      {/* Question mark */}
      <text
        x="78"
        y="30"
        fontSize="16"
        fontWeight="bold"
        fill={MASCOT_COLORS.eyePrimary}
        fontFamily="sans-serif"
      >
        ?
      </text>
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
