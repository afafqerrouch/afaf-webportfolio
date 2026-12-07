const voorraad = new Map();
export function bewaarFrame(reeks, nummer, beeld) {
    geefLijst(reeks)[nummer] = beeld;
}
export function heeftFrame(reeks, nummer) {
    return geefLijst(reeks)[nummer] !== undefined;
}
/** Nog niet geladen? Dan het dichtstbijzijnde frame dat er wel is (eerst ervoor, dan erna). */
export function zoekDichtstbijzijndFrame(reeks, nummer) {
    const lijst = geefLijst(reeks);
    for (let afstand = 0; afstand < reeks.aantal; afstand++) {
        const gevonden = lijst[nummer - afstand] ?? lijst[nummer + afstand];
        if (gevonden)
            return gevonden;
    }
    return null;
}
function geefLijst(reeks) {
    let lijst = voorraad.get(reeks);
    if (!lijst) {
        lijst = new Array(reeks.aantal);
        voorraad.set(reeks, lijst);
    }
    return lijst;
}
