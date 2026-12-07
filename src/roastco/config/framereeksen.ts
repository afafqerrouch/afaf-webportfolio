/** De beeldreeksen (WebP-frames) en bij welke tijd in het verhaal ze horen. */
import { BEGINTIJD } from './verhaaltijden.js';

export interface Framereeks {
  /** Map in assets/seq/. */
  map: string;
  aantal: number;
  /** Van welke tot welke referentietijd deze reeks speelt. */
  van: number;
  tot: number;
}

export const FRAMEREEKSEN: readonly Framereeks[] = [
  { map: 'v1/v01', aantal: 48, van: BEGINTIJD, tot: 4.45 },
  { map: 'v2/v02', aantal: 48, van: 4.45, tot: 5.4 },
  { map: 'v2/v04', aantal: 16, van: 5.4, tot: 6.4 },
  { map: 'v3/v03', aantal: 48, van: 6.9, tot: 9.1 },
  { map: 'v5/v05', aantal: 48, van: 9.3, tot: 11.0 },
];

/** Verhoog dit getal als je nieuwe frames uploadt: zo laadt de browser ze opnieuw (geen oude cache). */
export const FRAMES_VERSIE = 28;
/** De frames staan in public/roast-co/assets/seq/. */
export const FRAMEMAP = '/roast-co/assets/seq';
