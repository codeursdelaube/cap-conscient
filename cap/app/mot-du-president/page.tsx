import type { Metadata } from "next";
import { PresidentMessage } from "@/components/sections/PresidentMessage";

export const metadata: Metadata = {
  title: "Mot du président — CAP CONSCIENT",
  description:
    "Découvrez le message de YOVO Komivi Mawudem, Président de l'association humanitaire CAP CONSCIENT à Lomé, Togo.",
};

export default function MotDuPresidentPage() {
  return (
    <>
      <section className="relative min-h-[38vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">
            Présidence
          </p>
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Mot du président
          </h1>
        </div>
      </section>
      <PresidentMessage />
    </>
  );
}
