import Link from "next/link";
import { TeamGrid } from "@/components/sections/TeamGrid";

export function TeamSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071D17] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-[#D4AF37]/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#1C6B4D]/20 blur-[100px]" />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center md:mb-14">
          <p className="mb-3 font-sans text-xs uppercase tracking-[0.4em] text-[#E8C766]">
            Notre équipe
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#F5EEDC] md:text-5xl">
            Les visages engagés sur le terrain
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-sm leading-relaxed text-[#CBBFA6] md:text-base">
            Des femmes et des hommes réunis par la volonté de faire grandir le
            potentiel de chaque communauté.
          </p>
        </div>

        <TeamGrid />

        <div className="mt-12 text-center">
          <Link
            href="/equipe"
            className="group inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-widest text-[#F5EEDC] transition-all duration-300 hover:border-[#E8C766] hover:bg-[#D4AF37]/10 hover:text-[#E8C766]"
          >
            Découvrir tout le bureau exécutif
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
