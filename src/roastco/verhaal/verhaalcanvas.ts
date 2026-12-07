/** Het canvas van het verhaal: grootte aanpassen en het juiste frame tekenen. */
import { pasCanvasGrootteAan } from '../../gedeeld/canvaskader.js';
import { zoekFrameBijTijd } from '../frames/framekiezer.js';
import { tekenFrame } from '../frames/frametekenaar.js';
import { zoekDichtstbijzijndFrame } from '../frames/framevoorraad.js';

const MAX_PIXELDICHTHEID = 2;

/** Welk frame staat er nu op het canvas? (zo tekenen we hetzelfde frame niet twee keer) */
let laatstGetekend: HTMLImageElement | null = null;

export function pasVerhaalcanvasAan(canvas: HTMLCanvasElement, vlak: HTMLElement): void {
  pasCanvasGrootteAan(canvas, vlak, MAX_PIXELDICHTHEID);
  laatstGetekend = null;
}

export function tekenVerhaalframe(tekenblad: CanvasRenderingContext2D, tijd: number): void {
  const { reeks, nummer } = zoekFrameBijTijd(tijd);
  const beeld = zoekDichtstbijzijndFrame(reeks, nummer);
  if (!beeld || beeld === laatstGetekend) return;
  laatstGetekend = beeld;
  tekenFrame(tekenblad, beeld);
}
