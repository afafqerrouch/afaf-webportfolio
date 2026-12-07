/** Rekent de scrollvoortgang (0 tot 1) om naar een tijd in het verhaal. */
import { SCROLLSLEUTELS, TOTALE_SCROLL_VH, type Scrollsleutel } from '../config/scrollsleutels.js';

const gelijkmatig = (deel: number) => deel;

export function berekenTijdUitScroll(voortgang: number): number {
  const vh = voortgang * TOTALE_SCROLL_VH;
  for (let index = 1; index < SCROLLSLEUTELS.length; index++) {
    const volgende = SCROLLSLEUTELS[index];
    if (vh <= volgende.vh) return berekenTussenTijd(SCROLLSLEUTELS[index - 1], volgende, vh);
  }
  return SCROLLSLEUTELS[SCROLLSLEUTELS.length - 1].tijd;
}

/** Een tijd tussen twee sleutels, met de versnelling van de volgende sleutel. */
function berekenTussenTijd(vorige: Scrollsleutel, volgende: Scrollsleutel, vh: number): number {
  const deel = (vh - vorige.vh) / (volgende.vh - vorige.vh);
  const versnelling = volgende.versnelling ? gsap.parseEase(volgende.versnelling) : gelijkmatig;
  return vorige.tijd + versnelling(deel) * (volgende.tijd - vorige.tijd);
}
