import type { Metadata } from "next";
import Link from "next/link";
import { Users, HeartHandshake, Sprout } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Agir — CAP CONSCIENT",
  description: "Rejoignez CAP CONSCIENT : adhérez, devenez bénévole ou faites un don.",
};

const actionCards = [
  {
    title: "Adhérer",
    desc: "Rejoignez la communauté CAP CONSCIENT et participez activement à nos décisions et projets.",
    icon: Users,
    href: "/adhesion",
    cta: "Devenir membre",
  },
  {
    title: "Être bénévole",
    desc: "Mettez vos compétences et votre temps au service des communautés sur le terrain.",
    icon: HeartHandshake,
    href: "/benevolat",
    cta: "Proposer mon aide",
    highlight: true,
  },
  {
    title: "Faire un don",
    desc: "Chaque contribution, même petite, transforme durablement des vies.",
    icon: Sprout,
    href: "/faire-un-don",
    cta: "Faire un don",
  },
];

export default function AgirPage() {
  return (
    <>
      <section className="relative min-h-[40vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">Agir</p>
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Passez à l&apos;action
          </h1>
        </div>
      </section>

      <section className="bg-[#F5EEDC] py-20">
        <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-12">
          <div className="grid md:grid-cols-3 gap-8">
            {actionCards.map((item) => (
              <div
                key={item.title}
                className={
                  item.highlight
                    ? "bg-[#D4AF37] rounded-2xl p-8 text-center shadow-md"
                    : "bg-white rounded-2xl p-8 border border-[#06241A]/10 shadow-sm text-center"
                }
              >
                <div
                  className={
                    item.highlight
                      ? "w-14 h-14 rounded-full bg-[#06241A] mx-auto mb-5 flex items-center justify-center"
                      : "w-14 h-14 rounded-full bg-[#06241A]/10 mx-auto mb-5 flex items-center justify-center"
                  }
                >
                  <item.icon size={26} className="text-[#D4AF37]" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#06241A] mb-3">{item.title}</h2>
                <p
                  className={
                    item.highlight
                      ? "text-[#06241A]/85 font-sans text-sm leading-relaxed mb-6"
                      : "text-[#7A5A3E] font-sans text-sm leading-relaxed mb-6"
                  }
                >
                  {item.desc}
                </p>
                <Link
                  href={item.href}
                  className="inline-flex bg-[#06241A] text-[#F5EEDC] rounded-full px-6 py-2.5 font-sans font-semibold text-sm hover:bg-[#0B3326] transition-colors"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#06241A] text-[#F5EEDC] rounded-full px-8 py-3 font-sans font-semibold text-sm hover:bg-[#0B3326] transition-colors"
            >
              Contacter via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
