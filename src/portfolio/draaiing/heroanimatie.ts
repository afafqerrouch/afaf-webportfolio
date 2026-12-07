/** De bovenkant van de pagina (hero): draait binnen bij het laden en kantelt mee met de scroll. */
import { HERO_PLAAT, HERO_SCROLL, HERO_TEKST, PERSPECTIEF } from './draaibewegingen.js';

export function animeerHero(intensiteit: number): void {
  const plaat = document.querySelector<HTMLElement>('[data-hero-turn]');
  const tekst = document.querySelector<HTMLElement>('[data-hero-copy]');
  if (!plaat || !tekst) return;
  speelHeroIntro(plaat, tekst, intensiteit);
  kantelHeroBijScroll(plaat, intensiteit);
}

function speelHeroIntro(plaat: HTMLElement, tekst: HTMLElement, intensiteit: number): void {
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo(plaat, {
      rotationY: HERO_PLAAT.draaiY * intensiteit,
      rotationZ: HERO_PLAAT.draaiZ * intensiteit,
      xPercent: HERO_PLAAT.schuifX,
      opacity: HERO_PLAAT.doorzichtigheid,
      transformOrigin: HERO_PLAAT.draaipunt,
      transformPerspective: PERSPECTIEF,
    }, { rotationY: 0, rotationZ: 0, xPercent: 0, opacity: 1, duration: HERO_PLAAT.duur })
    .fromTo(tekst, {
      rotationZ: HERO_TEKST.draaiZ * intensiteit,
      y: HERO_TEKST.schuifY,
      opacity: HERO_TEKST.doorzichtigheid,
      transformOrigin: HERO_TEKST.draaipunt,
    }, { rotationZ: 0, y: 0, opacity: 1, duration: HERO_TEKST.duur }, HERO_TEKST.vertraging);
}

function kantelHeroBijScroll(plaat: HTMLElement, intensiteit: number): void {
  gsap.to(plaat.parentElement, {
    yPercent: HERO_SCROLL.schuifY,
    rotationZ: HERO_SCROLL.draaiZ * intensiteit,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero_tail',
      start: HERO_SCROLL.scrollStart,
      end: HERO_SCROLL.scrollEinde,
      scrub: HERO_SCROLL.naijlen,
    },
  });
}
