/**
 * Tekent een frame "passend" en gecentreerd op het canvas, met zachte randen.
 * De frames hebben een witte achtergrond; met CSS "multiply" valt wit weg op de crème pagina.
 */
import { berekenGecentreerdKader, type Kader } from '../../gedeeld/canvaskader.js';

type Punt = [x: number, y: number];

const WIT = 'rgba(255,255,255,1)';
const DOORZICHTIG_WIT = 'rgba(255,255,255,0)';
/** Kleiner dan dit (in pixels) telt niet als marge rond het frame. */
const MINIMALE_MARGE = 1;
/** De zachte rand is hoogstens 18 % van het frame, en groeit mee met de lege ruimte ernaast. */
const RAND = { maxAandeel: 0.18, margeFactor: 2, extraAandeel: 0.06 };

export function tekenFrame(tekenblad: CanvasRenderingContext2D, beeld: HTMLImageElement): void {
  const { canvas } = tekenblad;
  const kader = berekenGecentreerdKader(canvas, beeld, 'passend');
  tekenblad.imageSmoothingEnabled = true;
  tekenblad.imageSmoothingQuality = 'high';
  tekenblad.fillStyle = WIT;
  tekenblad.fillRect(0, 0, canvas.width, canvas.height);
  tekenblad.drawImage(beeld, kader.x, kader.y, kader.breedte, kader.hoogte);
  if (kader.x > MINIMALE_MARGE) vervaagZijkanten(tekenblad, kader);
  if (kader.y > MINIMALE_MARGE) vervaagBovenEnOnder(tekenblad, kader);
}

/** Zonder zachte rand lijkt een voorwerp dat de rand van de video raakt hard afgesneden. */
function vervaagZijkanten(tekenblad: CanvasRenderingContext2D, kader: Kader): void {
  const rand = berekenRandmaat(kader.breedte, kader.x);
  const rechts = kader.x + kader.breedte;
  vervaag(tekenblad, { ...kader, breedte: rand }, [kader.x, 0], [kader.x + rand, 0]);
  vervaag(tekenblad, { ...kader, x: rechts - rand, breedte: rand }, [rechts, 0], [rechts - rand, 0]);
}

function vervaagBovenEnOnder(tekenblad: CanvasRenderingContext2D, kader: Kader): void {
  const rand = berekenRandmaat(kader.hoogte, kader.y);
  const onder = kader.y + kader.hoogte;
  vervaag(tekenblad, { ...kader, hoogte: rand }, [0, kader.y], [0, kader.y + rand]);
  vervaag(tekenblad, { ...kader, y: onder - rand, hoogte: rand }, [0, onder], [0, onder - rand]);
}

function berekenRandmaat(framemaat: number, marge: number): number {
  return Math.min(framemaat * RAND.maxAandeel, marge * RAND.margeFactor + framemaat * RAND.extraAandeel);
}

/** Vult een strook met een verloop van wit (bij "van") naar doorzichtig (bij "naar"). */
function vervaag(tekenblad: CanvasRenderingContext2D, strook: Kader, van: Punt, naar: Punt): void {
  const verloop = tekenblad.createLinearGradient(...van, ...naar);
  verloop.addColorStop(0, WIT);
  verloop.addColorStop(1, DOORZICHTIG_WIT);
  tekenblad.fillStyle = verloop;
  tekenblad.fillRect(strook.x, strook.y, strook.breedte, strook.hoogte);
}
