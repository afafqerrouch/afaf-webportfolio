/** De stippen links: één stip per scène, de actieve scène is gemarkeerd. */
import { SCENESTARTS } from '../config/verhaaltijden.js';
/** Scène 0 = hero; elke scènestart die al voorbij is, telt er één bij. */
export function zoekActieveScene(tijd) {
    return SCENESTARTS.filter((start) => tijd >= start).length;
}
export function markeerActieveStip(stippen, tijd) {
    const actief = String(zoekActieveScene(tijd));
    stippen.forEach((stip) => stip.classList.toggle('is-active', stip.dataset.id === actief));
}
