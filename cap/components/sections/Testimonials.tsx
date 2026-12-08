"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  if (testimonials.length === 0) return null;

  const t = testimonials[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  const initials = (name: string) =>
    name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  return (
    <section aria-labelledby="testimonials-title" className="py-20 md:py-32">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Témoignages</p>
            <h2 id="testimonials-title" className="font-serif text-[2.25rem] leading-[1.1] text-forest md:text-5xl">
              Ils racontent <span className="italic text-terre-light">le changement.</span>
            </h2>
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-forest/25 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
              >
                <ChevronLeft size={20} aria-hidden="true" />
                <span className="sr-only">Témoignage précédent</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-12 w-12 place-items-center rounded-full bg-forest text-cream transition-colors hover:bg-forest-soft"
              >
                <ChevronRight size={20} aria-hidden="true" />
                <span className="sr-only">Témoignage suivant</span>
              </button>
              <p className="ml-2 text-sm tabular-nums text-terre-light" aria-hidden="true">
                {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              className="relative overflow-hidden rounded-[2rem] bg-forest p-8 md:p-12"
              aria-live="polite"
              aria-atomic="true"
            >
              <Quote aria-hidden="true" size={120} className="absolute -right-4 -top-4 text-gold/10" strokeWidth={1} />
              <AnimatePresence mode="wait">
                <motion.figure
                  key={t.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <blockquote className="font-serif text-2xl leading-snug text-cream md:text-[2rem]">
                    « {t.quote} »
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="grid h-12 w-12 place-items-center rounded-full bg-gold font-semibold text-forest"
                    >
                      {initials(t.author)}
                    </span>
                    <span>
                      <span className="block font-semibold text-cream">{t.author}</span>
                      <span className="block text-sm text-cream-muted">{t.role}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Pastilles */}
            <div className="mt-5 flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={i === index ? "true" : undefined}
                  className="grid h-6 place-items-center"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-300",
                      i === index ? "w-10 bg-forest" : "w-5 bg-forest/20 hover:bg-forest/40"
                    )}
                  />
                  <span className="sr-only">Afficher le témoignage de {item.author}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
