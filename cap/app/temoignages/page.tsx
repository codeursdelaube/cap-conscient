import type { Metadata } from "next";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "Témoignages — CAP CONSCIENT",
  description:
    "Découvrez les témoignages des bénéficiaires, partenaires et bénévoles de CAP CONSCIENT à Lomé, Togo.",
};

export default function TemoignagesPage() {
  return (
    <>
      <section className="relative min-h-[38vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">
            Témoignages
          </p>
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Ce qu&apos;ils disent de nous
          </h1>
        </div>
      </section>
      <Testimonials />
    </>
  );
}
