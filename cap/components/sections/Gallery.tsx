"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X, ArrowRight } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const featured = galleryImages.slice(0, 6);
// Mosaïque : tailles alternées sur desktop
const spans = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "md:row-span-2",
  "md:row-span-2",
  "col-span-2",
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastIndex = useRef(0);

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + featured.length) % featured.length)),
    []
  );

  useEffect(() => {
    if (index === null) return;
    lastIndex.current = index;
  }, [index]);

  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const triggers = triggerRefs.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      triggers[lastIndex.current]?.focus();
    };
  }, [open, close, go]);

  const current = index !== null ? featured[index] : null;

  return (
    <section aria-labelledby="gallery-title" className="py-20 md:py-32">
      <div className="container-site">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-title"
            align="left"
            eyebrow="Galerie"
            title={<>Instants de vie <span className="italic text-terre-light">partagés.</span></>}
          />
          <Link href="/galerie" className="link-arrow shrink-0 text-forest">
            Voir toute la galerie <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[13rem] md:grid-cols-4 md:gap-4">
          {featured.map((img, i) => (
            <motion.li
              key={img.id}
              initial={{ opacity: 0, clipPath: "inset(12% 12% 12% 12% round 1.5rem)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 1.5rem)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={cn(spans[i], i === 0 && "col-span-2 row-span-2")}
            >
              <button
                ref={(el) => { triggerRefs.current[i] = el; }}
                type="button"
                onClick={() => setIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-3xl bg-forest"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-forest opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand size={16} />
                </span>
                <span className="sr-only">Agrandir la photo : {img.alt}</span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Visionneuse */}
      <AnimatePresence>
        {current && index !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${index + 1} sur ${featured.length}`}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-noir/95 p-4 backdrop-blur-sm"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
            >
              <X size={24} aria-hidden="true" />
              <span className="sr-only">Fermer</span>
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative aspect-[4/3] w-full max-w-5xl overflow-hidden rounded-2xl"
              >
                <Image src={current.src} alt={current.alt} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-contain" />
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
              >
                <ChevronLeft size={22} aria-hidden="true" />
                <span className="sr-only">Photo précédente</span>
              </button>
              <p className="min-w-0 max-w-md text-center text-sm text-cream-muted" aria-live="polite">
                {current.alt} · {index + 1}/{featured.length}
              </p>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
              >
                <ChevronRight size={22} aria-hidden="true" />
                <span className="sr-only">Photo suivante</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
