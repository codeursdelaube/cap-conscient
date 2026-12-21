import type { Metadata } from "next";
import { connection } from "next/server";
import Image from "next/image";
import { getLatestNews } from "@/data/content";

export const instant = false;

export const metadata: Metadata = {
  title: "Actualités — CAP CONSCIENT",
  description: "Les dernières nouvelles et articles de CAP CONSCIENT.",
};

export default async function ActualitesPage() {
  await connection();
  const articles = await getLatestNews();
  return (
    <>
      <section className="relative min-h-[40vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">Actualités</p>
          <h1 className="font-serif text-4xl md:text-6xl text-[#F5EEDC]">Nos dernières nouvelles</h1>
        </div>
      </section>
      <section className="bg-[#FAF9F5] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {articles.length === 0 ? (
            <p className="py-12 text-center text-forest/70">Aucune actualité pour le moment.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <article id={article.slug} key={article.id} className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#06241A]/10 bg-white shadow-sm">
                  <div className="relative h-56 overflow-hidden bg-forest/10">
                    <Image src={article.imageUrl} alt={article.title} fill sizes="(max-width: 768px) 100vw, 33vw" unoptimized={article.imageUrl.startsWith("http")} className="object-cover" />
                  </div>
                  <div className="p-6">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-sans font-semibold uppercase tracking-widest text-[#896719]">{article.category}</span>
                      <time dateTime={article.date} className="text-xs text-[#7A5A3E]">
                        {new Date(`${article.date}T00:00:00.000Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                      </time>
                    </div>
                    <h2 className="font-serif text-xl leading-tight text-[#06241A]">{article.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#7A5A3E]">{article.excerpt}</p>
                    {article.content !== article.excerpt && <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[#7A5A3E]">{article.content}</div>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
