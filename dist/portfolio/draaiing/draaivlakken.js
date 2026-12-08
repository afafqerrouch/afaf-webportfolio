/** Elk element met data-turn="…" draait recht terwijl je ernaartoe scrolt. */
import { DRAAIBEWEGINGEN, PERSPECTIEF, STANDAARD_BEWEGING, VLAK } from './draaibewegingen.js';
export function animeerDraaivlakken(intensiteit, naijlen) {
    document.querySelectorAll('[data-turn]').forEach((vlak) => animeerDraaivlak(vlak, intensiteit, naijlen));
}
function animeerDraaivlak(vlak, intensiteit, naijlen) {
    const beweging = DRAAIBEWEGINGEN[vlak.dataset.turn ?? ''] ?? STANDAARD_BEWEGING;
    const podium = vlak.closest('.turn-stage') ?? vlak;
    gsap.fromTo(vlak, {
        ...vermenigvuldigAssen(beweging.assen, intensiteit),
        opacity: VLAK.beginDoorzichtigheid,
        transformOrigin: beweging.draaipunt,
        transformPerspective: PERSPECTIEF,
    }, {
        ...vermenigvuldigAssen(beweging.assen, 0),
        opacity: 1,
        ease: 'power1.out',
        scrollTrigger: { trigger: podium, start: VLAK.scrollStart, end: VLAK.scrollEinde, scrub: naijlen, invalidateOnRefresh: true },
    });
}
/** Vermenigvuldigt elke as met een factor. Factor 0 = alles terug recht. */
function vermenigvuldigAssen(assen, factor) {
    return Object.fromEntries(Object.entries(assen).map(([as, waarde]) => [as, waarde * factor]));
}
