"use client";

import { memo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion";
import {
  type DamienPose,
  type DamienSize,
  SIZE_MAP,
  shouldUsePng,
} from "./mascot-config";

// SVG Pose imports (used for xs/sm sizes)
import { HappyPose } from "./poses/happy";
import { ConfusedPose } from "./poses/confused";
import { StartledPose } from "./poses/startled";
import { SleepingPose } from "./poses/sleeping";
import { CelebratingPose } from "./poses/celebrating";
import { PointingPose } from "./poses/pointing";

import { BoredPose } from "./poses/bored";
import { WavingPose } from "./poses/waving";
import { NervousPose } from "./poses/nervous";
import { ThinkingPose } from "./poses/thinking";
import { EmptyBoxPose } from "./poses/empty-box";
import { BufferingPose } from "./poses/buffering";

// ─── Pose Component Map (SVG fallback for xs/sm) ───

const POSE_COMPONENTS: Record<DamienPose, React.ComponentType<{ className?: string }>> = {
  happy: HappyPose,
  confused: ConfusedPose,
  startled: StartledPose,
  sleeping: SleepingPose,
  celebrating: CelebratingPose,
  pointing: PointingPose,

  bored: BoredPose,
  waving: WavingPose,
  nervous: NervousPose,
  thinking: ThinkingPose,
  "empty-box": EmptyBoxPose,
  buffering: BufferingPose,
};

// ─── PNG Path Map (for md/lg/xl rendering) ───

const POSE_PNG_PATHS: Record<DamienPose, string> = {
  happy: "/mascot/happy.png",
  confused: "/mascot/confused.png",
  startled: "/mascot/startled.png",
  sleeping: "/mascot/sleeping.png",
  celebrating: "/mascot/celebrating.png",
  pointing: "/mascot/pointing.png",

  bored: "/mascot/bored.png",
  waving: "/mascot/waving-hello.png",
  nervous: "/mascot/nervous.png",
  thinking: "/mascot/thinking.png",
  "empty-box": "/mascot/empty-box.png",
  buffering: "/mascot/buffering.png",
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
  const { width, height } = SIZE_MAP[size];
  const usePng = shouldUsePng(size);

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
      {usePng ? (
        <Image
          src={POSE_PNG_PATHS[pose]}
          alt=""
          width={width}
          height={height}
          className="w-full h-full object-contain"
          aria-hidden="true"
        />
      ) : (
        (() => {
          const PoseComponent = POSE_COMPONENTS[pose];
          return <PoseComponent className="w-full h-full" />;
        })()
      )}
    </motion.div>
  );
}

export const MascotDamien = memo(MascotDamienInner);
