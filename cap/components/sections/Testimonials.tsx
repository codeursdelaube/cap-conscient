"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { MOTION_CONFIG } from "@/lib/motion";
import { AnimatedText } from "@/components/ui/AnimatedText";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();

  const total = testimonials.length;
  const current = testimonials[index];

  function goTo(nextIndex: number, dir: number) {
    setDirection(dir);
    setIndex((nextIndex + total) % total);
  }

  return (
    <section
      aria-labelledby="testimonials-title"
      className="bg-[#F8F5EE] py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-3">
            Témoignages
          </p>
          <h2
            id="testimonials-title"
            className="font-serif text-4xl font-bold tracking-tight md:text-5xl text-[#06241A] leading-tight"
          >
            <AnimatedText text="Ce qu'ils disent de nous" />
          </h2>
        </div>

        <div className="relative bg-white rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-2xl rounded-bl-2xl p-8 md:p-12 border border-[#06241A]/10 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-1" aria-label="Note 5 sur 5">
              {Array.from({ length: 5 }).map((_, s) => (
                <svg
                  key={s}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#D4AF37"
                  aria-hidden="true"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <span className="font-sans text-xs font-semibold tracking-widest text-[#7A5A3E] tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, x: direction * MOTION_CONFIG.distance.sm }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? undefined
                  : { opacity: 0, x: -direction * MOTION_CONFIG.distance.sm }
              }
              transition={{
                duration: MOTION_CONFIG.duration.fast,
                ease: MOTION_CONFIG.ease,
              }}
            >
              <blockquote className="text-[#4A3223] font-serif text-xl md:text-2xl font-medium leading-relaxed mb-8">
                «&thinsp;{current.quote}&thinsp;»
              </blockquote>

              <div className="h-px bg-[#D4AF37]/30 mb-6" />

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#06241A]/10 border-2 border-[#D4AF37]/50 flex items-center justify-center text-[#06241A] shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[#06241A] font-sans font-semibold text-sm">
                    {current.author}
                  </p>
                  <p className="text-[#7A5A3E] font-sans text-xs">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-between pt-4 border-t border-[#06241A]/10">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choisir un témoignage">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Témoignage ${i + 1} sur ${total}`}
                  onClick={() => goTo(i, i >= index ? 1 : -1)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === index
                      ? "w-7 bg-[#06241A]"
                      : "w-2.5 bg-[#06241A]/20 hover:bg-[#D4AF37]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(index - 1, -1)}
                aria-label="Témoignage précédent"
                className="w-10 h-10 rounded-full border border-[#06241A]/15 flex items-center justify-center text-[#06241A] hover:border-[#D4AF37] hover:bg-[#F5EEDC] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1, 1)}
                aria-label="Témoignage suivant"
                className="w-10 h-10 rounded-full border border-[#06241A]/15 flex items-center justify-center text-[#06241A] hover:border-[#D4AF37] hover:bg-[#F5EEDC] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
