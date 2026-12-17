"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useSplash } from "./SplashProvider";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const { splashDone } = useSplash();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    lenisRef.current = lenis;

    let frameId = 0;
    const update = (time: number) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(update);
    };
    frameId = window.requestAnimationFrame(update);

    return () => {
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (splashDone) lenis.start();
    else lenis.stop();
  }, [splashDone]);

  return <>{children}</>;
}
