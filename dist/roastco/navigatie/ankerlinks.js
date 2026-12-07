/** Ankerlinks (#menu, #visit, …) scrollen zacht via Lenis, met ruimte voor de header. */
import { geefHeaderHoogte } from './header.js';
const LEEG_ANKER = '#';
const BOVENKANT_ANKER = '#home';
const BOVENKANT = 0;
export function koppelAnkerlinks(lenis) {
    document.addEventListener('click', (klik) => scrollNaarAnker(klik, lenis));
}
function scrollNaarAnker(klik, lenis) {
    const link = klik.target instanceof Element ? klik.target.closest('a[href^="#"]') : null;
    const anker = link?.getAttribute('href');
    if (!anker || anker === LEEG_ANKER)
        return;
    const doel = anker === BOVENKANT_ANKER ? BOVENKANT : document.querySelector(anker);
    if (doel === null)
        return;
    klik.preventDefault();
    lenis.scrollTo(doel, { offset: -geefHeaderHoogte() });
    history.replaceState(null, '', anker);
}
