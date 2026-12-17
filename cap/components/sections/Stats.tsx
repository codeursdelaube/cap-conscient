"use client";

import { useEffect, useRef } from "react";
import { Baby, GraduationCap, TreePine, HandHeart } from "lucide-react";
import { stats } from "@/data/stats";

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
    <section ref={sectionRef} aria-labelledby="stats-title" className="px-2 md:px-3">
      <div className="grain relative isolate overflow-hidden rounded-[1.75rem] bg-forest py-16 md:rounded-[2.5rem] md:py-20">
        <div aria-hidden="true" className="absolute -top-32 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
        <div className="container-site">
          <h2 id="stats-title" className="sr-only">
            Notre impact en chiffres
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={stat.label} className="flex flex-col items-center text-center lg:border-l lg:border-cream/10 lg:first:border-l-0">
                  <span className="mb-4 grid h-14 w-14 place-items-center rounded-full ring-1 ring-gold/40 text-gold">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <p className="font-serif text-4xl leading-none text-cream md:text-6xl">
                    <span aria-hidden="true">
                      <span ref={(el) => { numbersRef.current[i] = el; }} className="tabular-nums">0</span>
                      <span className="text-gold">{stat.suffix}</span>
                    </span>
                    <span className="sr-only">
                      {fmt(stat.value)}
                      {stat.suffix === "+" ? " et plus" : stat.suffix}
                    </span>
                  </p>
                  <p className="mt-3 text-sm text-cream-muted">{stat.label}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
