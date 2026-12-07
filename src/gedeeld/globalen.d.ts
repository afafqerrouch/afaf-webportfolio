/**
 * Lenis komt via een <script> van het CDN binnen en staat dan op window.
 * (GSAP en ScrollTrigger brengen hun eigen globale types mee via "types": ["gsap"].)
 */
import type LenisKlasse from 'lenis';

declare global {
  var Lenis: typeof LenisKlasse;
  type Lenis = LenisKlasse;
}

export {};
