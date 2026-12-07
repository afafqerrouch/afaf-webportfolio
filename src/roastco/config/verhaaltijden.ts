/**
 * Het draaiboek van het scrollverhaal.
 * Alle tijden zijn "referentie-seconden": de tijd in de originele reel-video.
 */

export const BEGINTIJD = 3.5;
export const EINDTIJD = 11.8;

export type Richting = 'in' | 'uit';

export interface Paneelbeweging {
  /** data-id van het paneel in de HTML. */
  paneel: number;
  richting: Richting;
  start: number;
  duur: number;
}

/** Wanneer schuift welk paneel binnen of buiten (tijden uit de analyse van de reel). */
export const PANEELBEWEGINGEN: readonly Paneelbeweging[] = [
  { paneel: 0, richting: 'uit', start: BEGINTIJD, duur: 0.8 }, // hero schuift omhoog weg
  { paneel: 1, richting: 'in', start: 4.6, duur: 1.6 }, //       sectie 01 komt van onder binnen
  { paneel: 1, richting: 'uit', start: 6.9, duur: 0.6 },
  { paneel: 2, richting: 'in', start: 8.2, duur: 0.8 }, //       sectie 02
  { paneel: 2, richting: 'uit', start: 9.35, duur: 0.45 },
  { paneel: 3, richting: 'in', start: 9.9, duur: 0.8 }, //       sectie 03 blijft staan
];

/** Een scène begint wanneer haar paneel binnenschuift. */
export const SCENESTARTS = PANEELBEWEGINGEN.filter((beweging) => beweging.richting === 'in').map((beweging) => beweging.start);

/** De labels (Grind, Brew, …) verschijnen samen met de laatste scène. */
export const LABELS_TIJD = SCENESTARTS[SCENESTARTS.length - 1];

/** De boon zweeft zolang je (bijna) helemaal bovenaan staat. */
export const ZWEEFMARGE = 0.02;

/** Hoe lang de boon erover doet om bij de eerste scroll terug naar het midden te glijden. */
export const HERO_TERUGGLIJDEN_DUUR = 0.9;
