"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { pillars } from "@/data/pillars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

// Ordre affiché sur la page d'accueil : Leadership & Développement Personnel en avant + 3 autres domaines (4 au total)
const FEATURED_IDS = ["leadership", "education", "formation", "sante"];
const featuredPillars = FEATURED_IDS.map((id) => pillars.find((p) => p.id === id)).filter(
  (p): p is NonNullable<typeof p> => Boolean(p)
);

export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="py-20 md:py-32">
      <div className="container-site">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="pillars-title"
            align="left"
            eyebrow="Nos domaines"
            title={
              <>
                Là où nous agissons, <span className="italic text-terre-light">chaque jour.</span>
              </>
            }
            description="Des actions concrètes et ancrées dans les besoins réels des communautés à la base."
          />
          <Link href="/actions" className="btn btn-outline-dark shrink-0 self-start md:self-auto">
            Toutes nos actions <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid auto-rows-[16rem] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredPillars.map((pillar, i) => {
            const big = i === 0;
            const Icon = pillar.icon;
            return (
              <motion.li
                key={pillar.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={cn(big && "md:col-span-2 md:row-span-2")}
              >
                <Link
                  href={`/actions#${pillar.id}`}
                  className="group relative flex h-full flex-col justify-end overflow-hidden rounded-[1.75rem] bg-forest p-6 md:p-7 transition-transform duration-300 ease-out hover:-translate-y-1"
                >
                  <Image
                    src={pillar.image}
                    alt=""
                    fill
                    sizes={big ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-forest via-forest/70 to-forest/10" />

                  <span className="absolute left-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-cream/15 text-gold-light ring-1 ring-cream/25 backdrop-blur-md md:left-7 md:top-7">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-gold text-forest opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:opacity-100 md:right-7 md:top-7"
                  >
                    <ArrowUpRight size={20} />
                  </span>

                  <div className="relative">
                    <h3 className={cn("font-serif font-bold leading-tight text-cream", big ? "text-3xl md:text-4xl" : "text-xl")}>
                      {pillar.title}
                    </h3>
                    <p className={cn("mt-2 text-sm leading-relaxed text-cream/85", big ? "max-w-md md:text-base" : "line-clamp-2")}>
                      {pillar.description}
                    </p>
                  </div>
                </Link>
              </motion.li>
            );
          })}

          {/* Carte d'appel */}
          <motion.li
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-gold p-7">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-forest/10" />
              <p className="relative max-w-sm font-serif text-2xl font-bold leading-snug text-forest md:text-3xl">
                Un projet vous parle ? Donnez-lui de l&apos;élan.
              </p>
              <div className="relative flex flex-wrap gap-3">
                <Link href="/agir#don" className="btn btn-forest">
                  Soutenir un projet
                </Link>
                <Link href="/actions" className="btn border-[1.5px] border-forest/30 text-forest hover:border-forest">
                  Découvrir tous nos domaines
                </Link>
              </div>
            </div>
          </motion.li>
        </ul>
      </div>
    </section>
  );
}
