/**
 * De toestand van één scène: welk beeld is gekozen, waar gaan we naartoe?
 * Buiten dit bestand is de toestand alleen-lezen (readonly).
 * Wie iets wil veranderen, gebruikt een van de functies hieronder.
 */
import { GEEN_BEELD } from './beeldvoorraad.js';

interface BewerkbareToestand {
  /** Het beeld dat nu getoond wordt (afgerond). */
  gekozen: number;
  /** Het beeld waar de scène naartoe glijdt. */
  doel: number;
  /** Waar de scène nu is (met komma, voor een vloeiende beweging). */
  positie: number;
  /** Koos de bezoeker zelf een beeld (knop of schuifregelaar)? Dan volgt de scène de scroll niet. */
  isHandmatig: boolean;
  /** Is de scène (bijna) in beeld? */
  isDichtbij: boolean;
  /** Welk beeld staat er nu op het canvas? */
  laatstGetekend: number;
}

export type SceneToestand = Readonly<BewerkbareToestand>;

/** Welk deel van de afstand naar het doel de scène per schermbeeld aflegt. */
const VOLGSNELHEID = 0.28;
/** Dichter dan dit bij het doel? Dan springen we er meteen op. */
const STOPDREMPEL = 0.045;

export function maakToestand(): SceneToestand {
  return { gekozen: 0, doel: 0, positie: 0, isHandmatig: false, isDichtbij: false, laatstGetekend: GEEN_BEELD };
}

export function kiesBeeldHandmatig(toestand: SceneToestand, nummer: number): void {
  const bewerkbaar = bewerk(toestand);
  bewerkbaar.isHandmatig = true;
  bewerkbaar.doel = nummer;
  bewerkbaar.positie = nummer;
}

export function zetScrollDoel(toestand: SceneToestand, doel: number): void {
  const bewerkbaar = bewerk(toestand);
  bewerkbaar.isHandmatig = false;
  bewerkbaar.doel = doel;
}

/** Schuift de positie een stukje dichter naar het doel. */
export function schuifNaarDoel(toestand: SceneToestand): void {
  const bewerkbaar = bewerk(toestand);
  bewerkbaar.positie += (bewerkbaar.doel - bewerkbaar.positie) * VOLGSNELHEID;
  if (Math.abs(bewerkbaar.doel - bewerkbaar.positie) < STOPDREMPEL) bewerkbaar.positie = bewerkbaar.doel;
}

export function isOpDoel(toestand: SceneToestand): boolean {
  return toestand.positie === toestand.doel;
}

export function zetGekozen(toestand: SceneToestand, nummer: number): void {
  bewerk(toestand).gekozen = nummer;
}

export function zetDichtbij(toestand: SceneToestand, isDichtbij: boolean): void {
  bewerk(toestand).isDichtbij = isDichtbij;
}

export function onthoudGetekend(toestand: SceneToestand, nummer: number): void {
  bewerk(toestand).laatstGetekend = nummer;
}

/** Na een nieuwe schermgrootte moet het canvas opnieuw getekend worden. */
export function vergeetGetekend(toestand: SceneToestand): void {
  bewerk(toestand).laatstGetekend = GEEN_BEELD;
}

export function zetTerugNaarBegin(toestand: SceneToestand): void {
  kiesBeeldHandmatig(toestand, 0);
  zetGekozen(toestand, 0);
  vergeetGetekend(toestand);
}

function bewerk(toestand: SceneToestand): BewerkbareToestand {
  return toestand as BewerkbareToestand;
}
