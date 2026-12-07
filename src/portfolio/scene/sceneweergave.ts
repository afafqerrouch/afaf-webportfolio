/** Toont een beeld: bediening bijwerken en het canvas tekenen. */
import { berekenGecentreerdKader, pasCanvasGrootteAan } from '../../gedeeld/canvaskader.js';
import { isMinderBewegingGevraagd } from '../../gedeeld/bewegingsvoorkeur.js';
import { begrens } from '../../gedeeld/getallen.js';
import { maakTellerTekst, zoekEchtBeeld } from './beeldnummer.js';
import { GEEN_BEELD, geefBeeld, laadBeeld, zoekDichtstbijzijndBeeld } from './beeldvoorraad.js';
import type { Scene } from './scene.js';
import { onthoudGetekend, zetGekozen, zetTerugNaarBegin } from './scenetoestand.js';
import { markeerShot } from './storyboard.js';

/** Beelden rond het gekozen beeld die we alvast laden, zodat scrollen vlot blijft. */
const BUREN = [1, -1, 2, -2];
/** Scherp genoeg en toch licht voor de processor. */
const MAX_PIXELDICHTHEID = 1.65;
const ZICHTBAAR = '1';
const ONZICHTBAAR = '0';

export function toonBeeld(scene: Scene, positie: number): void {
  const gekozen = begrens(Math.round(positie), 0, scene.instellingen.aantal - 1);
  zetGekozen(scene.toestand, gekozen);
  werkBedieningBij(scene, gekozen);
  tekenScene(scene);
  if (!isMinderBewegingGevraagd()) laadBuren(scene, gekozen);
}

/** Tekent het gekozen beeld, of het dichtstbijzijnde dat al geladen is. */
export function tekenScene(scene: Scene): void {
  const nummer = zoekEchtBeeld(scene.toestand.gekozen, scene.instellingen);
  laadBeeld(scene.voorraad, nummer, 'high');
  const beschikbaar = zoekDichtstbijzijndBeeld(scene.voorraad, nummer);
  if (beschikbaar === GEEN_BEELD || beschikbaar === scene.toestand.laatstGetekend) return;
  tekenOpCanvas(scene, beschikbaar);
}

/** Terug naar de stilstaande poster (bij "minder beweging"). */
export function toonPoster(scene: Scene): void {
  zetTerugNaarBegin(scene.toestand);
  werkBedieningBij(scene, 0);
  scene.onderdelen.canvas.hidden = true;
  scene.onderdelen.poster.style.opacity = ZICHTBAAR;
}

/** Maakt de schuifregelaar en het storyboard zichtbaar (zonder JavaScript blijven ze verborgen). */
export function toonBediening(scene: Scene): void {
  scene.onderdelen.schuif.hidden = false;
  if (scene.onderdelen.storyboard) scene.onderdelen.storyboard.hidden = false;
}

function werkBedieningBij(scene: Scene, gekozen: number): void {
  const { schuif, teller, shots } = scene.onderdelen;
  schuif.value = String(gekozen);
  teller.textContent = maakTellerTekst(gekozen, scene.instellingen.aantal);
  markeerShot(shots, gekozen);
}

function laadBuren(scene: Scene, gekozen: number): void {
  for (const stap of BUREN) laadBeeld(scene.voorraad, gekozen + stap);
}

function tekenOpCanvas(scene: Scene, nummer: number): void {
  const beeld = geefBeeld(scene.voorraad, nummer);
  if (!beeld) return;
  const { canvas, tekenblad, vlak, poster } = scene.onderdelen;
  canvas.hidden = false;
  pasCanvasGrootteAan(canvas, vlak, MAX_PIXELDICHTHEID);
  const kader = berekenGecentreerdKader(canvas, beeld, scene.instellingen.isLus ? 'passend' : 'vullend');
  tekenblad.clearRect(0, 0, canvas.width, canvas.height);
  tekenblad.drawImage(beeld, kader.x, kader.y, kader.breedte, kader.hoogte);
  onthoudGetekend(scene.toestand, nummer);
  poster.style.opacity = ONZICHTBAAR;
}
