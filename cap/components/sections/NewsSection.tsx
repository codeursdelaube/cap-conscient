"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const articles = [
  {
    image: "/education.jpg",
    category: "Éducation",
    date: "2026-11-15",
    dateLabel: "15 nov. 2026",
    title: "Une nouvelle salle d'alphabétisation à Adidogomé",
    excerpt: "Grâce à nos partenaires, 40 adultes suivent désormais des cours dans un cadre digne et adapté.",
  },
  {
    image: "/santeprimaire.jpg",
    category: "Santé",
    date: "2026-11-02",
    dateLabel: "2 nov. 2026",
    title: "Prévention sanitaire : 500 enfants sensibilisés",
    excerpt: "Notre équipe de santé communautaire est intervenue dans 5 quartiers de Lomé.",
  },
  {
    image: "/autonomisation.png",
    category: "Autonomisation",
    date: "2026-10-18",
    dateLabel: "18 oct. 2026",
    title: "20 femmes créent leur coopérative agricole",
    excerpt: "Au terme d'un programme de 3 mois, elles lancent leur activité dans la commune du Golfe 7.",
  },
];

export function NewsSection() {
  return (
    <section id="actualites" aria-labelledby="news-title" className="py-20 md:py-32 scroll-mt-24">
      <div className="container-site">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="news-title"
            align="left"
            eyebrow="Actualités"
            title={<>Les dernières <span className="italic text-terre-light">nouvelles.</span></>}
          />
          <Link href="/actualites" className="link-arrow shrink-0 text-forest">
            Toutes les actualités <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {articles.map((art, i) => (
            <motion.li
              key={art.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <article className="group relative flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-forest">
                  <Image
                    src={art.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-forest">
                    {art.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col pt-5">
                  <time dateTime={art.date} className="text-sm text-terre-light">{art.dateLabel}</time>
                  <h3 className="mt-2 font-serif text-2xl leading-snug text-forest">
                    {/* Le lien couvre toute la carte */}
                    <Link href="/actualites" className="after:absolute after:inset-0 after:content-[''] hover:underline decoration-gold decoration-2 underline-offset-4">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-terre-light leading-relaxed">{art.excerpt}</p>
                  <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                    Lire l&apos;article
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
