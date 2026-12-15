"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { team } from "@/data/team";
import { MOTION_CONFIG } from "@/lib/motion";

export function TeamSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#F5EEDC] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-3">
            Notre équipe
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#06241A] leading-tight">
            Les visages engagés sur le terrain
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {team.map((member, i) => (
            <motion.article
              key={member.name}
              initial={prefersReduced ? false : { opacity: 0, y: MOTION_CONFIG.distance.sm }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_CONFIG.viewport}
              transition={{
                duration: MOTION_CONFIG.duration.base,
                delay: i * MOTION_CONFIG.stagger.tight,
                ease: MOTION_CONFIG.ease,
              }}
              className="group flex flex-col text-left"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#06241A]/5 border border-[#06241A]/10 group-hover:border-[#D4AF37] transition-colors duration-300 shadow-sm mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-base md:text-lg text-[#06241A] mb-1 leading-snug">
                {member.name}
              </h3>
              <p className="text-[#7A5A3E] font-sans text-sm">{member.role}</p>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/equipe"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest font-semibold text-[#06241A] hover:text-[#D4AF37] transition-colors"
          >
            Découvrir tout le bureau exécutif →
          </Link>
        </div>
      </div>
    </section>
  );
}
