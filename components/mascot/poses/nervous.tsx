import { MASCOT_COLORS } from "../mascot-config";

export function NervousPose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>Damien is nervous</title>
      {/* Body */}
      <ellipse cx="50" cy="58" rx="28" ry="26" fill={MASCOT_COLORS.body} />
      {/* Ears */}
      <path d="M26 38 L30 18 L40 32Z" fill={MASCOT_COLORS.body} />
      <path d="M74 38 L70 18 L60 32Z" fill={MASCOT_COLORS.body} />
      <path d="M28 36 L32 20 L38 32Z" fill="#333" />
      <path d="M72 36 L68 20 L62 32Z" fill="#333" />
      {/* Eyes - worried */}
      <ellipse cx="42" cy="50" rx="4" ry="5" fill={MASCOT_COLORS.eyePrimary} />
      <ellipse cx="58" cy="50" rx="4" ry="5" fill={MASCOT_COLORS.eyeSecondary} />
      <circle cx="43" cy="51" r="2" fill="#1a1a1a" />
      <circle cx="59" cy="51" r="2" fill="#1a1a1a" />
      {/* Worried eyebrows */}
      <path d="M36 42 Q40 38, 46 42" stroke="#333" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M54 42 Q60 38, 64 42" stroke="#333" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Nose */}
      <ellipse cx="50" cy="55" rx="2.5" ry="2" fill="#333" />
      {/* Mouth - wavy worried */}
      <path
        d="M42 62 Q46 60, 50 62 Q54 64, 58 62"
        stroke="#333"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Sweat drop */}
      <path
        d="M70 38 Q72 32, 74 38 Q74 42, 72 42 Q70 42, 70 38Z"
        fill="#22d3ee"
        opacity="0.7"
      />
      {/* Whiskers - trembling */}
      <line x1="20" y1="54" x2="36" y2="55" stroke={MASCOT_COLORS.whisker} strokeWidth="1" strokeDasharray="2 2" />
      <line x1="20" y1="60" x2="36" y2="59" stroke={MASCOT_COLORS.whisker} strokeWidth="1" strokeDasharray="2 2" />
      <line x1="64" y1="55" x2="80" y2="54" stroke={MASCOT_COLORS.whisker} strokeWidth="1" strokeDasharray="2 2" />
      <line x1="64" y1="60" x2="80" y2="59" stroke={MASCOT_COLORS.whisker} strokeWidth="1" strokeDasharray="2 2" />
      {/* Tail - tucked */}
      <path
        d="M78 72 Q82 68, 78 62"
        stroke={MASCOT_COLORS.body}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
