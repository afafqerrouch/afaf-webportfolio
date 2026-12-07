/** Start het scrollverhaal: pinnen, frames laden en reageren op schermwissels. */
import { isMinderBewegingGevraagd } from '../../gedeeld/bewegingsvoorkeur.js';
import { isGsapGeladen, isLenisGeladen } from '../../gedeeld/bibliotheken.js';
import { TOTALE_SCROLL_VH } from '../config/scrollsleutels.js';
import { laadAlleFrames } from '../frames/framelader.js';
import { geefHeaderHoogte, meetHeader } from '../navigatie/header.js';
import { koppelAnkerlinks } from '../navigatie/ankerlinks.js';
import { startZachteScroll } from '../navigatie/zachtescroll.js';
import { staandScherm, werkHeroVerschuivingBij } from './herobeweging.js';
import { berekenTijdUitScroll } from './scrolltijd.js';
import { hertekenVerhaal, maakVerhaal, zetVerhaalTijd } from './verhaal.js';
import { zoekVerhaalOnderdelen } from './verhaalonderdelen.js';
import { verhaaltoestand } from './verhaaltoestand.js';
const PROCENT = 100;
/** Minder beweging gevraagd, of bibliotheken niet geladen? Dan blijft de statische versie staan. */
export function startVerhaal() {
    const onderdelen = zoekVerhaalOnderdelen();
    if (!onderdelen || isMinderBewegingGevraagd() || !isGsapGeladen() || !isLenisGeladen())
        return;
    gsap.registerPlugin(ScrollTrigger);
    onderdelen.verhaal.classList.add('is-animated');
    meetHeader();
    koppelAnkerlinks(startZachteScroll());
    const verhaal = maakVerhaal(onderdelen);
    pinVerhaal(verhaal);
    void laadAlleFrames(verhaal.planTekenen);
    hertekenVerhaal(verhaal);
    zetVerhaalTijd(verhaal, berekenTijdUitScroll(0));
    koppelVernieuwing(verhaal);
}
/** De scène blijft staan terwijl je TOTALE_SCROLL_VH % schermhoogte scrolt. */
function pinVerhaal(verhaal) {
    ScrollTrigger.create({
        trigger: verhaal.onderdelen.verhaal,
        start: () => `top ${geefHeaderHoogte()}px`,
        end: () => `+=${(TOTALE_SCROLL_VH / PROCENT) * innerHeight}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (pin) => zetVerhaalTijd(verhaal, berekenTijdUitScroll(pin.progress)),
    });
}
/** Bij een nieuwe schermgrootte, draaiing of geladen lettertype: alles opnieuw meten. */
function koppelVernieuwing(verhaal) {
    staandScherm.addEventListener('change', () => ScrollTrigger.refresh());
    ScrollTrigger.addEventListener('refreshInit', meetHeader);
    ScrollTrigger.addEventListener('refreshInit', () => werkHeroVerschuivingBij(verhaal.onderdelen));
    void document.fonts.ready.then(() => ScrollTrigger.refresh()); // titelbreedte verandert met het lettertype
    ScrollTrigger.addEventListener('refresh', () => {
        hertekenVerhaal(verhaal);
        verhaal.tijdlijn.invalidate(); // waarden met een functie (hero-verschuiving) opnieuw berekenen
        verhaal.tijdlijn.time(verhaaltoestand.tijd);
    });
}
