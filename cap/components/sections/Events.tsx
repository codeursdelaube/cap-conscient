"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import type { PublicAnnouncement } from "@/data/content";
import { formatEventDate } from "@/data/events";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Events({ events }: { events: PublicAnnouncement[] }) {
  if (!events || events.length === 0) return null;

  return (
    <section id="agenda" aria-labelledby="events-title" className="px-2 md:px-3 scroll-mt-24">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-gold py-20 md:rounded-[2.5rem] md:py-28">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border-[28px] border-forest/10"
        />
        <div className="container-site">
          <SectionHeading
            id="events-title"
            tone="light"
            align="left"
            eyebrow="Agenda"
            className="[&_.eyebrow]:text-forest"
            title={
              <>
                Nos prochains <span className="italic text-forest/75">rendez-vous.</span>
              </>
            }
          />

          <ul className="mt-12 divide-y divide-forest/20 border-y border-forest/20">
            {events.map((ev, i) => {
              const day = formatEventDate(ev.date, { day: "2-digit", month: undefined, year: undefined });
              const month = formatEventDate(ev.date, { day: undefined, month: "short", year: undefined });
              return (
                <motion.li
                  key={ev.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <article className="group grid items-center gap-5 py-7 transition-transform duration-300 ease-out hover:-translate-y-0.5 md:grid-cols-[6rem_1fr_auto] md:gap-8">
                    <div className="flex items-baseline gap-2 md:block md:text-center">
                      <time dateTime={ev.date} className="contents">
                        <span aria-hidden="true" className="block font-condensed text-5xl font-bold leading-none text-forest md:text-6xl">
                          {day}
                        </span>
                        <span aria-hidden="true" className="block text-sm font-bold uppercase tracking-[0.15em] text-forest/80 md:mt-1">
                          {month}
                        </span>
                        <span className="sr-only">{formatEventDate(ev.date)}</span>
                      </time>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold leading-snug text-forest">{ev.title}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forest/80 md:text-base">
                        {ev.description}
                      </p>
                      <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-forest">
                        <MapPin size={15} aria-hidden="true" className="text-forest" />
                        {ev.location}
                      </p>
                    </div>
                    <Link
                      href="/agir"
                      className="btn btn-forest justify-self-start md:justify-self-end"
                    >
                      Participer<span className="sr-only"> : {ev.title}</span>{" "}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </article>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
