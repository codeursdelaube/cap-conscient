import type { Metadata } from "next";
import { TeamGrid } from "@/components/sections/TeamGrid";

export const metadata: Metadata = {
  title: "Équipe — CAP CONSCIENT",
  description:
    "Découvrez les membres du bureau exécutif de CAP CONSCIENT engagés sur le terrain à Lomé (Togo).",
};

export default function EquipePage() {
  return (
    <>
      <section className="relative min-h-[40vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">Notre équipe</p>
          <h1 className="font-serif text-4xl md:text-6xl text-[#F5EEDC]">Les acteurs du changement</h1>
        </div>
      </section>
      <section className="relative isolate overflow-hidden bg-[#071D17] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <TeamGrid />
        </div>
      </section>
    </>
  );
}
