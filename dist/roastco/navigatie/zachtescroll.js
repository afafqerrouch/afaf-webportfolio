/** Lenis: zachte scroll, gekoppeld aan de klok van GSAP. */
const MS_PER_SECONDE = 1000;
/** 0 = GSAP haalt na een trage frame niets in: geen sprongen. */
const GEEN_INHAALSPRONG = 0;
export function startZachteScroll() {
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((seconden) => lenis.raf(seconden * MS_PER_SECONDE));
    gsap.ticker.lagSmoothing(GEEN_INHAALSPRONG);
    return lenis;
}
