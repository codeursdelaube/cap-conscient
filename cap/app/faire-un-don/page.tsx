import type { Metadata } from "next";
import { Suspense } from "react";
import { DonationBox } from "@/components/sections/DonationBox";

export const metadata: Metadata = {
  title: "Faire un don — CAP CONSCIENT",
  description: "Soutenez les actions humanitaires et communautaires de CAP CONSCIENT par un don sécurisé.",
};

export default function FaireUnDonPage() {
  return (
    <>
      <section className="relative min-h-[38vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">
            Soutenir
          </p>
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Faire un don
          </h1>
        </div>
      </section>
      <section className="bg-[#F5EEDC] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Suspense
            fallback={
              <div className="mx-auto max-w-2xl bg-white rounded-2xl p-10 text-center font-sans text-sm text-[#7A5A3E]">
                Chargement du formulaire de don...
              </div>
            }
          >
            <DonationBox />
          </Suspense>
        </div>
      </section>
    </>
  );
}
