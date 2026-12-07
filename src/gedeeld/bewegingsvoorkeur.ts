/** De instelling "minder beweging" van de bezoeker. Eén plaats voor de hele site. */

export const MINDER_BEWEGING_QUERY = '(prefers-reduced-motion: reduce)';

export const minderBewegingInstelling = matchMedia(MINDER_BEWEGING_QUERY);

/** Vraagt de bezoeker om minder beweging? */
export function isMinderBewegingGevraagd(): boolean {
  return minderBewegingInstelling.matches;
}
