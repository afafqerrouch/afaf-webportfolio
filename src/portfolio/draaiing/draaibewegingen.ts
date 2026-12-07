/** Alle vaste waarden van de draai-animaties. Hier pas je de "look" aan, nergens anders. */
import { MINDER_BEWEGING_QUERY } from '../../gedeeld/bewegingsvoorkeur.js';

export type As = 'rotationX' | 'rotationY' | 'rotationZ' | 'xPercent' | 'yPercent';

export interface Draaibeweging {
  /** Beginwaarde per as; de animatie eindigt altijd op 0. */
  assen: Partial<Record<As, number>>;
  /** Het punt waarrond het element draait (CSS transform-origin). */
  draaipunt: string;
}

/** De naam in data-turn="…" in de HTML kiest een beweging uit deze lijst. */
export const DRAAIBEWEGINGEN: Record<string, Draaibeweging> = {
  left: { assen: { rotationY: -53, rotationZ: -9, xPercent: -4, yPercent: 6 }, draaipunt: '10% 62%' },
  right: { assen: { rotationY: 51, rotationZ: 10, xPercent: 4, yPercent: 6 }, draaipunt: '92% 63%' },
  hinge: { assen: { rotationX: 43, rotationZ: -6, yPercent: 8 }, draaipunt: '50% 95%' },
  title: { assen: { rotationX: -31, rotationZ: -3, yPercent: 10 }, draaipunt: '1% 88%' },
  'type-left': { assen: { rotationY: -30, rotationZ: -6, yPercent: 9 }, draaipunt: '0% 95%' },
  'type-right': { assen: { rotationY: 32, rotationZ: 5, yPercent: 8 }, draaipunt: '5% 90%' },
  dream: { assen: { rotationY: 56, rotationZ: -8, xPercent: 3, yPercent: 7 }, draaipunt: '90% 62%' },
};
export const STANDAARD_BEWEGING = DRAAIBEWEGINGEN.left;

/** Schermtypes voor gsap.matchMedia. */
export const SCHERMEN = {
  breed: '(min-width: 761px)',
  smal: '(max-width: 760px)',
  minderBeweging: MINDER_BEWEGING_QUERY,
};

/** Op een smal scherm draait alles maar half zo ver. */
export const INTENSITEIT = { breed: 1, smal: 0.5 };
/** Hoe lang de animatie de scroll "naijlt" (scrub), in seconden. */
export const NAIJLEN = { breed: 0.65, smal: 0.35 };

export const PERSPECTIEF = 1800;

export const VLAK = {
  beginDoorzichtigheid: 0.72,
  scrollStart: 'top 98%',
  scrollEinde: 'top 52%',
};

export const HERO_PLAAT = { draaiY: -60, draaiZ: 12, schuifX: 6, doorzichtigheid: 0.62, draaipunt: '82% 65%', duur: 1.4 };
export const HERO_TEKST = { draaiZ: -3, schuifY: 17, doorzichtigheid: 0.68, draaipunt: '0% 90%', duur: 0.9, vertraging: 0.15 };
export const HERO_SCROLL = { schuifY: -5, draaiZ: -5, scrollStart: 'top 92%', scrollEinde: 'top 35%', naijlen: 0.6 };
