"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSplash } from "@/components/providers/SplashProvider";

export function Splash() {
  const { splashDone, setSplashDone } = useSplash();
  const [showSkip, setShowSkip] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (splashDone) {
      sessionStorage.setItem("cap-splash-seen", "1");
      return;
    }

    if (sessionStorage.getItem("cap-splash-seen") === "1") {
      setSplashDone(true);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(() => setSplashDone(true), 500);
      return () => window.clearTimeout(timer);
    }

    const skipTimer = window.setTimeout(() => setShowSkip(true), 800);
    const exitTimer = window.setTimeout(() => setIsExiting(true), 2200);
    const doneTimer = window.setTimeout(() => setSplashDone(true), 3000);

    return () => {
      window.clearTimeout(skipTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [splashDone, setSplashDone]);

  if (splashDone) return null;

  return (
    <div
      className={`splash-screen fixed inset-0 z-[200] overflow-hidden bg-[#06241A] ${isExiting ? "splash-screen--exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Chargement de CAP CONSCIENT"
    >
      <div className="splash-screen__image absolute inset-0">
        <Image
          src="/splash.png"
          alt="CAP CONSCIENT — Association humanitaire pour l'éveil"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06241A]/80 via-[#06241A]/20 to-[#06241A]/30" />
      </div>

      {showSkip && (
        <button
          type="button"
          onClick={() => setSplashDone(true)}
          className="absolute bottom-6 left-6 z-20 rounded-full border border-[#F5EEDC]/20 px-3 py-1.5 font-sans text-xs uppercase tracking-[0.25em] text-[#F5EEDC]/75 backdrop-blur-sm transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37] md:bottom-10 md:left-10"
        >
          Passer
        </button>
      )}

      <div className="absolute bottom-6 right-6 z-20 flex flex-col items-end md:bottom-10 md:right-12">
        <span
          aria-hidden="true"
          className="font-serif text-5xl font-semibold leading-none tabular-nums text-[#D4AF37] drop-shadow-lg sm:text-6xl md:text-7xl"
        >
          CAP
        </span>
        <div className="mt-3 h-[2px] w-28 overflow-hidden rounded-full bg-[#F5EEDC]/20 sm:w-36">
          <div className="splash-screen__progress h-full w-full origin-left bg-[#D4AF37]" />
        </div>
      </div>
    </div>
  );
}
