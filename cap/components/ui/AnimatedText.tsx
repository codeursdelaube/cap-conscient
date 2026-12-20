"use client";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** True for above-the-fold Hero text that animates immediately on mount */
  immediate?: boolean;
  /** Trigger state when immediate is true (e.g. splashDone) */
  ready?: boolean;
}

export function AnimatedText({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
  ready = true,
}: AnimatedTextProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate={immediate ? (ready ? "show" : "hidden") : undefined}
      whileInView={immediate ? undefined : "show"}
      viewport={immediate ? undefined : { once: true, amount: 0.05 }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "100%", opacity: 0 },
              show: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: 0.65,
                  delay: delay + i * stagger,
                  ease: MOTION_CONFIG.ease,
                },
              },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </motion.span>
  );
}
