"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { pillars } from "@/data/pillars";

const socialIcons: Record<string, React.ReactNode> = {
  tiktok: (
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  ),
  youtube: (
    <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  ),
  facebook: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
  linkedin: (
    <>
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
};
const socialLabels: Record<string, string> = {
  tiktok: "TikTok",
  youtube: "YouTube",
  facebook: "Facebook",
  linkedin: "LinkedIn",
};

export function Footer() {
  // Année lue côté client seulement (compatible avec le prérendu)
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026
  );

  const socials = Object.entries(siteConfig.social).filter(
    ([key, url]) => Boolean(url && url !== "#" && socialIcons[key])
  );
  const tel = siteConfig.phone.replace(/[^\d+]/g, "");

  return (
    <div className="px-2 pb-2 pt-2 md:px-3 md:pb-3 md:pt-3">
      <footer className="grain relative overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem] bg-forest text-cream-muted">
      <div aria-hidden="true" className="absolute -top-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-site relative pt-20 pb-10">
        {/* Vision, Mission & Valeurs — mis en avant avec caractères agrandis */}
        <div className="border-b border-cream/15 pb-14">
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            <div>
              <h2 className="font-serif text-xl font-bold uppercase tracking-[0.14em] text-gold md:text-2xl">
                Notre vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/90 md:text-lg">
                Bâtir des communautés autonomes et solidaires où chaque enfant, jeune et femme révèle son potentiel et devient acteur de son propre développement.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold uppercase tracking-[0.14em] text-gold md:text-2xl">
                Notre mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/90 md:text-lg">
                Promouvoir le développement communautaire à la base à travers l&apos;éducation, la santé primaire, le leadership, l&apos;environnement et l&apos;autonomisation.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold uppercase tracking-[0.14em] text-gold md:text-2xl">
                Nos valeurs
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/90 md:text-lg">
                Laïcité, apolitisme, transparence, solidarité de proximité et respect de la dignité humaine au service d&apos;un impact durable.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/faire-un-don" className="btn btn-gold">
              Faire un don
            </Link>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light animate-[pulse_3s_ease-in-out_infinite]"
            >
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Marque */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 rounded-full">
              <span className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-gold/50">
                <Image src="/images/logo/logo-cap-conscient.jpeg" alt="" fill sizes="48px" className="object-cover" />
              </span>
              <span className="leading-tight">
                <span className="block font-serif text-lg font-semibold text-cream">CAP CONSCIENT</span>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-gold-light">Association pour l&apos;éveil</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Communauté des Acteurs du Potentiel Conscient : association humanitaire laïque, apolitique et à but
              non lucratif, basée à Lomé, Togo.
            </p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2" aria-label="Réseaux sociaux">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-cream/15 transition-colors hover:bg-gold hover:text-forest"
                    >
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        {socialIcons[key]}
                      </svg>
                      <span className="sr-only">{socialLabels[key] ?? key} (nouvel onglet)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-labelledby="footer-nav" className="lg:col-span-2">
            <h2 id="footer-nav" className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Navigation</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.menuLinks.slice(0, 7).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-cream hover:underline underline-offset-4 decoration-gold/60">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-actions" className="lg:col-span-3">
            <h2 id="footer-actions" className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Domaines d&apos;action</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {pillars.map((p) => (
                <li key={p.id}>
                  <Link href={`/actions#${p.id}`} className="transition-colors hover:text-cream hover:underline underline-offset-4 decoration-gold/60">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Nous trouver</h2>
            <address className="mt-5 space-y-4 text-sm not-italic">
              <p className="flex gap-3">
                <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
                <span className="leading-relaxed">{siteConfig.address}</span>
              </p>
              <a href={`tel:${tel}`} className="flex items-center gap-3 transition-colors hover:text-cream">
                <Phone size={18} aria-hidden="true" className="shrink-0 text-gold" />
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 transition-colors hover:text-cream">
                <Mail size={18} aria-hidden="true" className="shrink-0 text-gold" />
                {siteConfig.email}
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs sm:flex-row">
          <p>© {year} CAP CONSCIENT · Association humanitaire pour l&apos;éveil</p>
          <div className="flex items-center gap-5">
            <Link href="/publish" className="transition-colors hover:text-cream">Espace équipe</Link>
            <Link href="/contact" className="inline-flex items-center gap-1 transition-colors hover:text-cream">
              Nous écrire <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      </footer>
    </div>
  );
}
