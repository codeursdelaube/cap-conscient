import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-cream-soft px-4 py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-28 -z-10 h-[28rem] w-[28rem] rounded-full border-[3rem] border-gold/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-44 -left-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-forest/5 blur-3xl" />

      <div className="container-site w-full">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-forest/70 transition hover:text-forest">
            <ArrowLeft size={16} aria-hidden="true" /> Retour à l’accueil
          </Link>

          <div className="mt-14 grid items-center gap-8 md:mt-16 md:grid-cols-[auto_1fr] md:gap-12">
            <div aria-hidden="true" className="font-condensed text-[8rem] font-bold leading-none tracking-[-0.08em] text-gold md:text-[11rem]">
              404
            </div>
            <div>
              <p className="eyebrow">CAP CONSCIENT</p>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-forest md:text-5xl">
                Contenu indisponible.
              </h1>
              <p className="mt-5 max-w-xl leading-relaxed text-terre-light">
                Retrouvez les actions et les rendez-vous de CAP CONSCIENT depuis les pages ci-dessous.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/" className="btn btn-forest">
                  <Home size={17} aria-hidden="true" /> Accueil
                </Link>
                <Link href="/agenda" className="btn btn-outline-dark">
                  <CalendarDays size={17} aria-hidden="true" /> Voir l’agenda <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 flex items-center gap-3 border-t border-forest/10 pt-6 text-xs font-semibold uppercase tracking-[0.16em] text-forest/50">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
            Communauté des Acteurs du Potentiel Conscient
          </div>
        </div>
      </div>
    </section>
  );
}
