import { maakBeeldvoorraad } from './beeldvoorraad.js';
import { maakToestand } from './scenetoestand.js';
/** Geeft null als de HTML niet compleet is: dan blijft de stilstaande poster staan. */
export function maakScene(sectie, bijNieuwBeeld) {
    const onderdelen = zoekOnderdelen(sectie);
    if (!onderdelen)
        return null;
    const instellingen = leesInstellingen(sectie);
    const scene = {
        onderdelen,
        instellingen,
        toestand: maakToestand(),
        voorraad: maakBeeldvoorraad(instellingen, () => bijNieuwBeeld(scene)),
    };
    return scene;
}
function zoekOnderdelen(sectie) {
    const canvas = sectie.querySelector('canvas');
    const tekenblad = canvas?.getContext('2d', { alpha: true });
    const poster = sectie.querySelector('.poster');
    const pin = sectie.querySelector('.pin');
    const schuif = sectie.querySelector('input');
    const teller = sectie.querySelector('.counter');
    const vlak = poster?.parentElement;
    if (!canvas || !tekenblad || !poster || !vlak || !pin || !schuif || !teller)
        return null;
    const storyboard = sectie.querySelector('.storyboard');
    const shots = [...sectie.querySelectorAll('.shot')];
    return { sectie, pin, vlak, poster, canvas, tekenblad, schuif, teller, storyboard, shots };
}
function leesInstellingen(sectie) {
    return {
        aantal: Number(sectie.dataset.count),
        map: sectie.dataset.path ?? '',
        isLus: sectie.hasAttribute('data-loop'),
    };
}
