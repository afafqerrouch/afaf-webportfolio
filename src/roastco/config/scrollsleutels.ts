/**
 * Hoeveel je moet scrollen (in % schermhoogte, "vh") om op een bepaalde tijd in het verhaal te komen.
 * Een overgang duurt ±110–130 vh, een rustzone ±25 vh.
 */
import { BEGINTIJD, EINDTIJD } from './verhaaltijden.js';

export interface Scrollsleutel {
  vh: number;
  tijd: number;
  /** GSAP-versnelling op weg naar deze sleutel; zonder = gelijkmatig. */
  versnelling?: string;
}

export const SCROLLSLEUTELS: readonly Scrollsleutel[] = [
  { vh: 0, tijd: BEGINTIJD }, //                                hero
  { vh: 130, tijd: 6.4, versnelling: 'power2.inOut' }, //       overgang 1: barsten + vloeistof naar filter
  { vh: 155, tijd: 6.8 }, //                                    rust: sectie 01 leesbaar
  { vh: 265, tijd: 9.1, versnelling: 'power2.inOut' }, //       overgang 2: karaf omhoog + gieten
  { vh: 290, tijd: 9.3 }, //                                    rust: sectie 02 leesbaar
  { vh: 400, tijd: 11.0, versnelling: 'power2.inOut' }, //      overgang 3: spiraal → kop + labels
  { vh: 440, tijd: EINDTIJD }, //                               eindbeeld
];

export const TOTALE_SCROLL_VH = SCROLLSLEUTELS[SCROLLSLEUTELS.length - 1].vh;
