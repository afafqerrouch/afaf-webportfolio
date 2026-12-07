/**
 * Wacht tot de bezoeker iets doet (scrollen, muis, aanraken, toets), of 10 s na het laden.
 * Zo laadt de pagina eerst razendsnel, en komen de ±450 frames pas als ze nodig zijn.
 */
const INTERACTIES = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'pointermove', 'keydown'];
const WACHTTIJD_NA_LADEN_MS = 10_000;
export function wachtOpInteractie(start) {
    let isGestart = false;
    const begin = () => {
        if (isGestart)
            return;
        isGestart = true;
        INTERACTIES.forEach((soort) => removeEventListener(soort, begin));
        start();
    };
    INTERACTIES.forEach((soort) => addEventListener(soort, begin, { passive: true, once: true }));
    wachtOpPaginaGeladen(() => setTimeout(begin, WACHTTIJD_NA_LADEN_MS));
}
function wachtOpPaginaGeladen(taak) {
    if (document.readyState === 'complete')
        taak();
    else
        addEventListener('load', taak, { once: true });
}
