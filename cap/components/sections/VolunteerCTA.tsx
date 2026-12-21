"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";

const steps = [
  { n: "01", title: "Contactez-nous", text: "Un message ou un appel suffit." },
  { n: "02", title: "Choisissez", text: "Éducation, santé, environnement…" },
  { n: "03", title: "Agissez", text: "Sur le terrain, à votre rythme." },
];

export function VolunteerCTA() {
  return (
    <section id="benevolat" aria-labelledby="volunteer-title" className="px-2 md:px-3 scroll-mt-24">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem]">
        <Image src="/im1.png" alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-forest via-forest/85 to-forest/40" />

        <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow eyebrow-dark mb-4">Bénévolat</p>
            <h2 id="volunteer-title" className="font-serif text-[2.25rem] font-bold tracking-tight leading-[1.08] text-cream md:text-6xl">
              <AnimatedText text="Donnez de votre temps," />{" "}
              <span className="text-gold-light">
                <AnimatedText text="recevez du sens." delay={0.18} />
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/90">
              Étudiants, professionnels, retraités : chaque compétence compte. Rejoignez les bénévoles qui
              font vivre nos actions à Lomé et au-delà.
            </p>
            <Link href="/benevolat" className="btn btn-gold mt-9">
              Devenir bénévole <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>

          <ol className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:justify-self-end lg:w-full lg:max-w-sm">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 rounded-2xl border border-cream/15 bg-forest/50 p-5 backdrop-blur-md"
              >
                <span aria-hidden="true" className="font-serif text-3xl text-gold">{s.n}</span>
                <span>
                  <span className="block font-semibold text-cream">{s.title}</span>
                  <span className="block text-sm text-cream-muted">{s.text}</span>
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
