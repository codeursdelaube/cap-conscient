"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { team } from "@/data/team";
import { MOTION_CONFIG } from "@/lib/motion";
import { AnimatedText } from "@/components/ui/AnimatedText";

export function TeamSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section aria-labelledby="team-title" className="bg-[#F5EEDC] py-16 md:py-24 overflow-hidden">
      <div className="container-site">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4">Notre équipe</p>
            <h2
              id="team-title"
              className="font-serif text-[2.25rem] font-bold tracking-tight leading-[1.08] text-forest md:text-5xl"
            >
              <AnimatedText text="Les visages engagés" />{" "}
              <span className="text-terre-light">
                <AnimatedText text="sur le terrain." delay={0.18} />
              </span>
            </h2>
          </div>
          <Link href="/equipe" className="link-arrow shrink-0 text-forest">
            Découvrir tout le bureau exécutif <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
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
              tabIndex={0}
              className="group flex w-40 sm:w-44 flex-col items-center text-center focus-visible:outline-none"
            >
              {/* Cadre rond compact + anneau doré animé */}
              <div className="relative mb-4 p-1.5">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-dashed border-gold/40 transition-transform duration-700 ease-out group-hover:rotate-45 group-hover:border-gold group-focus-visible:border-gold"
                />
                <div className="relative h-28 w-28 md:h-32 md:w-32 overflow-hidden rounded-full border-2 border-forest/15 bg-forest shadow-md transition-all duration-500 group-hover:border-gold group-hover:shadow-xl">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="128px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <span className="absolute -bottom-1 right-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 bg-forest font-condensed text-xs font-bold tracking-wider text-gold-light shadow-sm">
                  0{i + 1}
                </span>
              </div>

              {/* Ligne dorée qui se déroule au survol */}
              <div
                aria-hidden="true"
                className="mb-2 h-[2px] w-10 origin-center scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />

              {/* Rôle */}
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-ink">
                {member.role}
              </p>

              {/* Nom avec déroulement fluide au survol sur desktop (visible sur mobile) */}
              <div className="mt-1 overflow-hidden">
                <h3 className="font-serif text-base font-bold leading-snug text-forest transition-all duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                  {member.name}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
