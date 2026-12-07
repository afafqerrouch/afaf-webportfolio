/**
 * Laadt de beelden van een scène en bewaart ze.
 * Alleen de functies in dit bestand passen de voorraad aan.
 */
import { maakBeeldUrl, zoekEchtBeeld, type SceneInstellingen } from './beeldnummer.js';

export type Prioriteit = HTMLImageElement['fetchPriority'];

export interface Beeldvoorraad {
  readonly instellingen: SceneInstellingen;
  readonly geladen: ReadonlyMap<number, HTMLImageElement>;
  readonly bezig: ReadonlySet<number>;
  readonly mislukt: ReadonlySet<number>;
  /** Wordt opgeroepen telkens als er een nieuw beeld binnen is. */
  readonly bijNieuwBeeld: () => void;
}

export const GEEN_BEELD = -1;

export function maakBeeldvoorraad(instellingen: SceneInstellingen, bijNieuwBeeld: () => void): Beeldvoorraad {
  return { instellingen, geladen: new Map(), bezig: new Set(), mislukt: new Set(), bijNieuwBeeld };
}

export function laadBeeld(voorraad: Beeldvoorraad, nummer: number, prioriteit: Prioriteit = 'low'): void {
  if (!isGeldigNummer(voorraad, nummer)) return;
  const echtNummer = zoekEchtBeeld(nummer, voorraad.instellingen);
  if (isAlBekend(voorraad, echtNummer)) return;
  const bezig = voorraad.bezig as Set<number>;
  bezig.add(echtNummer);
  const beeld = new Image();
  beeld.fetchPriority = prioriteit;
  beeld.onload = () => {
    bezig.delete(echtNummer);
    (voorraad.geladen as Map<number, HTMLImageElement>).set(echtNummer, beeld);
    voorraad.bijNieuwBeeld();
  };
  beeld.onerror = () => {
    bezig.delete(echtNummer);
    (voorraad.mislukt as Set<number>).add(echtNummer);
  };
  beeld.src = maakBeeldUrl(voorraad.instellingen.map, echtNummer);
}

/** Laadt alle beelden tussen het eerste en het laatste (nodig voor een lus). */
export function laadAlleTussenbeelden(voorraad: Beeldvoorraad): void {
  for (let nummer = 1; nummer < voorraad.instellingen.aantal - 1; nummer++) laadBeeld(voorraad, nummer);
}

/** Het gevraagde beeld, of anders het dichtstbijzijnde dat al geladen is. */
export function zoekDichtstbijzijndBeeld(voorraad: Beeldvoorraad, nummer: number): number {
  if (voorraad.geladen.has(nummer)) return nummer;
  let beste = GEEN_BEELD;
  for (const kandidaat of voorraad.geladen.keys()) {
    const isDichter = beste === GEEN_BEELD || Math.abs(kandidaat - nummer) < Math.abs(beste - nummer);
    if (isDichter) beste = kandidaat;
  }
  return beste;
}

export function geefBeeld(voorraad: Beeldvoorraad, nummer: number): HTMLImageElement | undefined {
  return voorraad.geladen.get(nummer);
}

export function heeftBeelden(voorraad: Beeldvoorraad): boolean {
  return voorraad.geladen.size > 0;
}

function isGeldigNummer(voorraad: Beeldvoorraad, nummer: number): boolean {
  return nummer >= 0 && nummer < voorraad.instellingen.aantal;
}

function isAlBekend(voorraad: Beeldvoorraad, nummer: number): boolean {
  return voorraad.geladen.has(nummer) || voorraad.bezig.has(nummer) || voorraad.mislukt.has(nummer);
}
