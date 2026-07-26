import { MASCOT_COLORS } from "../mascot-config";

export function PointingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is pointing</title>
      {/* Body */}
      <ellipse cx="44" cy="58" rx="28" ry="26" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M20 38 L24 18 L34 32Z" fill={MASCOT_COLORS.body} />
      <path d="M68 38 L64 18 L54 32Z" fill={MASCOT_COLORS.body} />
      <path d="M22 36 L26 20 L32 32Z" fill="#333" />
      <path d="M66 36 L62 20 L56 32Z" fill="#333" />
      {/* Pointing paw */}
      <ellipse cx="82" cy="50" rx="7" ry="5" fill={MASCOT_COLORS.body} />
      <line x1="74" y1="50" x2="88" y2="50" stroke={MASCOT_COLORS.body} strokeWidth="4" />
      {/* Eyes - looking right */}
      <ellipse cx="36" cy="50" rx="4" ry="4.5" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="52" cy="50" rx="4" ry="4.5" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="38" cy="50" r="2" fill="#1a1a1a" />
      <circle cx="54" cy="50" r="2" fill="#1a1a1a" />
      {/* Nose */}
      <ellipse cx="44" cy="55" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - slight smirk */}
      <path
        d="M38 61 Q44 65, 50 61"
        stroke="#333"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Whiskers */}
      <line x1="14" y1="54" x2="30" y2="56" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="14" y1="60" x2="30" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="58" y1="56" x2="72" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="58" y1="60" x2="72" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Direction arrow */}
      <path
        d="M92 50 L96 50 M94 47 L97 50 L94 53"
        stroke={MASCOT_COLORS.eyePrimary}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tail */}
      <path
        d="M72 74 Q82 64, 78 54"
        stroke={MASCOT_COLORS.body}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
