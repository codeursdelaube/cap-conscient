import type { Metadata } from "next";
import Image from "next/image";
import { team } from "@/data/team";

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
      <section className="bg-[#F5EEDC] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {team.map((member) => (
              <div key={member.name} className="group flex flex-col text-left">
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#06241A]/10 group-hover:border-[#D4AF37] transition-colors duration-300 mb-4 shadow-sm bg-[#06241A]/5">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-lg text-[#06241A] mb-1 leading-snug">{member.name}</h3>
                <p className="text-[#7A5A3E] font-sans text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
