/** Stelt het verhaal samen en zet de tijd: één plaats die alle onderdelen bijwerkt. */
import { maakFrameplanner } from '../../gedeeld/frameplanner.js';
import { werkHeroVerschuivingBij } from './herobeweging.js';
import { maakLabelsAnimatie, werkLabelsBij } from './labels.js';
import { pasVerhaalcanvasAan, tekenVerhaalframe } from './verhaalcanvas.js';
import { maakVerhaaltijdlijn } from './verhaaltijdlijn.js';
import { onthoudTijd, verhaaltoestand } from './verhaaltoestand.js';
import { markeerActieveStip } from './voortgangsstippen.js';
import { startZweven, werkZwevenBij } from './zweven.js';
export function maakVerhaal(onderdelen) {
    werkHeroVerschuivingBij(onderdelen); // eerst meten: de tijdlijn gebruikt deze waarde meteen
    return {
        onderdelen,
        tijdlijn: maakVerhaaltijdlijn(onderdelen),
        labelsAnimatie: maakLabelsAnimatie(onderdelen.labels),
        zweefAnimatie: startZweven(onderdelen.zweefelement),
        planTekenen: maakFrameplanner(() => tekenVerhaalframe(onderdelen.tekenblad, verhaaltoestand.tijd)),
    };
}
export function zetVerhaalTijd(verhaal, tijd) {
    onthoudTijd(tijd);
    verhaal.tijdlijn.time(tijd);
    verhaal.planTekenen();
    werkLabelsBij(verhaal.labelsAnimatie, tijd);
    markeerActieveStip(verhaal.onderdelen.stippen, tijd);
    werkZwevenBij(verhaal.zweefAnimatie, verhaal.onderdelen.zweefelement, tijd);
}
/** Na een nieuwe schermgrootte: canvas aanpassen en opnieuw tekenen. */
export function hertekenVerhaal(verhaal) {
    pasVerhaalcanvasAan(verhaal.onderdelen.canvas, verhaal.onderdelen.beeldvlak);
    verhaal.planTekenen();
}
