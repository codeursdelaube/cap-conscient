"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { pillars } from "@/data/pillars";

const socialIcons: Record<string, React.ReactNode> = {
  facebook: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  twitter: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
};
const socialLabels: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  twitter: "X (Twitter)",
};

export function Footer() {
  // Année lue côté client seulement (compatible avec le prérendu)
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026
  );

  // N'affiche que les réseaux dont l'URL est renseignée dans data/site.ts
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url && url !== "#");
  const tel = siteConfig.phone.replace(/[^\d+]/g, "");

  return (
    <footer className="grain relative overflow-hidden bg-forest text-cream-muted">
      <div aria-hidden="true" className="absolute -top-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-site relative pt-20 pb-10">
        {/* Bandeau d'appel */}
        <div className="flex flex-col gap-8 border-b border-cream/10 pb-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-serif text-3xl leading-tight text-cream md:text-5xl">
            Éveiller le potentiel, <span className="italic text-gold-light">ensemble.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/agir" className="btn btn-gold">Faire un don</Link>
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light animate-[pulse_3s_ease-in-out_infinite]">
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
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-cream hover:underline underline-offset-4 decoration-gold/60">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-actions" className="lg:col-span-3">
            <h2 id="footer-actions" className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Domaines d&apos;action</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {pillars.map((p) => (
                <li key={p.id}>
                  <Link href={`/actions#${p.id}`} className="transition-colors hover:text-cream hover:underline underline-offset-4 decoration-gold/60">{p.title}</Link>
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
          <Link href="/contact" className="inline-flex items-center gap-1 transition-colors hover:text-cream">
            Nous écrire <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
