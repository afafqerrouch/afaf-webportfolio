/** Controleert of de bibliotheken van het CDN (GSAP, Lenis) geladen zijn. */
export function isGsapGeladen() {
    return 'gsap' in window && 'ScrollTrigger' in window;
}
export function isLenisGeladen() {
    return 'Lenis' in window;
}
