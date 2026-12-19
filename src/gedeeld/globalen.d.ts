/**
 * Lenis komt uit npm en wordt door lenisglobaal.ts op window gezet.
 * (GSAP en ScrollTrigger brengen hun eigen globale types mee via "types": ["gsap"].)
 */
import type LenisKlasse from 'lenis';

declare global {
  var Lenis: typeof LenisKlasse;
  type Lenis = LenisKlasse;
}

export {};
