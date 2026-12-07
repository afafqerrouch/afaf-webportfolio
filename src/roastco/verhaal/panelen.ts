/** De tekstpanelen schuiven als pagina's van onder binnen en boven buiten. */
import { PANEELBEWEGINGEN } from '../config/verhaaltijden.js';
import { zoekPaneel, type VerhaalOnderdelen } from './verhaalonderdelen.js';

/** Getallen achter "aandeel" zijn een deel van de duur van de beweging. */
/** yPercent 100 = de regel zit nog helemaal onder haar masker. */
const PANEEL_IN = { startY: '70vh', regelsStartYPercent: 100, regelsStartAandeel: 0.15, regelsDuurAandeel: 0.7, restStartAandeel: 0.35, restDuurAandeel: 0.5, spreidingAandeel: 0.08 };
const PANEEL_UIT = { eindY: '-75vh', vervaagStartAandeel: 0.75, vervaagDuurAandeel: 0.25 };

export function voegPaneelbewegingenToe(tijdlijn: gsap.core.Timeline, onderdelen: VerhaalOnderdelen): void {
  for (const beweging of PANEELBEWEGINGEN) {
    const paneel = zoekPaneel(onderdelen, beweging.paneel);
    if (!paneel) continue;
    const schuif = beweging.richting === 'in' ? schuifPaneelIn : schuifPaneelUit;
    schuif(tijdlijn, paneel, beweging.start, beweging.duur);
  }
}

/** Het paneel schuift binnen; de titelregels komen uit hun masker, daarna de rest. */
function schuifPaneelIn(tijdlijn: gsap.core.Timeline, paneel: HTMLElement, start: number, duur: number): void {
  const regels = paneel.querySelectorAll('.line > span');
  const rest = paneel.querySelectorAll('.story-num, .story-body, .story-actions');
  const spreiding = duur * PANEEL_IN.spreidingAandeel;
  tijdlijn.fromTo(paneel, { autoAlpha: 1, y: PANEEL_IN.startY }, { y: 0, duration: duur, ease: 'power2.out' }, start);
  tijdlijn.fromTo(regels, { yPercent: PANEEL_IN.regelsStartYPercent }, { yPercent: 0, duration: duur * PANEEL_IN.regelsDuurAandeel, stagger: spreiding },
    start + duur * PANEEL_IN.regelsStartAandeel);
  tijdlijn.fromTo(rest, { opacity: 0 }, { opacity: 1, duration: duur * PANEEL_IN.restDuurAandeel, stagger: spreiding },
    start + duur * PANEEL_IN.restStartAandeel);
}

/** Het paneel schuift boven uit beeld en wordt pas op het einde onzichtbaar. */
function schuifPaneelUit(tijdlijn: gsap.core.Timeline, paneel: HTMLElement, start: number, duur: number): void {
  tijdlijn.to(paneel, { y: PANEEL_UIT.eindY, duration: duur, ease: 'power2.in' }, start);
  tijdlijn.to(paneel, { autoAlpha: 0, duration: duur * PANEEL_UIT.vervaagDuurAandeel, ease: 'none' },
    start + duur * PANEEL_UIT.vervaagStartAandeel);
}
