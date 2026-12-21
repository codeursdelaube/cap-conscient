"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, HandHeart, Sprout, Users } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";

const doors = [
  {
    icon: Users,
    title: "Adhérer",
    text: "Devenez membre et participez aux décisions et aux projets de l'association.",
    cta: "Devenir membre",
    href: "/adhesion",
  },
  {
    icon: HandHeart,
    title: "Être bénévole",
    text: "Offrez vos compétences et votre temps aux communautés sur le terrain.",
    cta: "Proposer mon aide",
    href: "/benevolat",
    highlight: true,
  },
  {
    icon: Sprout,
    title: "Soutenir",
    text: "Un don, même modeste, finance des actions concrètes et durables.",
    cta: "Faire un don",
    href: "/faire-un-don",
  },
];

function Lotus() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="0.6">
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse key={i} cx="50" cy="28" rx="9" ry="24" transform={`rotate(${i * 45} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="6" />
    </svg>
  );
}

export function CallToAction() {
  return (
    <section id="agir-ensemble" aria-labelledby="cta-title" className="px-2 pb-2 md:px-3 md:pb-3 scroll-mt-24">
      <div className="grain relative isolate overflow-hidden rounded-[1.75rem] bg-forest py-20 md:rounded-[2.5rem] md:py-28">
        <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-[30rem] w-[30rem] text-gold/10">
          <Lotus />
        </div>
        <div aria-hidden="true" className="absolute bottom-0 left-1/4 -z-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />

        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-dark mb-4">Agir ensemble</p>
            <h2 id="cta-title" className="font-serif text-[2.25rem] font-bold tracking-tight leading-[1.08] text-cream md:text-6xl">
              <AnimatedText text="Votre soutien" />{" "}
              <span className="text-gold-light">
                <AnimatedText text="change tout." delay={0.14} />
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream-muted">
              Chaque adhésion, chaque heure de bénévolat, chaque don contribue à transformer durablement des vies.
            </p>
          </div>

          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {doors.map((d, i) => (
              <motion.li
                key={d.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={d.href}
                  className={
                    d.highlight
                      ? "group flex h-full flex-col rounded-3xl bg-gold p-7 text-forest transition-transform hover:-translate-y-1"
                      : "group flex h-full flex-col rounded-3xl border border-cream/15 bg-cream/[0.04] p-7 text-cream transition-all hover:-translate-y-1 hover:border-gold/50 hover:bg-cream/[0.07]"
                  }
                >
                  <span
                    className={
                      d.highlight
                        ? "grid h-12 w-12 place-items-center rounded-full bg-forest text-gold"
                        : "grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold"
                    }
                  >
                    <d.icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-bold">{d.title}</h3>
                  <p className={d.highlight ? "mt-2 text-forest/80" : "mt-2 text-cream-muted"}>{d.text}</p>
                  <span className="mt-8 inline-flex items-center gap-1.5 font-semibold">
                    {d.cta}
                    <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
