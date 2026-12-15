/**
 * Configuration centralisée des animations (durées, délais, distances, easing).
 * Modifiez ces valeurs pour ajuster le rythme global des animations du site.
 */
export const MOTION_CONFIG = {
  ease: [0.22, 1, 0.36, 1] as const,
  duration: {
    fast: 0.5,
    base: 0.7,
    slow: 0.9,
  },
  stagger: {
    tight: 0.08,
    normal: 0.12,
  },
  distance: {
    sm: 16,
    md: 28,
    lg: 40,
  },
  viewport: {
    once: true,
    amount: 0.2,
  },
} as const;
