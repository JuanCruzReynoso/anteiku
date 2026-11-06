import { MASCOT_COLORS } from "../mascot-config";

export function BufferingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is buffering</title>
      {/* Body */}
      <ellipse cx="50" cy="55" rx="30" ry="28" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M25 35 L30 15 L40 30Z" fill={MASCOT_COLORS.body} />
      <path d="M75 35 L70 15 L60 30Z" fill={MASCOT_COLORS.body} />
      <path d="M28 32 L32 18 L38 30Z" fill="#333" />
      <path d="M72 32 L68 18 L62 30Z" fill="#333" />
      {/* Eyes - half closed / drowsy */}
      <ellipse cx="42" cy="50" rx="4" ry="2.5" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="58" cy="50" rx="4" ry="2.5" fill={MASCOT_COLORS.eyeSecondary} />
      {/* Nose */}
      <ellipse cx="50" cy="54" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - neutral */}
      <line x1="45" y1="61" x2="55" y2="61" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="20" y1="52" x2="35" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="20" y1="58" x2="35" y2="58" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="65" y1="54" x2="80" y2="52" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="65" y1="58" x2="80" y2="58" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Spinning dots (buffering indicator) */}
      <circle cx="50" cy="28" r="3" fill={MASCOT_COLORS.eyePrimary} opacity="0.9" />
      <circle cx="40" cy="30" r="2.5" fill={MASCOT_COLORS.eyeSecondary} opacity="0.6" />
      <circle cx="60" cy="30" r="2.5" fill={MASCOT_COLORS.eyeSecondary} opacity="0.6" />
      <circle cx="35" cy="34" r="2" fill={MASCOT_COLORS.eyePrimary} opacity="0.3" />
      <circle cx="65" cy="34" r="2" fill={MASCOT_COLORS.eyePrimary} opacity="0.3" />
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
