"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion";
import {
  type DamienPose,
  type DamienSize,
  SIZE_MAP,
  mascotVariants,
} from "./mascot-config";

// Pose imports
import { HappyPose } from "./poses/happy";
import { ConfusedPose } from "./poses/confused";
import { StartledPose } from "./poses/startled";
import { SleepingPose } from "./poses/sleeping";
import { CelebratingPose } from "./poses/celebrating";
import { PointingPose } from "./poses/pointing";
import { ShruggingPose } from "./poses/shrugging";
import { PeekingPose } from "./poses/peeking";
import { BoredPose } from "./poses/bored";
import { WavingPose } from "./poses/waving";
import { NervousPose } from "./poses/nervous";
import { ThinkingPose } from "./poses/thinking";

// ─── Pose Component Map ───

const POSE_COMPONENTS: Record<DamienPose, React.ComponentType<{ className?: string }>> = {
  happy: HappyPose,
  confused: ConfusedPose,
  startled: StartledPose,
  sleeping: SleepingPose,
  celebrating: CelebratingPose,
  pointing: PointingPose,
  shrugging: ShruggingPose,
  peeking: PeekingPose,
  bored: BoredPose,
  waving: WavingPose,
  nervous: NervousPose,
  thinking: ThinkingPose,
};

// ─── Props ───

interface MascotDamienProps {
  pose: DamienPose;
  size?: DamienSize;
  animated?: boolean;
  className?: string;
  ariaLabel?: string;
}

// ─── Component ───

function MascotDamienInner({
  pose,
  size = "md",
  animated = false,
  className,
  ariaLabel,
}: MascotDamienProps) {
  const prefersReduced = useReducedMotion();
  const PoseComponent = POSE_COMPONENTS[pose];
  const { width, height } = SIZE_MAP[size];

  const shouldAnimate = animated && !prefersReduced;

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, scale: 0.8, y: 12 } : false}
      animate={shouldAnimate ? { opacity: 1, scale: 1, y: 0 } : undefined}
      whileHover={shouldAnimate ? { scale: 1.05 } : undefined}
      transition={shouldAnimate ? { duration: 0.4, ease: "easeOut" } : undefined}
      style={{ width, height }}
      className={className}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : "true"}
    >
      <PoseComponent className="w-full h-full" />
    </motion.div>
  );
}

export const MascotDamien = memo(MascotDamienInner);
