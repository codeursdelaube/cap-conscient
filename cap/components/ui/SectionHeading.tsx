"use client";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { MOTION_CONFIG } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** "light" = fond clair, "dark" = fond sombre */
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "center",
  id,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_CONFIG.viewport}
      transition={{ duration: MOTION_CONFIG.duration.base, ease: MOTION_CONFIG.ease }}
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <p className={cn("eyebrow mb-4", dark && "eyebrow-dark", align === "center" && "justify-center")}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "font-serif text-[2.25rem] font-bold tracking-tight leading-[1.06] md:text-5xl",
          dark ? "text-cream" : "text-forest"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base md:text-lg leading-relaxed",
            dark ? "text-cream-muted" : "text-terre-light"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
