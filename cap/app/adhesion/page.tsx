import type { Metadata } from "next";
import { AdhesionForm } from "@/components/sections/AdhesionForm";

export const metadata: Metadata = {
  title: "Adhésion — CAP CONSCIENT",
  description: "Devenez membre de l'association humanitaire CAP CONSCIENT à Lomé, Togo.",
};

export default function AdhesionPage() {
  return (
    <>
      <section className="relative min-h-[38vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">
            Adhésion
          </p>
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Devenir membre
          </h1>
        </div>
      </section>
      <section className="bg-[#F5EEDC] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <AdhesionForm />
        </div>
      </section>
    </>
  );
}
