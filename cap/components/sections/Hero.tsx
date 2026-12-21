"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { useSplash } from "@/components/providers/SplashProvider";
import type { PublicAnnouncement } from "@/data/content";
import { formatEventDate } from "@/data/events";
import { AnimatedText } from "@/components/ui/AnimatedText";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero({ announcements }: { announcements: PublicAnnouncement[] }) {
  const { splashDone } = useSplash();
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  useEffect(() => {
    if (announcements.length <= 1) return;
    const timer = window.setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [announcements.length]);

  const currentEvent = announcements[announcementIndex];

  return (
    <section aria-labelledby="hero-title" className="relative p-2 md:p-3">
      <div className="relative isolate flex min-h-[calc(100svh-1rem)] md:min-h-[calc(100svh-1.5rem)] items-end overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-forest">
        {/* Image de fond */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: splashDone ? 1 : 1.1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 -z-10"
        >
          <Image
            src="/images/about/about-1.jpg"
            alt="Des enfants souriants rassemblés lors d'une action de CAP CONSCIENT"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_30%]"
          />
        </motion.div>
        {/* Voiles pour la lisibilité */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-forest via-forest/65 to-forest/20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-forest/95 via-forest/45 to-transparent" />

        <div className="container-site w-full pb-10 pt-32 md:pb-16 lg:pb-20">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <motion.div
              variants={container}
              initial="hidden"
              animate={splashDone ? "show" : "hidden"}
              className="lg:col-span-8"
            >
              <h1
                id="hero-title"
                className="font-serif text-[2.6rem] font-bold tracking-tight leading-[1.01] text-cream sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
              >
                <AnimatedText text="Éveiller le potentiel," immediate ready={splashDone} delay={0.12} />{" "}
                <span className="text-gold-light">
                  <AnimatedText text="transformer" immediate ready={splashDone} delay={0.28} />
                </span>{" "}
                <AnimatedText text="les communautés." immediate ready={splashDone} delay={0.36} />
              </h1>

              <motion.p
                variants={item}
                className="mt-6 max-w-xl text-base leading-relaxed text-cream/90 md:text-lg"
              >
                Éducation, santé primaire, leadership et environnement : nous accompagnons les
                enfants, les jeunes et les femmes du Togo pour bâtir un avenir autonome et digne.
              </motion.p>

              <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
                <Link href="/actions" className="btn btn-gold">
                  Découvrir nos actions <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/benevolat" className="btn btn-outline-light">
                  Agir avec nous
                </Link>
              </motion.div>
            </motion.div>

            {/* Carte géométrique avec auto-swipe toutes les 7 secondes : prochain rendez-vous */}
            {currentEvent && (
              <motion.aside
                aria-label="Prochains rendez-vous"
                initial={{ opacity: 0, y: 40 }}
                animate={splashDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:col-span-4 lg:block"
              >
                <div className="overflow-hidden rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-2xl rounded-bl-2xl border border-gold/25 bg-forest/65 p-7 backdrop-blur-xl shadow-2xl">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                      Prochain rendez-vous
                    </p>
                    {announcements.length > 1 && (
                      <div className="flex items-center gap-1.5" aria-label="Changer de rendez-vous">
                        {announcements.map((ev, i) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => setAnnouncementIndex(i)}
                            aria-label={`Voir ${ev.title}`}
                            aria-current={i === announcementIndex ? "true" : undefined}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              i === announcementIndex ? "w-5 bg-gold" : "w-1.5 bg-cream/35 hover:bg-cream/65"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative mt-3 min-h-[11.5rem] overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentEvent.id}
                        initial={{ opacity: 0, x: 36 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -36 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="font-serif text-2xl font-bold leading-snug text-cream">
                          {currentEvent.title}
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-cream-muted">
                          <li className="flex items-center gap-2">
                            <CalendarDays size={16} aria-hidden="true" className="text-gold shrink-0" />
                            {formatEventDate(currentEvent.date)}
                          </li>
                          <li className="flex items-center gap-2">
                            <MapPin size={16} aria-hidden="true" className="text-gold shrink-0" />
                            {currentEvent.location}
                          </li>
                        </ul>
                        <Link href="/benevolat" className="link-arrow mt-5 text-sm text-cream">
                          Participer <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.aside>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
