/**
 * De toestand van één scène: welk beeld is gekozen, waar gaan we naartoe?
 * Buiten dit bestand is de toestand alleen-lezen (readonly).
 * Wie iets wil veranderen, gebruikt een van de functies hieronder.
 */
import { GEEN_BEELD } from './beeldvoorraad.js';
/** Welk deel van de afstand naar het doel de scène per schermbeeld aflegt. */
const VOLGSNELHEID = 0.28;
/** Dichter dan dit bij het doel? Dan springen we er meteen op. */
const STOPDREMPEL = 0.045;
export function maakToestand() {
    return { gekozen: 0, doel: 0, positie: 0, isHandmatig: false, isDichtbij: false, laatstGetekend: GEEN_BEELD };
}
export function kiesBeeldHandmatig(toestand, nummer) {
    const bewerkbaar = bewerk(toestand);
    bewerkbaar.isHandmatig = true;
    bewerkbaar.doel = nummer;
    bewerkbaar.positie = nummer;
}
export function zetScrollDoel(toestand, doel) {
    const bewerkbaar = bewerk(toestand);
    bewerkbaar.isHandmatig = false;
    bewerkbaar.doel = doel;
}
/** Schuift de positie een stukje dichter naar het doel. */
export function schuifNaarDoel(toestand) {
    const bewerkbaar = bewerk(toestand);
    bewerkbaar.positie += (bewerkbaar.doel - bewerkbaar.positie) * VOLGSNELHEID;
    if (Math.abs(bewerkbaar.doel - bewerkbaar.positie) < STOPDREMPEL)
        bewerkbaar.positie = bewerkbaar.doel;
}
export function isOpDoel(toestand) {
    return toestand.positie === toestand.doel;
}
export function zetGekozen(toestand, nummer) {
    bewerk(toestand).gekozen = nummer;
}
export function zetDichtbij(toestand, isDichtbij) {
    bewerk(toestand).isDichtbij = isDichtbij;
}
export function onthoudGetekend(toestand, nummer) {
    bewerk(toestand).laatstGetekend = nummer;
}
/** Na een nieuwe schermgrootte moet het canvas opnieuw getekend worden. */
export function vergeetGetekend(toestand) {
    bewerk(toestand).laatstGetekend = GEEN_BEELD;
}
export function zetTerugNaarBegin(toestand) {
    kiesBeeldHandmatig(toestand, 0);
    zetGekozen(toestand, 0);
    vergeetGetekend(toestand);
}
function bewerk(toestand) {
    return toestand;
}
