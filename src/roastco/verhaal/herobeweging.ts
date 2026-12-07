/**
 * In de hero zweeft de boon boven het einde van "BEAN", zodat "STORY" helemaal zichtbaar is.
 * Bij de eerste scroll glijdt ze terug naar het midden. Alleen op liggende schermen.
 */
import { BEGINTIJD, HERO_TERUGGLIJDEN_DUUR } from '../config/verhaaltijden.js';
import { zoekPaneel, type VerhaalOnderdelen } from './verhaalonderdelen.js';

const HERO_PANEEL = 0;
/** De boon komt net vóór het einde van "BEAN": 13 % van de titelbreedte terug. */
const TITEL_INSPRING = 0.13;

export const staandScherm = matchMedia('(orientation: portrait)');

/** Hoeveel pixels de boon naar rechts staat. Alleen werkHeroVerschuivingBij past dit aan. */
let verschuiving = 0;

/** Meet opnieuw en zet ook de CSS-variabele --hero-shift (de beschrijving volgt de boon). */
export function werkHeroVerschuivingBij(onderdelen: VerhaalOnderdelen): void {
  verschuiving = meetHeroVerschuiving(onderdelen);
  onderdelen.verhaal.style.setProperty('--hero-shift', `${verschuiving}px`);
}

export function voegHeroTerugglijdenToe(tijdlijn: gsap.core.Timeline, onderdelen: VerhaalOnderdelen): void {
  tijdlijn.fromTo(
    onderdelen.beeldvlak,
    { x: () => verschuiving },
    { x: 0, duration: HERO_TERUGGLIJDEN_DUUR, ease: 'power2.inOut', immediateRender: true },
    BEGINTIJD,
  );
}

function meetHeroVerschuiving(onderdelen: VerhaalOnderdelen): number {
  const titelregel = zoekPaneel(onderdelen, HERO_PANEEL)?.querySelector('.line > span');
  if (staandScherm.matches || !titelregel) return 0;
  const tekstbereik = document.createRange();
  tekstbereik.selectNodeContents(titelregel);
  const titel = tekstbereik.getBoundingClientRect(); // breedte van de tekst "EVERY BEAN"
  const podium = onderdelen.podium.getBoundingClientRect();
  const midden = podium.left + podium.width / 2; // de boon staat in het midden van het frame
  const doel = titel.right - titel.width * TITEL_INSPRING;
  return Math.max(0, Math.round(doel - midden));
}
