"use client";

import { useEffect, useRef } from "react";
import { Baby, GraduationCap, TreePine, HandHeart } from "lucide-react";
import { stats } from "@/data/stats";
import { AnimatedText } from "@/components/ui/AnimatedText";

const icons = [Baby, GraduationCap, TreePine, HandHeart];
const fmt = (n: number) => n.toLocaleString("fr-FR");

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frameId = 0;
    let started = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const showFinalValues = () => {
      numbersRef.current.forEach((el, i) => {
        if (el) el.textContent = fmt(stats[i].value);
      });
    };

    const animateValues = () => {
      const startTime = performance.now();
      const duration = 1500;

      const frame = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        numbersRef.current.forEach((el, i) => {
          if (el) el.textContent = fmt(Math.round(stats[i].value * eased));
        });
        if (progress < 1) frameId = window.requestAnimationFrame(frame);
      };

      frameId = window.requestAnimationFrame(frame);
    };

    if (reducedMotion || !("IntersectionObserver" in window)) {
      showFinalValues();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          observer.disconnect();
          animateValues();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section id="impact" ref={sectionRef} aria-labelledby="stats-title" className="px-2 md:px-3 scroll-mt-24">
      <div className="grain relative isolate overflow-hidden rounded-[2rem] bg-forest py-16 md:rounded-[3rem] md:py-24">
        <div aria-hidden="true" className="absolute -top-32 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-3 md:mb-16 md:flex-row md:items-end md:justify-between border-b border-cream/10 pb-8">
            <div>
              <p className="eyebrow eyebrow-dark mb-3">Impact mesurable</p>
              <h2 id="stats-title" className="font-serif text-3xl font-bold tracking-tight text-cream md:text-5xl">
                <AnimatedText text="La réussite se mesure à l'impact." />
              </h2>
            </div>
            <p className="max-w-sm text-sm text-cream-muted leading-relaxed">
              Chaque chiffre reflète une présence concrète sur le terrain, auprès des communautés du Togo.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={stat.label} className="flex flex-col items-start text-left lg:border-l lg:border-cream/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
                  <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-cream/5 ring-1 ring-gold/35 text-gold">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <p className="font-condensed text-6xl font-bold leading-none tracking-tight text-cream md:text-7xl">
                    <span aria-hidden="true">
                      <span ref={(el) => { numbersRef.current[i] = el; }} className="tabular-nums">0</span>
                      <span className="text-gold">{stat.suffix}</span>
                    </span>
                    <span className="sr-only">
                      {fmt(stat.value)}
                      {stat.suffix === "+" ? " et plus" : stat.suffix}
                    </span>
                  </p>
                  <p className="mt-3 text-sm font-medium text-cream-muted leading-snug">{stat.label}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
