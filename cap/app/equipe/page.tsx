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
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Les acteurs du changement
          </h1>
        </div>
      </section>
      <section className="bg-[#F5EEDC] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-8 md:gap-10">
            {team.map((member, i) => (
              <article
                key={member.name}
                tabIndex={0}
                className="group flex w-44 flex-col items-center text-center focus-visible:outline-none"
              >
                <div className="relative mb-4 p-1.5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/40 transition-transform duration-700 ease-out group-hover:rotate-45 group-hover:border-[#D4AF37]"
                  />
                  <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-[#06241A]/15 bg-[#06241A] shadow-md transition-all duration-500 group-hover:border-[#D4AF37] group-hover:shadow-xl">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="128px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                  <span className="absolute -bottom-1 right-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#06241A] font-condensed text-xs font-bold tracking-wider text-[#E8C766] shadow-sm">
                    0{i + 1}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mb-2 h-[2px] w-10 origin-center scale-x-0 bg-[#D4AF37] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5C0F]">
                  {member.role}
                </p>
                <div className="mt-1 overflow-hidden">
                  <h2 className="font-serif text-base font-bold leading-snug text-[#06241A] transition-all duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    {member.name}
                  </h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
