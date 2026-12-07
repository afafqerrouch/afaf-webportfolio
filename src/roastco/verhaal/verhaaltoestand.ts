/**
 * De toestand van het verhaal. Buiten dit bestand alleen-lezen;
 * aanpassen kan alleen via de functies hieronder.
 */
import { BEGINTIJD } from '../config/verhaaltijden.js';

interface BewerkbareToestand {
  /** De huidige referentietijd. */
  tijd: number;
  isLabelsZichtbaar: boolean;
  isZwevend: boolean;
}

const toestand: BewerkbareToestand = { tijd: BEGINTIJD, isLabelsZichtbaar: false, isZwevend: true };

export const verhaaltoestand: Readonly<BewerkbareToestand> = toestand;

export function onthoudTijd(tijd: number): void {
  toestand.tijd = tijd;
}

/** Geeft true als de labels echt van zichtbaar naar onzichtbaar wisselen (of omgekeerd). */
export function wisselLabels(isZichtbaar: boolean): boolean {
  if (toestand.isLabelsZichtbaar === isZichtbaar) return false;
  toestand.isLabelsZichtbaar = isZichtbaar;
  return true;
}

/** Geeft true als het zweven echt aan of uit gaat. */
export function wisselZweven(isZwevend: boolean): boolean {
  if (toestand.isZwevend === isZwevend) return false;
  toestand.isZwevend = isZwevend;
  return true;
}
