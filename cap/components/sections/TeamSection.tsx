"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { team } from "@/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TeamSection() {
  return (
    <section aria-labelledby="team-title" className="bg-cream py-20 md:py-32">
      <div className="container-site">
        <SectionHeading
          id="team-title"
          eyebrow="Bureau exécutif"
          title={<>Les visages <span className="italic text-terre-light">de l&apos;engagement.</span></>}
          description="Une équipe de bénévoles passionnés qui porte la vision de CAP CONSCIENT au quotidien."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:mt-16 lg:grid-cols-5 lg:gap-5">
          {team.map((member, i) => (
            <motion.li
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl bg-forest-mid ring-1 ring-gold/30">
                <Image
                  src={member.image}
                  alt={`Portrait de ${member.name}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-serif text-lg leading-snug text-forest">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-gold-ink">{member.role}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link href="/equipe" className="link-arrow text-forest">
            Découvrir toute l&apos;équipe <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
