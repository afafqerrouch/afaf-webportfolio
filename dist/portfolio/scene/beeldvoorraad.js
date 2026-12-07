/**
 * Laadt de beelden van een scène en bewaart ze.
 * Alleen de functies in dit bestand passen de voorraad aan.
 */
import { maakBeeldUrl, zoekEchtBeeld } from './beeldnummer.js';
export const GEEN_BEELD = -1;
export function maakBeeldvoorraad(instellingen, bijNieuwBeeld) {
    return { instellingen, geladen: new Map(), bezig: new Set(), mislukt: new Set(), bijNieuwBeeld };
}
export function laadBeeld(voorraad, nummer, prioriteit = 'low') {
    if (!isGeldigNummer(voorraad, nummer))
        return;
    const echtNummer = zoekEchtBeeld(nummer, voorraad.instellingen);
    if (isAlBekend(voorraad, echtNummer))
        return;
    const bezig = voorraad.bezig;
    bezig.add(echtNummer);
    const beeld = new Image();
    beeld.fetchPriority = prioriteit;
    beeld.onload = () => {
        bezig.delete(echtNummer);
        voorraad.geladen.set(echtNummer, beeld);
        voorraad.bijNieuwBeeld();
    };
    beeld.onerror = () => {
        bezig.delete(echtNummer);
        voorraad.mislukt.add(echtNummer);
    };
    beeld.src = maakBeeldUrl(voorraad.instellingen.map, echtNummer);
}
/** Laadt alle beelden tussen het eerste en het laatste (nodig voor een lus). */
export function laadAlleTussenbeelden(voorraad) {
    for (let nummer = 1; nummer < voorraad.instellingen.aantal - 1; nummer++)
        laadBeeld(voorraad, nummer);
}
/** Het gevraagde beeld, of anders het dichtstbijzijnde dat al geladen is. */
export function zoekDichtstbijzijndBeeld(voorraad, nummer) {
    if (voorraad.geladen.has(nummer))
        return nummer;
    let beste = GEEN_BEELD;
    for (const kandidaat of voorraad.geladen.keys()) {
        const isDichter = beste === GEEN_BEELD || Math.abs(kandidaat - nummer) < Math.abs(beste - nummer);
        if (isDichter)
            beste = kandidaat;
    }
    return beste;
}
export function geefBeeld(voorraad, nummer) {
    return voorraad.geladen.get(nummer);
}
export function heeftBeelden(voorraad) {
    return voorraad.geladen.size > 0;
}
function isGeldigNummer(voorraad, nummer) {
    return nummer >= 0 && nummer < voorraad.instellingen.aantal;
}
function isAlBekend(voorraad, nummer) {
    return voorraad.geladen.has(nummer) || voorraad.bezig.has(nummer) || voorraad.mislukt.has(nummer);
}
