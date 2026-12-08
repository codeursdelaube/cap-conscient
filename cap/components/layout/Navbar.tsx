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
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastYRef = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Apparence au scroll + masquage au scroll vers le bas
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - lastYRef.current;
      if (y <= 160 || mobileOpen) setHidden(false);
      else if (delta > 4) setHidden(true);
      else if (delta < -4) setHidden(false);
      lastYRef.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  // Menu mobile : bloque le scroll, Échap pour fermer, focus géré
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const button = menuButtonRef.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onFocus={() => setHidden(false)}
        className="fixed inset-x-0 top-0 z-50 px-3 md:px-4 pt-3"
      >
        <nav
          aria-label="Navigation principale"
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full pl-3 pr-2 md:pl-4 transition-all duration-500",
            scrolled
              ? "h-16 bg-forest/85 backdrop-blur-xl border border-gold/20 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]"
              : "h-20 bg-transparent border border-transparent"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 rounded-full" aria-label="CAP CONSCIENT — Accueil">
            <span className="relative h-10 w-10 md:h-11 md:w-11 overflow-hidden rounded-full ring-1 ring-gold/60">
              <Image
                src="/images/logo/logo-cap-conscient.jpeg"
                alt=""
                fill
                sizes="44px"
                className="object-cover"
              />
            </span>
            <span className="hidden sm:block leading-tight">
              <span className="block font-serif text-base font-semibold tracking-wide text-cream">
                CAP CONSCIENT
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-light">
                Association pour l&apos;éveil
              </span>
            </span>
          </Link>

          {/* Liens desktop */}
          <ul className="hidden lg:flex items-center gap-0.5 rounded-full bg-cream/[0.06] p-1 ring-1 ring-cream/10">
            {siteConfig.navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block whitespace-nowrap rounded-full px-3.5 xl:px-4 py-2 text-sm font-medium transition-colors",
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

          {/* CTA + menu */}
          <div className="flex items-center gap-2 shrink-0">
            <Link href="/agir" className="btn btn-gold hidden sm:inline-flex !min-h-11 !py-2.5 !px-5 text-sm">
              Faire un don
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              className="lg:hidden grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 transition-colors hover:bg-cream/20"
            >
              <Menu size={22} aria-hidden="true" />
              <span className="sr-only">Ouvrir le menu</span>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Menu mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="grain fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-forest px-6 pb-8 pt-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
            />

            <div className="relative flex items-center justify-between">
              <span className="font-serif text-xl tracking-wide text-gold">CAP CONSCIENT</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 hover:bg-cream/20"
              >
                <X size={22} aria-hidden="true" />
                <span className="sr-only">Fermer le menu</span>
              </button>
            </div>

            <ul className="relative mt-10 flex flex-col">
              {siteConfig.navLinks.map((link, i) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between border-b border-cream/10 py-4 font-serif text-3xl transition-colors",
                        active ? "text-gold" : "text-cream hover:text-gold-light"
                      )}
                    >
                      {link.label}
                      <ArrowUpRight size={22} aria-hidden="true" className="opacity-50" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="relative mt-auto pt-10">
              <Link href="/agir" onClick={() => setMobileOpen(false)} className="btn btn-gold w-full">
                Faire un don
              </Link>
              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                className="mt-4 flex items-center justify-center gap-2 text-sm text-cream-muted hover:text-cream"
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
