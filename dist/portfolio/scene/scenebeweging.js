/** Hoe de scène beweegt: met de scroll mee, of naar een beeld dat de bezoeker kiest. */
import { isMinderBewegingGevraagd } from '../../gedeeld/bewegingsvoorkeur.js';
import { begrens } from '../../gedeeld/getallen.js';
import { isOpDoel, kiesBeeldHandmatig, schuifNaarDoel, zetScrollDoel } from './scenetoestand.js';
import { toonBeeld } from './sceneweergave.js';
/** Eén stap van de glijbeweging. Geeft true als er nog een stap nodig is. */
export function doeGlijstap(scene) {
    if (scene.toestand.isHandmatig || isMinderBewegingGevraagd())
        return false;
    schuifNaarDoel(scene.toestand);
    toonBeeld(scene, scene.toestand.positie);
    return !isOpDoel(scene.toestand);
}
/** Zet het doel volgens de scrollpositie. Geeft true als de scène moet beginnen glijden. */
export function volgScroll(scene) {
    if (isMinderBewegingGevraagd() || !scene.toestand.isDichtbij)
        return false;
    const doel = berekenScrollDoel(scene);
    if (doel === null)
        return false;
    zetScrollDoel(scene.toestand, doel);
    return true;
}
/** De bezoeker koos zelf een beeld (storyboardknop of schuifregelaar). */
export function kiesBeeld(scene, nummer) {
    kiesBeeldHandmatig(scene.toestand, nummer);
    toonBeeld(scene, nummer);
}
/** Hoe ver ben je door de sectie gescrold, omgerekend naar een beeldnummer? */
function berekenScrollDoel(scene) {
    const { sectie, pin } = scene.onderdelen;
    const scrollruimte = sectie.offsetHeight - pin.offsetHeight;
    if (scrollruimte <= 0)
        return null;
    const bovenkant = sectie.getBoundingClientRect().top + scrollY;
    const voortgang = begrens((scrollY - bovenkant) / scrollruimte, 0, 1);
    return voortgang * (scene.instellingen.aantal - 1);
}
