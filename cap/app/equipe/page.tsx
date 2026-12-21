import type { Metadata } from "next";
import Image from "next/image";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Équipe — CAP CONSCIENT",
  description:
    "Découvrez tous les membres du bureau exécutif de CAP CONSCIENT engagés sur le terrain à Lomé (Togo).",
};

export default function EquipePage() {
  return (
    <>
      <section className="relative min-h-[40vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">Notre équipe</p>
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Le bureau exécutif
          </h1>
        </div>
      </section>
      <section className="bg-[#F5EEDC] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <article
                key={member.name}
                tabIndex={0}
                className="group flex flex-col items-center text-center focus-visible:outline-none"
              >
                <div className="relative mb-6 p-2.5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-2 border-dashed border-[#D4AF37]/45 transition-transform duration-700 ease-out group-hover:rotate-45 group-hover:border-[#D4AF37]"
                  />
                  <div className="relative h-52 w-52 md:h-56 md:w-56 overflow-hidden rounded-full border-2 border-[#06241A]/15 bg-[#06241A] shadow-xl transition-all duration-500 group-hover:border-[#D4AF37]">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="224px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute bottom-2 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#06241A] font-condensed text-sm font-bold tracking-wider text-[#E8C766] shadow-md">
                    0{i + 1}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mb-3 h-[2px] w-14 origin-center scale-x-0 bg-[#D4AF37] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7A5C0F]">
                  {member.role}
                </p>
                <h2 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#06241A]">
                  {member.name}
                </h2>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
