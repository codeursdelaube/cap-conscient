"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  ChevronDown,
  Info,
  BarChart3,
  Layers,
  HandHeart,
  CalendarDays,
  Users,
  Newspaper,
  Sparkles,
  Building2,
  MessageSquareQuote,
  Quote,
  ImageIcon,
  UserPlus,
  Heart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/data/site";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  info: Info,
  barChart: BarChart3,
  layers: Layers,
  handHeart: HandHeart,
  calendar: CalendarDays,
  users: Users,
  newspaper: Newspaper,
  sparkles: Sparkles,
  building: Building2,
  messageSquareQuote: MessageSquareQuote,
  quote: Quote,
  image: ImageIcon,
  userPlus: UserPlus,
  heart: Heart,
};

function isActivePath(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("accueil");

  const lastYRef = useRef(0);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const activeGroup = siteConfig.navGroups.find(
    (g) => g.id === openGroup && g.items.length > 0
  );

  // Apparence au scroll + masquage au scroll vers le bas
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - lastYRef.current;
      if (y <= 160 || menuOpen || openGroup) setHidden(false);
      else if (delta > 4) setHidden(true);
      else if (delta < -4) setHidden(false);
      lastYRef.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen, openGroup]);

  // Fermeture du méga-menu au clic extérieur ou touche Échap
  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    const onPointer = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [openGroup]);

  // Menu mobile : bloque le scroll, Échap pour fermer, focus géré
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

  // Nettoyage du timer au démontage
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  function handleEnter(groupId: string, hasItems: boolean) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenGroup(hasItems ? groupId : null);
  }

  function handleLeave() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenGroup(null), 160);
  }

  return (
    <>
      <motion.header
        ref={navRef}
        initial={false}
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onFocus={() => setHidden(false)}
        onMouseLeave={handleLeave}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          activeGroup
            ? "bg-white shadow-[0_24px_50px_-20px_rgba(6,36,26,0.22)]"
            : "px-2.5 sm:px-3 md:px-4 pt-3"
        )}
      >
        <nav
          aria-label="Navigation principale"
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 transition-all duration-300",
            activeGroup
              ? "h-20 px-6 md:px-8 border-b border-forest/10 bg-white"
              : cn(
                  "rounded-full pl-2.5 pr-2 md:pl-4",
                  scrolled
                    ? "h-16 bg-forest/95 backdrop-blur-xl border border-gold/25 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]"
                    : "h-16 md:h-20 bg-forest/45 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border border-cream/10 md:border-transparent"
                )
          )}
        >
          {/* Logo + nom (visible sur mobile et desktop) */}
          <Link
            href="/"
            onClick={() => setOpenGroup(null)}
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
            <span className="leading-tight min-w-0">
              <span
                className={cn(
                  "block font-serif text-xs sm:text-sm md:text-base font-bold tracking-wide whitespace-nowrap transition-colors",
                  activeGroup ? "text-forest" : "text-cream"
                )}
              >
                CAP CONSCIENT
              </span>
              <span
                className={cn(
                  "block text-[8px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] whitespace-nowrap transition-colors",
                  activeGroup ? "text-gold-ink" : "text-gold-light"
                )}
              >
                Association pour l&apos;éveil
              </span>
            </span>
          </Link>

          {/* Liens desktop avec méga-menu */}
          <ul
            className={cn(
              "hidden lg:flex items-center gap-1 rounded-full p-1 transition-colors",
              activeGroup
                ? "bg-transparent ring-0"
                : "bg-cream/[0.06] ring-1 ring-cream/10"
            )}
          >
            {siteConfig.navGroups.map((group) => {
              const hasItems = group.items.length > 0;
              const isOpen = openGroup === group.id;
              const active =
                isActivePath(pathname, group.href) ||
                group.items.some((item) => isActivePath(pathname, item.href));

              if (!hasItems) {
                return (
                  <li key={group.id} onMouseEnter={() => handleEnter(group.id, false)}>
                    <Link
                      href={group.href}
                      onClick={() => setOpenGroup(null)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                        activeGroup
                          ? active
                            ? "text-gold-ink"
                            : "text-forest hover:text-gold-ink"
                          : active
                          ? "bg-gold text-forest"
                          : "text-cream/90 hover:bg-cream/10 hover:text-cream"
                      )}
                    >
                      {group.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={group.id}
                  onMouseEnter={() => handleEnter(group.id, true)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenGroup(isOpen ? null : group.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
                      activeGroup
                        ? isOpen
                          ? "text-gold-ink bg-forest/[0.05]"
                          : active
                          ? "text-gold-ink"
                          : "text-forest hover:text-gold-ink"
                        : isOpen
                        ? "bg-gold text-forest"
                        : active
                        ? "bg-cream/15 text-gold-light"
                        : "text-cream/90 hover:bg-cream/10 hover:text-cream"
                    )}
                  >
                    {group.label}
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={cn(
                        "transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA + burger mobile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/faire-un-don"
              onClick={() => setOpenGroup(null)}
              className="btn btn-gold !min-h-9 sm:!min-h-11 !py-1.5 sm:!py-2.5 !px-3 sm:!px-5 text-[11px] sm:text-sm whitespace-nowrap"
            >
              Faire un don
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              className="lg:hidden grid h-9 w-9 sm:h-11 sm:w-11 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 transition-colors hover:bg-cream/20 cursor-pointer"
            >
              <Menu size={20} aria-hidden="true" />
              <span className="sr-only">Ouvrir le menu</span>
            </button>
          </div>
        </nav>

        {/* Méga-menu desktop pleine largeur sur fond blanc unifié (sans carte ni bande verte) */}
        <AnimatePresence>
          {activeGroup && (
            <motion.div
              key="mega-menu-shell"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handleEnter(activeGroup.id, true)}
              className="hidden lg:block w-full bg-white border-b border-forest/10"
            >
              <div className="mx-auto max-w-6xl px-8 py-9">
                <ul
                  key={activeGroup.id}
                  className="grid grid-cols-2 gap-x-16 gap-y-5 max-w-4xl"
                >
                  {activeGroup.items.map((item) => {
                    const Icon = iconMap[item.icon] ?? Info;
                    const active = isActivePath(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenGroup(null)}
                          className="group flex items-start gap-4 py-1.5 transition-opacity"
                        >
                          <span
                            className={cn(
                              "mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg transition-colors",
                              active
                                ? "text-gold-ink"
                                : "text-forest/80 group-hover:text-forest"
                            )}
                          >
                            <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-sans text-base font-bold text-forest transition-colors group-hover:text-gold-ink">
                              {item.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className="mt-2 block h-[3px] w-9 bg-forest transition-all duration-300 group-hover:w-14 group-hover:bg-gold"
                            />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Menu burger mobile organisé par rubriques */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="grain fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-forest px-5 pb-8 pt-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
            />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-gold/60">
                  <Image
                    src="/images/logo/logo-cap-conscient.jpeg"
                    alt=""
                    fill
                    sizes="36px"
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
                className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 hover:bg-cream/20 cursor-pointer"
              >
                <X size={20} aria-hidden="true" />
                <span className="sr-only">Fermer le menu</span>
              </button>
            </div>

            <ul className="relative mt-8 divide-y divide-cream/10">
              {siteConfig.navGroups.map((group, i) => {
                const hasItems = group.items.length > 0;
                const expanded = mobileExpanded === group.id;

                if (!hasItems) {
                  return (
                    <li key={group.id}>
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={group.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between py-4 font-serif text-2xl text-cream hover:text-gold-light"
                      >
                        {group.label}
                        <ArrowUpRight size={20} aria-hidden="true" className="opacity-60" />
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={group.id} className="py-1">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : group.id)}
                      className="flex w-full items-center justify-between py-3.5 text-left font-serif text-2xl text-cream hover:text-gold-light cursor-pointer"
                    >
                      {group.label}
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        className={cn(
                          "text-gold transition-transform duration-300",
                          expanded && "rotate-180"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden pb-3"
                        >
                          {group.items.map((item, j) => {
                            const Icon = iconMap[item.icon] ?? Info;
                            return (
                              <li key={item.href}>
                                <Link
                                  ref={i === 0 && j === 0 ? firstLinkRef : undefined}
                                  href={item.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-cream/90 transition-colors hover:bg-cream/10 hover:text-gold-light"
                                >
                                  <Icon size={16} aria-hidden="true" className="text-gold shrink-0" />
                                  {item.label}
                                </Link>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <div className="relative mt-auto pt-8">
              <Link
                href="/faire-un-don"
                onClick={() => setMenuOpen(false)}
                className="btn btn-gold w-full"
              >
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
