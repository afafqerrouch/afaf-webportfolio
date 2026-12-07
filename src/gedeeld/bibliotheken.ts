/** Controleert of de bibliotheken van het CDN (GSAP, Lenis) geladen zijn. */

export function isGsapGeladen(): boolean {
  return 'gsap' in window && 'ScrollTrigger' in window;
}

export function isLenisGeladen(): boolean {
  return 'Lenis' in window;
}
