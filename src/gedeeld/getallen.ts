/** Rekenhulp voor getallen die binnen grenzen moeten blijven. */

/** Houdt een getal tussen een minimum en een maximum. */
export function begrens(getal: number, minimum: number, maximum: number): number {
  return Math.min(maximum, Math.max(minimum, getal));
}
