/** Canvasgrootte en de plaats van een beeld op het canvas. */

export interface Kader {
  x: number;
  y: number;
  breedte: number;
  hoogte: number;
}

/** passend = heel het beeld zichtbaar; vullend = canvas helemaal gevuld (rand valt weg). */
export type Passing = 'passend' | 'vullend';

const MINIMALE_PIXELS = 1;

/** Geeft het canvas evenveel pixels als het vlak op het scherm (scherp op retina). */
export function pasCanvasGrootteAan(
  canvas: HTMLCanvasElement,
  vlak: Element,
  maxPixeldichtheid: number,
): void {
  const rechthoek = vlak.getBoundingClientRect();
  const dichtheid = Math.min(devicePixelRatio || 1, maxPixeldichtheid);
  const breedte = Math.max(MINIMALE_PIXELS, Math.round(rechthoek.width * dichtheid));
  const hoogte = Math.max(MINIMALE_PIXELS, Math.round(rechthoek.height * dichtheid));
  if (canvas.width !== breedte) canvas.width = breedte;
  if (canvas.height !== hoogte) canvas.height = hoogte;
}

/** Berekent waar een beeld komt als het gecentreerd op het canvas staat. */
export function berekenGecentreerdKader(
  canvas: HTMLCanvasElement,
  beeld: HTMLImageElement,
  passing: Passing,
): Kader {
  const kiesSchaal = passing === 'passend' ? Math.min : Math.max;
  const schaal = kiesSchaal(canvas.width / beeld.naturalWidth, canvas.height / beeld.naturalHeight);
  const breedte = beeld.naturalWidth * schaal;
  const hoogte = beeld.naturalHeight * schaal;
  return { x: (canvas.width - breedte) / 2, y: (canvas.height - hoogte) / 2, breedte, hoogte };
}
