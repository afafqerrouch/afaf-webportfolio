/** Start alle draai-animaties, aangepast aan de schermbreedte en de bewegingsvoorkeur. */
import { isGsapGeladen } from '../../gedeeld/bibliotheken.js';
import { INTENSITEIT, NAIJLEN, SCHERMEN } from './draaibewegingen.js';
import { animeerDraaivlakken } from './draaivlakken.js';
import { animeerHero } from './heroanimatie.js';
export function startDraaiAnimaties() {
    if (!isGsapGeladen())
        return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add(SCHERMEN, (context) => {
        const scherm = context.conditions;
        if (scherm.minderBeweging)
            return;
        const intensiteit = scherm.breed ? INTENSITEIT.breed : INTENSITEIT.smal;
        animeerHero(intensiteit);
        animeerDraaivlakken(intensiteit, scherm.breed ? NAIJLEN.breed : NAIJLEN.smal);
    });
}
