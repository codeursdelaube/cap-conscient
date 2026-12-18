"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MapPin, Phone, Scale, Sprout, UsersRound } from "lucide-react";
import { siteConfig } from "@/data/site";
import { pillars } from "@/data/pillars";
import { AnimatedText } from "@/components/ui/AnimatedText";

const values = [
  { icon: Scale, title: "Indépendante", text: "Laïque, apolitique, à but non lucratif." },
  { icon: UsersRound, title: "De proximité", text: "Au cœur des quartiers et des villages." },
  { icon: Sprout, title: "Durable", text: "Des projets portés par les communautés." },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** Badge circulaire avec texte qui tourne lentement */
function RotatingBadge() {
  return (
    <div className="relative grid h-32 w-32 place-items-center rounded-full bg-forest text-gold shadow-2xl shadow-forest/30 md:h-36 md:w-36">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_24s_linear_infinite]">
        <defs>
          <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-cream-muted text-[8.4px] font-semibold uppercase tracking-[0.28em]">
          <textPath href="#badge-circle">Association humanitaire · pour l&apos;éveil ·</textPath>
        </text>
      </svg>
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          d="M12 0l2.2 7.8L22 5.6l-5.4 6.4L22 18.4l-7.8-2.2L12 24l-2.2-7.8L2 18.4l5.4-6.4L2 5.6l7.8 2.2z"
        />
      </svg>
    </div>
  );
}

export function About() {
  return (
    <section aria-labelledby="about-title" className="relative pb-20 pt-6 md:pb-32">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
        {/* ——— Composition visuelle ——— */}
        <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
          <div aria-hidden="true" className="absolute -left-16 top-1/4 -z-10 h-72 w-72 rounded-full bg-gold/25 blur-3xl" />

          {/* Image principale */}
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(10% 10% 10% 10% round 2.5rem)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 2.5rem)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease }}
            className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl bg-forest"
          >
            <Image
              src="/education.jpg"
              alt="Élèves en classe lors d'un programme éducatif soutenu par CAP CONSCIENT"
              fill
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-forest/70 to-transparent" />
            <p className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-cream/25 bg-forest/40 px-4 py-2 text-sm font-medium text-cream backdrop-blur-md">
              <MapPin size={15} aria-hidden="true" className="text-gold-light" />
              Lomé, Togo
            </p>
          </motion.div>

          {/* Image secondaire qui chevauche */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
            className="absolute -bottom-10 right-0 aspect-[4/5] w-[46%] overflow-hidden rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-2xl rounded-br-2xl bg-forest ring-[6px] ring-cream-soft shadow-2xl shadow-forest/25"
          >
            <Image
              src="/enfance.jpg"
              alt="Enfants souriants lors d'une activité d'éveil"
              fill
              sizes="(max-width: 1024px) 45vw, 22vw"
              className="object-cover"
            />
          </motion.div>

          {/* Puce chiffre */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="absolute right-[8%] top-8 flex items-center gap-3 rounded-2xl bg-cream-soft/90 py-3 pl-3 pr-5 shadow-xl shadow-forest/10 ring-1 ring-forest/5 backdrop-blur-md"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold font-serif text-xl text-forest">
              {pillars.length}
            </span>
            <span className="text-sm font-semibold leading-tight text-forest">
              domaines
              <br />
              d&apos;action
            </span>
          </motion.div>

          {/* Badge tournant */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.35, ease }}
            className="absolute -bottom-6 left-[30%] md:left-[36%]"
          >
            <RotatingBadge />
          </motion.div>
        </div>

        {/* ——— Texte ——— */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease }}
          className="lg:col-span-6 lg:pl-6"
        >
          <p className="eyebrow mb-5">Qui sommes-nous</p>
          <h2 id="about-title" className="font-serif text-[2.5rem] font-bold tracking-tight leading-[1.03] text-forest md:text-6xl">
            <AnimatedText text="Là où les besoins" />{" "}
            <span className="text-terre-light">
              <AnimatedText text="rencontrent le potentiel." delay={0.18} />
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-terre">
            <strong className="font-semibold text-forest">CAP CONSCIENT</strong> croit que le vrai
            développement naît de l&apos;intérieur. Nous aidons chaque enfant, femme, jeune et artisan à
            révéler son potentiel, pour des communautés qui bâtissent elles-mêmes leur avenir.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {values.map((v, i) => (
              <motion.li
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease }}
                className="group rounded-3xl border border-forest/10 bg-white/60 p-5 transition-colors hover:border-gold/60 hover:bg-white"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-gold transition-transform duration-300 group-hover:-translate-y-0.5">
                  <v.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-forest">{v.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-terre-light">{v.text}</p>
              </motion.li>
            ))}
          </ul>

          <figure className="mt-10 flex gap-4">
            <span aria-hidden="true" className="font-serif text-6xl leading-[0.8] text-gold">“</span>
            <div>
              <blockquote className="font-serif text-xl italic leading-relaxed text-forest">
                Nous allumons l&apos;étincelle qui permet à chaque communauté de bâtir son propre avenir,
                dans la dignité.
              </blockquote>
              <figcaption className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-ink">
                Notre promesse
              </figcaption>
            </div>
          </figure>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/a-propos" className="btn btn-forest">
              Notre histoire <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="group flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-forest/15 text-forest transition-colors group-hover:bg-gold group-hover:ring-gold">
                <Phone size={18} aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-terre-light">Appelez-nous</span>
                <span className="block font-semibold text-forest">{siteConfig.phone}</span>
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
