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
    <section aria-labelledby="team-title" className="bg-[#F5EEDC] py-20 md:py-28 overflow-hidden">
      <div className="container-site">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
          <Link
            href="/equipe"
            className="link-arrow shrink-0 text-forest"
          >
            Découvrir tout le bureau exécutif <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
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
              className="group relative flex flex-col overflow-hidden rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-2xl rounded-bl-2xl border border-forest/15 bg-forest shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {/* Portrait géométrique */}
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Dégradé subtil en bas */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-forest via-forest/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                />

                {/* Numéro géométrique en haut */}
                <span className="absolute left-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream/25 bg-forest/65 font-condensed text-sm font-bold tracking-wider text-gold-light backdrop-blur-md">
                  0{i + 1}
                </span>

                {/* Barre de rôle au repos (toujours visible sur mobile/desktop) */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  {/* Ligne dorée qui se déroule au survol avant l'affichage du nom */}
                  <div
                    aria-hidden="true"
                    className="mb-3 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />

                  {/* Rôle avec léger déroulement */}
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:translate-y-1 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
                    {member.role}
                  </p>

                  {/* Nom qui se dévoile par déroulement vertical au survol sur desktop (visible sur mobile) */}
                  <div className="mt-1.5 overflow-hidden">
                    <h3 className="font-serif text-lg font-bold leading-snug text-cream transition-all duration-500 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                      {member.name}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
