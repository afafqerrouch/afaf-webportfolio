/** Start één scrollscène: koppelt scroll, klikken en schermwissels aan de juiste functies. */
import { isMinderBewegingGevraagd, minderBewegingInstelling } from '../../gedeeld/bewegingsvoorkeur.js';
import { maakFrameplanner } from '../../gedeeld/frameplanner.js';
import { heeftBeelden, laadAlleTussenbeelden, laadBeeld } from './beeldvoorraad.js';
import { maakScene, type Scene } from './scene.js';
import { doeGlijstap, kiesBeeld, volgScroll } from './scenebeweging.js';
import { vergeetGetekend, zetDichtbij } from './scenetoestand.js';
import { tekenScene, toonBediening, toonPoster } from './sceneweergave.js';
import { leesBeeldVanShot } from './storyboard.js';

/** Begin met laden als de scène op 320px van het scherm komt. */
const VOORLAADMARGE = '320px 0px';

export function startScrollscene(sectie: HTMLElement): void {
  const scene = maakScene(sectie, tekenScene);
  if (!scene) return;
  const planGlijstap: () => void = maakFrameplanner(() => {
    if (doeGlijstap(scene)) planGlijstap();
  });
  const planScrollVolgen = maakFrameplanner(() => {
    if (volgScroll(scene)) planGlijstap();
  });
  toonBediening(scene);
  koppelBediening(scene);
  koppelNabijheid(scene, planScrollVolgen);
  addEventListener('scroll', planScrollVolgen, { passive: true });
  koppelSchermgrootte(scene, planScrollVolgen);
  koppelBewegingsvoorkeur(scene, planScrollVolgen);
}

function koppelBediening(scene: Scene): void {
  const { shots, schuif } = scene.onderdelen;
  for (const shot of shots) shot.addEventListener('click', () => kiesBeeld(scene, leesBeeldVanShot(shot)));
  schuif.addEventListener('input', () => kiesBeeld(scene, Number(schuif.value)));
}

/** Pas als de scène dichtbij komt, laden we beelden en volgen we de scroll. */
function koppelNabijheid(scene: Scene, planScrollVolgen: () => void): void {
  const waarnemer = new IntersectionObserver(([melding]) => {
    zetDichtbij(scene.toestand, melding.isIntersecting);
    if (!melding.isIntersecting || isMinderBewegingGevraagd()) return;
    laadBeeld(scene.voorraad, 0);
    if (scene.instellingen.isLus) laadAlleTussenbeelden(scene.voorraad);
    planScrollVolgen();
  }, { rootMargin: VOORLAADMARGE });
  waarnemer.observe(scene.onderdelen.sectie);
}

function koppelSchermgrootte(scene: Scene, planScrollVolgen: () => void): void {
  const waarnemer = new ResizeObserver(() => {
    vergeetGetekend(scene.toestand);
    if (heeftBeelden(scene.voorraad)) tekenScene(scene);
    if (!scene.toestand.isHandmatig) planScrollVolgen();
  });
  waarnemer.observe(scene.onderdelen.vlak);
}

function koppelBewegingsvoorkeur(scene: Scene, planScrollVolgen: () => void): void {
  minderBewegingInstelling.addEventListener('change', () => {
    if (isMinderBewegingGevraagd()) toonPoster(scene);
    else planScrollVolgen();
  });
}
