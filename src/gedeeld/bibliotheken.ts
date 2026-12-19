/** Controleert of de bibliotheken (GSAP, Lenis) op window staan: zie gsapglobaal.ts en lenisglobaal.ts. */

export function isGsapGeladen(): boolean {
  return 'gsap' in window && 'ScrollTrigger' in window;
}

export function isLenisGeladen(): boolean {
  return 'Lenis' in window;
}
