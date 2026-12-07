/** Alles over beeldnummers: bestandsnaam, teller en het lusbeeld. */

export interface SceneInstellingen {
  /** Hoeveel beelden de scène heeft. */
  aantal: number;
  /** Map in assets/ met de beelden (bv. "melt"). */
  map: string;
  /** Lus: het laatste beeld is hetzelfde als het eerste. */
  isLus: boolean;
}

const CIJFERS_IN_NUMMER = 2;
/** De beelden staan in public/assets/; Vite zet ze ongewijzigd op /assets/. */
const ASSETMAP = '/assets/';

/** 3 → "03" */
export function formatteerNummer(nummer: number): string {
  return String(nummer).padStart(CIJFERS_IN_NUMMER, '0');
}

/** 0 van 84 → "01 / 84" (de bezoeker telt vanaf 1). */
export function maakTellerTekst(nummer: number, aantal: number): string {
  return `${formatteerNummer(nummer + 1)} / ${formatteerNummer(aantal)}`;
}

export function maakBeeldUrl(map: string, nummer: number): string {
  return `${ASSETMAP}${map}/${formatteerNummer(nummer)}.webp`;
}

/** In een lus is het laatste beeld gelijk aan het eerste: we laden dat beeld niet dubbel. */
export function zoekEchtBeeld(nummer: number, instellingen: SceneInstellingen): number {
  const isLaatste = nummer === instellingen.aantal - 1;
  return instellingen.isLus && isLaatste ? 0 : nummer;
}
