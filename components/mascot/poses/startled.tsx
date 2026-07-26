import { MASCOT_COLORS } from "../mascot-config";

export function StartledPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is startled</title>
      {/* Spiky fur outline */}
      <path
        d="M50 12 L54 20 L46 16 L52 24 L44 20 L50 28 L42 24 L48 30 L40 28 L38 36 L36 28 L32 34 L30 26 L28 32 L24 22 L26 30 L20 24 L24 34 L18 32 L24 40 L20 42 L28 44 L22 48 L30 48 L28 54 L34 52 L36 58 L40 54 L44 60 L48 56 L52 62 L56 56 L60 60 L64 54 L66 58 L70 52 L72 58 L76 52 L78 56 L80 48 L84 50 L82 42 L88 40 L84 34 L88 24 L84 30 L86 22 L80 28 L82 18 L76 24 L74 14 L70 22 L68 12 L64 20 L60 14 L58 22 L54 16 L50 20Z"
        fill={MASCOT_COLORS.body}
      />
      {/* Ears */}
      <path d="M25 35 L30 15 L40 30Z" fill={MASCOT_COLORS.body} />
      <path d="M75 35 L70 15 L60 30Z" fill={MASCOT_COLORS.body} />
      <path d="M28 32 L32 18 L38 30Z" fill="#333" />
      <path d="M72 32 L68 18 L62 30Z" fill="#333" />
      {/* Wide eyes */}
      <ellipse cx="40" cy="48" rx="5.5" ry="6" fill="white" />
      <ellipse cx="60" cy="48" rx="5.5" ry="6" fill="white" />
      <circle cx="40" cy="48" r="3" fill={MASCOT_COLORS.eyePrimary} />
      <circle cx="60" cy="48" r="3" fill={MASCOT_COLORS.eyeSecondary} />
      {/* Small pupils */}
      <circle cx="40" cy="48" r="1.5" fill="#1a1a1a" />
      <circle cx="60" cy="48" r="1.5" fill="#1a1a1a" />
      {/* Nose */}
      <ellipse cx="50" cy="54" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - open O */}
      <ellipse cx="50" cy="62" rx="4" ry="3" fill="#333" />
      {/* Whiskers */}
      <line x1="20" y1="52" x2="34" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="20" y1="58" x2="34" y2="58" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="66" y1="54" x2="80" y2="52" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="66" y1="58" x2="80" y2="58" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Exclamation marks */}
      <text
        x="14"
        y="26"
        fontSize="14"
        fontWeight="bold"
        fill={MASCOT_COLORS.eyeSecondary}
        fontFamily="sans-serif"
      >
        !
      </text>
      <text
        x="82"
        y="26"
        fontSize="14"
        fontWeight="bold"
        fill={MASCOT_COLORS.eyePrimary}
        fontFamily="sans-serif"
      >
        !
      </text>
    </svg>
  );
}
