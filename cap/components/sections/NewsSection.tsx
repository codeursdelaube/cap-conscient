"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PublicNewsArticle } from "@/data/content";

export function NewsSection({ articles }: { articles: PublicNewsArticle[] }) {
  if (articles.length === 0) return null;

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
          {articles.map((article, index) => (
            <motion.li
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <article className="group relative flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-forest">
                  <Image src={article.imageUrl} alt={article.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-cream px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-forest">{article.category}</span>
                </div>
                <div className="flex flex-1 flex-col pt-5">
                  <time dateTime={article.date} className="text-sm text-terre-light">
                    {new Date(`${article.date}T00:00:00.000Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                  </time>
                  <h3 className="mt-2 font-serif text-2xl leading-snug text-forest">
                    <Link href={`/actualites#${article.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline decoration-gold decoration-2 underline-offset-4">{article.title}</Link>
                  </h3>
                  <p className="mt-3 text-terre-light leading-relaxed">{article.excerpt}</p>
                  <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                    Lire l’article <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
