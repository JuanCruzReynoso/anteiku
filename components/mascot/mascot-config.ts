import { type Variants } from "framer-motion";

// ─── Pose Types ───

export type DamienPose =
  | "happy"
  | "confused"
  | "startled"
  | "sleeping"
  | "celebrating"
  | "pointing"

  | "bored"
  | "waving"
  | "nervous"
  | "thinking"
  | "empty-box"
  | "buffering";

export type DamienSize = "xs" | "sm" | "md" | "lg" | "xl";

// ─── Size Configuration ───

export interface SizeConfig {
  width: number;
  height: number;
}

export const SIZE_MAP: Record<DamienSize, SizeConfig> = {
  xs: { width: 24, height: 24 },
  sm: { width: 48, height: 48 },
  md: { width: 96, height: 96 },
  lg: { width: 160, height: 160 },
  xl: { width: 240, height: 240 },
};

/** Smallest size at which PNGs render. Sizes below this use SVG. */
export const SIZE_THRESHOLD: DamienSize = "md";

const SIZE_ORDER: DamienSize[] = ["xs", "sm", "md", "lg", "xl"];

export function shouldUsePng(size: DamienSize): boolean {
  return SIZE_ORDER.indexOf(size) >= SIZE_ORDER.indexOf(SIZE_THRESHOLD);
}

// ─── Animation Variants ───

export const mascotVariants: {
  idle: Variants;
  entrance: Variants;
  hover: Variants;
  loading: Variants;
} = {
  idle: {
    initial: { y: 0 },
    animate: {
      y: [0, -3, 0],
      transition: {
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  },
  entrance: {
    initial: { opacity: 0, scale: 0.8, y: 12 },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  },
  hover: {
    initial: { scale: 1 },
    animate: {
      scale: 1.05,
      transition: { duration: 0.2, ease: "easeOut" },
    },
  },
  loading: {
    initial: { opacity: 0.6 },
    animate: {
      opacity: [0.6, 1, 0.6],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  },
};

// ─── Theme Colors ───

export const MASCOT_COLORS = {
  body: "var(--foreground)",
  eyePrimary: "var(--mascot-eye-primary)",
  eyeSecondary: "var(--mascot-eye-secondary)",
  whisker: "var(--foreground)",
} as const;
