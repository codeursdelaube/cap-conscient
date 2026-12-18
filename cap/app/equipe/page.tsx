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
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">Les acteurs du changement</h1>
        </div>
      </section>
      <section className="bg-[#F5EEDC] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {team.map((member, i) => (
              <article
                key={member.name}
                tabIndex={0}
                className="group relative flex flex-col overflow-hidden rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-2xl rounded-bl-2xl border border-[#06241A]/15 bg-[#06241A] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:shadow-xl"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-[#06241A] via-[#06241A]/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                  />
                  <span className="absolute left-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5EEDC]/25 bg-[#06241A]/65 font-condensed text-sm font-bold tracking-wider text-[#E8C766] backdrop-blur-md">
                    0{i + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div
                      aria-hidden="true"
                      className="mb-3 h-[2px] w-full origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8C766]">
                      {member.role}
                    </p>
                    <div className="mt-1.5 overflow-hidden">
                      <h2 className="font-serif text-lg font-bold leading-snug text-[#F5EEDC] transition-all duration-500 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                        {member.name}
                      </h2>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
