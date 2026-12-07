/** Welk frame hoort bij een tijd in het verhaal? */
import { FRAMEREEKSEN, type Framereeks } from '../config/framereeksen.js';
import { begrens } from '../../gedeeld/getallen.js';

export interface Framekeuze {
  reeks: Framereeks;
  nummer: number;
}

export function zoekFrameBijTijd(tijd: number): Framekeuze {
  const reeks = FRAMEREEKSEN.findLast((kandidaat) => tijd >= kandidaat.van) ?? FRAMEREEKSEN[0];
  const voortgang = begrens((tijd - reeks.van) / (reeks.tot - reeks.van), 0, 1);
  return { reeks, nummer: Math.round(voortgang * (reeks.aantal - 1)) };
}
