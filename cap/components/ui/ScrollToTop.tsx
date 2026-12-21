"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, UserPlus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleClick() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
      {/* Bouton Adhérer flottant fixe */}
      <Link
        href="/adhesion"
        className="hidden md:inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream shadow-xl ring-1 ring-gold/40 transition-all hover:bg-forest-mid hover:ring-gold hover:-translate-y-0.5"
      >
        <UserPlus className="h-4 w-4 text-gold" aria-hidden="true" />
        Adhérer
      </Link>

      {/* Flèche flottante retour en haut (mobile + desktop) */}
      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            onClick={handleClick}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Retourner en haut de la page"
            className="grid h-12 w-12 place-items-center rounded-full bg-gold text-forest shadow-xl ring-1 ring-forest/15 transition-colors hover:bg-gold-light cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
