"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { team } from "@/data/team";
import { MOTION_CONFIG } from "@/lib/motion";

export function TeamGrid() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6">
      {team.map((member, i) => (
        <motion.article
          key={member.name}
          initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={MOTION_CONFIG.viewport}
          transition={{
            duration: MOTION_CONFIG.duration.base,
            delay: i * 0.07,
            ease: MOTION_CONFIG.ease,
          }}
          whileHover={prefersReduced ? undefined : { y: -8, scale: 1.015 }}
          className="group relative isolate overflow-hidden rounded-[1.35rem] border border-[#D4AF37]/15 bg-[#0B3326] shadow-[0_14px_40px_rgba(0,0,0,0.18)] transition-[border-color,box-shadow] duration-500 hover:border-[#E8C766]/65 hover:shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
        >
          <div className="relative aspect-[4/4.8] overflow-hidden bg-[#102D23]">
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071D17] via-transparent to-black/5 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B3326] to-transparent" />
          </div>
          <div className="relative -mt-2 min-h-[112px] px-4 pb-5 pt-3 sm:px-5">
            <span className="mb-3 block h-px w-8 bg-[#D4AF37]/70 transition-[width] duration-500 group-hover:w-14 group-hover:bg-[#E8C766]" />
            <h3 className="font-serif text-base leading-snug text-[#F5EEDC] sm:text-lg">
              {member.name}
            </h3>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#CBBFA6] sm:text-sm">
              {member.role}
            </p>
          </div>
          <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-28 w-28 rounded-full bg-[#D4AF37]/0 blur-3xl transition-colors duration-700 group-hover:bg-[#D4AF37]/20" />
        </motion.article>
      ))}
    </div>
  );
}
