"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastYRef = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Apparence au scroll + masquage au scroll vers le bas
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - lastYRef.current;
      if (y <= 160 || menuOpen) setHidden(false);
      else if (delta > 4) setHidden(true);
      else if (delta < -4) setHidden(false);
      lastYRef.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  // Menu burger (desktop + mobile) : bloque le scroll, Échap pour fermer, focus géré
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const button = menuButtonRef.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onFocus={() => setHidden(false)}
        className="fixed inset-x-0 top-0 z-50 px-2.5 sm:px-3 md:px-4 pt-3"
      >
        <nav
          aria-label="Navigation principale"
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 rounded-full pl-2.5 pr-2 md:pl-4 transition-all duration-500",
            scrolled
              ? "h-16 bg-forest/90 backdrop-blur-xl border border-gold/20 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]"
              : "h-16 md:h-20 bg-forest/45 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border border-cream/10 md:border-transparent"
          )}
        >
          {/* Logo + nom (visible sur mobile et desktop) */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 shrink-0 rounded-full min-w-0"
            aria-label="CAP CONSCIENT — Accueil"
          >
            <span className="relative h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
              <Image
                src="/images/logo/logo-cap-conscient.jpeg"
                alt=""
                fill
                sizes="44px"
                className="object-cover"
              />
            </span>
            <span className="leading-tight truncate">
              <span className="block font-serif text-xs sm:text-sm md:text-base font-bold tracking-wide text-cream whitespace-nowrap">
                CAP CONSCIENT
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-gold-light">
                Association pour l&apos;éveil
              </span>
            </span>
          </Link>

          {/* Liens desktop aérés */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full bg-cream/[0.06] p-1 ring-1 ring-cream/10">
            {siteConfig.navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-gold text-forest"
                        : "text-cream/90 hover:bg-cream/10 hover:text-cream"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA + bouton burger (desktop ET mobile) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/agir#don"
              className="btn btn-gold !min-h-9 sm:!min-h-11 !py-1.5 sm:!py-2.5 !px-3 sm:!px-5 text-[11px] sm:text-sm whitespace-nowrap"
            >
              Faire un don
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="menu-global"
              className="grid h-9 w-9 sm:h-11 sm:w-11 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 transition-colors hover:bg-cream/20 cursor-pointer"
            >
              <Menu size={20} aria-hidden="true" />
              <span className="sr-only">Ouvrir le menu</span>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Menu global (desktop + mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-global"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="grain fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-forest px-6 pb-8 pt-5 md:px-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
            />

            <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-gold/60">
                  <Image
                    src="/images/logo/logo-cap-conscient.jpeg"
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <span className="font-serif text-lg font-bold tracking-wide text-gold">
                  CAP CONSCIENT
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 hover:bg-cream/20 cursor-pointer"
              >
                <X size={22} aria-hidden="true" />
                <span className="sr-only">Fermer le menu</span>
              </button>
            </div>

            <div className="relative mx-auto mt-10 w-full max-w-6xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">
                Toutes les rubriques
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
                {siteConfig.menuLinks.map((link, i) => {
                  const active = isActivePath(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.1 + i * 0.035,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex items-center justify-between border-b border-cream/10 py-3.5 md:py-4 font-serif text-2xl md:text-3xl transition-colors",
                          active ? "text-gold" : "text-cream hover:text-gold-light"
                        )}
                      >
                        {link.label}
                        <ArrowUpRight
                          size={22}
                          aria-hidden="true"
                          className="opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            <div className="relative mx-auto mt-auto flex w-full max-w-6xl flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-10">
              <Link
                href="/agir#don"
                onClick={() => setMenuOpen(false)}
                className="btn btn-gold w-full sm:w-auto"
              >
                Faire un don
              </Link>
              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                className="flex items-center justify-center gap-2 text-sm text-cream-muted hover:text-cream"
              >
                <Phone size={16} aria-hidden="true" /> {siteConfig.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
