"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Home, RefreshCw } from "lucide-react";

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section className="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-cream-soft px-4 py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full border-[3rem] border-gold/10" />
      <div className="container-site w-full">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-forest/10 bg-white/80 p-7 shadow-sm md:p-12">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/20 text-forest">
            <AlertTriangle size={26} aria-hidden="true" />
          </div>
          <p className="eyebrow mt-7">Petit contretemps</p>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-forest md:text-4xl">
            Cette page n’a pas pu s’afficher.
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-terre-light">
            Une erreur inattendue est survenue. Vous pouvez réessayer ou revenir à l’accueil.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={retry} className="btn btn-forest">
              <RefreshCw size={17} aria-hidden="true" /> Réessayer
            </button>
            <Link href="/" className="btn btn-outline-dark">
              <Home size={17} aria-hidden="true" /> Accueil <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
