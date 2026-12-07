/** Stelt het verhaal samen en zet de tijd: één plaats die alle onderdelen bijwerkt. */
import { maakFrameplanner } from '../../gedeeld/frameplanner.js';
import { werkHeroVerschuivingBij } from './herobeweging.js';
import { maakLabelsAnimatie, werkLabelsBij } from './labels.js';
import { pasVerhaalcanvasAan, tekenVerhaalframe } from './verhaalcanvas.js';
import type { VerhaalOnderdelen } from './verhaalonderdelen.js';
import { maakVerhaaltijdlijn } from './verhaaltijdlijn.js';
import { onthoudTijd, verhaaltoestand } from './verhaaltoestand.js';
import { markeerActieveStip } from './voortgangsstippen.js';
import { startZweven, werkZwevenBij } from './zweven.js';

export interface Verhaal {
  onderdelen: VerhaalOnderdelen;
  tijdlijn: gsap.core.Timeline;
  labelsAnimatie: gsap.core.Timeline;
  zweefAnimatie: gsap.core.Tween;
  /** Tekent het canvas bij het volgende schermbeeld (hoogstens één keer per beeld). */
  planTekenen: () => void;
}

export function maakVerhaal(onderdelen: VerhaalOnderdelen): Verhaal {
  werkHeroVerschuivingBij(onderdelen); // eerst meten: de tijdlijn gebruikt deze waarde meteen
  return {
    onderdelen,
    tijdlijn: maakVerhaaltijdlijn(onderdelen),
    labelsAnimatie: maakLabelsAnimatie(onderdelen.labels),
    zweefAnimatie: startZweven(onderdelen.zweefelement),
    planTekenen: maakFrameplanner(() => tekenVerhaalframe(onderdelen.tekenblad, verhaaltoestand.tijd)),
  };
}

export function zetVerhaalTijd(verhaal: Verhaal, tijd: number): void {
  onthoudTijd(tijd);
  verhaal.tijdlijn.time(tijd);
  verhaal.planTekenen();
  werkLabelsBij(verhaal.labelsAnimatie, tijd);
  markeerActieveStip(verhaal.onderdelen.stippen, tijd);
  werkZwevenBij(verhaal.zweefAnimatie, verhaal.onderdelen.zweefelement, tijd);
}

/** Na een nieuwe schermgrootte: canvas aanpassen en opnieuw tekenen. */
export function hertekenVerhaal(verhaal: Verhaal): void {
  pasVerhaalcanvasAan(verhaal.onderdelen.canvas, verhaal.onderdelen.beeldvlak);
  verhaal.planTekenen();
}
