/** Alles over beeldnummers: bestandsnaam, teller en het lusbeeld. */
const CIJFERS_IN_NUMMER = 2;
/** Dit bestand staat na het bouwen in dist/portfolio/scene/; de beelden in assets/. */
const ASSETMAP = new URL('../../../assets/', import.meta.url);
/** 3 → "03" */
export function formatteerNummer(nummer) {
    return String(nummer).padStart(CIJFERS_IN_NUMMER, '0');
}
/** 0 van 84 → "01 / 84" (de bezoeker telt vanaf 1). */
export function maakTellerTekst(nummer, aantal) {
    return `${formatteerNummer(nummer + 1)} / ${formatteerNummer(aantal)}`;
}
export function maakBeeldUrl(map, nummer) {
    return new URL(`${map}/${formatteerNummer(nummer)}.webp`, ASSETMAP).href;
}
/** In een lus is het laatste beeld gelijk aan het eerste: we laden dat beeld niet dubbel. */
export function zoekEchtBeeld(nummer, instellingen) {
    const isLaatste = nummer === instellingen.aantal - 1;
    return instellingen.isLus && isLaatste ? 0 : nummer;
}
