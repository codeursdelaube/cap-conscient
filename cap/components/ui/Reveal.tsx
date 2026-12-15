"use client";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = MOTION_CONFIG.duration.base,
  className,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const d = MOTION_CONFIG.distance.md;
  const offset =
    direction === "up"
      ? { y: d }
      : direction === "down"
      ? { y: -d }
      : direction === "left"
      ? { x: d }
      : direction === "right"
      ? { x: -d }
      : {};

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={MOTION_CONFIG.viewport}
      transition={{ duration, delay, ease: MOTION_CONFIG.ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
