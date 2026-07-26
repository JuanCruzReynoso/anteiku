import { MASCOT_COLORS } from "../mascot-config";

export function HappyPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is happy</title>
      {/* Body */}
      <ellipse cx="50" cy="55" rx="30" ry="28" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M25 35 L30 15 L40 30Z" fill={MASCOT_COLORS.body} />
      <path d="M75 35 L70 15 L60 30Z" fill={MASCOT_COLORS.body} />
      {/* Inner ears */}
      <path d="M28 32 L32 18 L38 30Z" fill="#333" />
      <path d="M72 32 L68 18 L62 30Z" fill="#333" />
      {/* Eyes - closed happy curves */}
      <path
        d="M36 48 C38 44, 44 44, 46 48"
        stroke={MASCOT_COLORS.eyePrimary}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M54 48 C56 44, 62 44, 64 48"
        stroke={MASCOT_COLORS.eyeSecondary}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Nose */}
      <ellipse cx="50" cy="54" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - slight smile */}
      <path
        d="M44 60 Q50 66, 56 60"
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
