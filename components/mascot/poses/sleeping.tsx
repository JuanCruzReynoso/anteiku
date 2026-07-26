import { MASCOT_COLORS } from "../mascot-config";

export function SleepingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is sleeping</title>
      {/* Curled up body */}
      <ellipse cx="50" cy="62" rx="32" ry="24" fill={MASCOT_COLORS.body} />
      {/* Head */}
      <ellipse cx="38" cy="48" rx="18" ry="16" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M22 38 L26 22 L34 34Z" fill={MASCOT_COLORS.body} />
      <path d="M52 38 L48 22 L40 34Z" fill={MASCOT_COLORS.body} />
      <path d="M24 36 L28 24 L32 34Z" fill="#333" />
      <path d="M50 36 L46 24 L42 34Z" fill="#333" />
      {/* Closed eyes - curved lines */}
      <path
        d="M30 46 C32 43, 36 43, 38 46"
        stroke={MASCOT_COLORS.eyePrimary}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 46 C44 43, 48 43, 50 46"
        stroke={MASCOT_COLORS.eyeSecondary}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Nose */}
      <ellipse cx="38" cy="50" rx="2" ry="1.5" fill="#333" />
      {/* Whiskers */}
      <line x1="18" y1="48" x2="28" y2="50" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="18" y1="52" x2="28" y2="52" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="48" y1="50" x2="58" y2="48" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="48" y1="54" x2="58" y2="52" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Tail wrapped around */}
      <path
        d="M78 55 Q85 45, 78 38 Q70 32, 62 38"
        stroke={MASCOT_COLORS.body}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Zzz */}
      <text x="62" y="30" fontSize="10" fill={MASCOT_COLORS.eyeSecondary} fontFamily="sans-serif" opacity="0.8">
        z
      </text>
      <text x="70" y="22" fontSize="13" fill={MASCOT_COLORS.eyeSecondary} fontFamily="sans-serif" opacity="0.6">
        z
      </text>
      <text x="80" y="14" fontSize="16" fill={MASCOT_COLORS.eyeSecondary} fontFamily="sans-serif" opacity="0.4">
        z
      </text>
    </svg>
  );
}
