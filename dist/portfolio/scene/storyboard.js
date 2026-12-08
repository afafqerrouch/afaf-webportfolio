/** De knoppen van het storyboard: welke knop hoort bij welk beeld? */
/** De knop waarvan het beeld (data-frame) het dichtst bij het gekozen beeld ligt. */
export function zoekShotBijBeeld(shots, beeld) {
    const afstand = (shot) => Math.abs(leesBeeldVanShot(shot) - beeld);
    return shots.reduce((beste, shot) => (beste === undefined || afstand(shot) < afstand(beste) ? shot : beste), undefined);
}
/** Zet aria-pressed="true" op de juiste knop en "false" op alle andere. */
export function markeerShot(shots, beeld) {
    const gekozen = zoekShotBijBeeld(shots, beeld);
    for (const shot of shots)
        shot.setAttribute('aria-pressed', String(shot === gekozen));
}
export function leesBeeldVanShot(shot) {
    return Number(shot.dataset.frame);
}
