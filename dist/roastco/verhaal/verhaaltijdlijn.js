/** De master-tijdlijn in referentie-seconden. Staat op pauze: de scroll zet de tijd. */
import { EINDTIJD } from '../config/verhaaltijden.js';
import { voegHeroTerugglijdenToe } from './herobeweging.js';
import { voegPaneelbewegingenToe } from './panelen.js';
export function maakVerhaaltijdlijn(onderdelen) {
    const tijdlijn = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    voegPaneelbewegingenToe(tijdlijn, onderdelen);
    voegHeroTerugglijdenToe(tijdlijn, onderdelen);
    tijdlijn.set({}, {}, EINDTIJD); // de tijdlijn loopt tot het einde van de reel
    return tijdlijn;
}
