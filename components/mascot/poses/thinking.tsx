import { MASCOT_COLORS } from "../mascot-config";

export function ThinkingPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is thinking</title>
      {/* Body */}
      <ellipse cx="46" cy="58" rx="28" ry="26" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M22 38 L26 18 L36 32Z" fill={MASCOT_COLORS.body} />
      <path d="M70 38 L66 18 L56 32Z" fill={MASCOT_COLORS.body} />
      <path d="M24 36 L28 20 L34 32Z" fill="#333" />
      <path d="M68 36 L64 20 L58 32Z" fill="#333" />
      {/* Paw on chin */}
      <ellipse cx="36" cy="62" rx="5" ry="4" fill={MASCOT_COLORS.body} />
      <line x1="36" y1="62" x2="42" y2="56" stroke={MASCOT_COLORS.body} strokeWidth="3" strokeLinecap="round" />
      {/* Eyes - looking up/thinking */}
      <ellipse cx="38" cy="50" rx="3.5" ry="4" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="54" cy="50" rx="3.5" ry="4" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="37" cy="48" r="2" fill="#1a1a1a" />
      <circle cx="53" cy="48" r="2" fill="#1a1a1a" />
      {/* Nose */}
      <ellipse cx="46" cy="55" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - neutral */}
      <line x1="42" y1="60" x2="50" y2="60" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="16" y1="54" x2="30" y2="56" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="16" y1="60" x2="30" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="60" y1="56" x2="74" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      <line x1="60" y1="60" x2="74" y2="60" stroke={MASCOT_COLORS.whisker} strokeWidth="1" />
      {/* Thought bubble */}
      <circle cx="74" cy="30" r="3" fill={MASCOT_COLORS.eyeSecondary} opacity="0.4" />
      <circle cx="80" cy="22" r="4" fill={MASCOT_COLORS.eyeSecondary} opacity="0.3" />
      <circle cx="88" cy="14" r="5" fill={MASCOT_COLORS.eyeSecondary} opacity="0.2" />
      {/* Tail */}
      <path
        d="M74 72 Q84 62, 80 52"
        stroke={MASCOT_COLORS.body}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
