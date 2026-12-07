/** Bewaart de geladen frames per reeks. Alleen dit bestand past de voorraad aan. */
import type { Framereeks } from '../config/framereeksen.js';

const voorraad = new Map<Framereeks, (HTMLImageElement | undefined)[]>();

export function bewaarFrame(reeks: Framereeks, nummer: number, beeld: HTMLImageElement): void {
  geefLijst(reeks)[nummer] = beeld;
}

export function heeftFrame(reeks: Framereeks, nummer: number): boolean {
  return geefLijst(reeks)[nummer] !== undefined;
}

/** Nog niet geladen? Dan het dichtstbijzijnde frame dat er wel is (eerst ervoor, dan erna). */
export function zoekDichtstbijzijndFrame(reeks: Framereeks, nummer: number): HTMLImageElement | null {
  const lijst = geefLijst(reeks);
  for (let afstand = 0; afstand < reeks.aantal; afstand++) {
    const gevonden = lijst[nummer - afstand] ?? lijst[nummer + afstand];
    if (gevonden) return gevonden;
  }
  return null;
}

function geefLijst(reeks: Framereeks): (HTMLImageElement | undefined)[] {
  let lijst = voorraad.get(reeks);
  if (!lijst) {
    lijst = new Array<HTMLImageElement | undefined>(reeks.aantal);
    voorraad.set(reeks, lijst);
  }
  return lijst;
}
