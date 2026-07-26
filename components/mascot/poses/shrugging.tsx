import { MASCOT_COLORS } from "../mascot-config";

export function ShruggingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is shrugging</title>
      {/* Body */}
      <ellipse cx="50" cy="58" rx="28" ry="26" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M26 38 L30 18 L40 32Z" fill={MASCOT_COLORS.body} />
      <path d="M74 38 L70 18 L60 32Z" fill={MASCOT_COLORS.body} />
      <path d="M28 36 L32 20 L38 32Z" fill="#333" />
      <path d="M72 36 L68 20 L62 32Z" fill="#333" />
      {/* Paws up in shrug */}
      <ellipse cx="24" cy="44" rx="6" ry="5" fill={MASCOT_COLORS.body} />
      <ellipse cx="76" cy="44" rx="6" ry="5" fill={MASCOT_COLORS.body} />
      <line x1="24" y1="44" x2="32" y2="54" stroke={MASCOT_COLORS.body} strokeWidth="4" />
      <line x1="76" y1="44" x2="68" y2="54" stroke={MASCOT_COLORS.body} strokeWidth="4" />
      {/* Eyes - deadpan */}
      <ellipse cx="42" cy="50" rx="3.5" ry="4" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="58" cy="50" rx="3.5" ry="4" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="42" cy="50" r="2" fill="#1a1a1a" />
      <circle cx="58" cy="50" r="2" fill="#1a1a1a" />
      {/* Flat eyebrows */}
      <line x1="38" y1="44" x2="46" y2="44" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="54" y1="44" x2="62" y2="44" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="50" cy="55" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - flat line */}
      <line x1="44" y1="62" x2="56" y2="62" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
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
