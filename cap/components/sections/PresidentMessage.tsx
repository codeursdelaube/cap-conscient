"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { MOTION_CONFIG } from "@/lib/motion";

export function PresidentMessage() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="mot-du-president"
      aria-labelledby="president-message-title"
      className="bg-cream-soft py-20 md:py-28 scroll-mt-24 overflow-hidden"
    >
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo du président en grand */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={MOTION_CONFIG.viewport}
            transition={{ duration: MOTION_CONFIG.duration.slow, ease: MOTION_CONFIG.ease }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl border border-gold/40 bg-forest/5"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl bg-forest shadow-xl">
                <Image
                  src="/membres/president.png"
                  alt="YOVO Komivi Mawudem, Président de CAP CONSCIENT"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-forest/85 via-forest/30 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-gold/30 bg-forest/75 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-serif text-base font-bold text-cream">
                      YOVO Komivi Mawudem
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                      Président · CAP CONSCIENT
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Paroles du président animées */}
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">Mot du président</p>

            <h2
              id="president-message-title"
              className="font-serif text-[2.2rem] font-bold tracking-tight leading-[1.08] text-forest md:text-5xl"
            >
              <AnimatedText text="Éveiller les consciences," />{" "}
              <span className="text-terre-light">
                <AnimatedText text="bâtir ensemble l'avenir." delay={0.16} />
              </span>
            </h2>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_CONFIG.viewport}
              transition={{
                duration: MOTION_CONFIG.duration.base,
                delay: 0.22,
                ease: MOTION_CONFIG.ease,
              }}
              className="mt-8 space-y-5 border-l-2 border-gold/60 pl-6"
            >
              <Quote className="h-7 w-7 text-gold/70" aria-hidden="true" />
              <p className="text-base leading-relaxed text-terre md:text-lg">
                Chers membres, partenaires et amis de CAP CONSCIENT, notre engagement est né
                d&apos;une conviction profonde : chaque personne porte en elle un potentiel capable
                de transformer sa communauté lorsqu&apos;elle est accompagnée avec respect et dignité.
              </p>
              <p className="text-base leading-relaxed text-terre-light md:text-lg">
                À Lomé comme dans chaque localité où nous intervenons, nous agissons avec
                transparence et solidarité dans l&apos;éducation, la santé primaire, la formation,
                l&apos;environnement et l&apos;autonomisation, pour des résultats durables portés
                par les populations elles-mêmes.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_CONFIG.viewport}
              transition={{
                duration: MOTION_CONFIG.duration.base,
                delay: 0.35,
                ease: MOTION_CONFIG.ease,
              }}
              className="mt-8 flex items-center gap-4"
            >
              <span aria-hidden="true" className="h-[2px] w-10 bg-gold" />
              <div>
                <p className="font-serif text-lg font-bold text-forest">
                  YOVO Komivi Mawudem
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                  Président fondateur
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
