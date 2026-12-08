const GROVE_STAP = 8;
const LAADSTAPPEN = [GROVE_STAP, 4, 2, 1];
/** Bv. 16 frames met stappen [8, 4] → 0, 8, 4, 12. Elk frame komt maar één keer voor. */
export function bepaalLaadvolgorde(aantal, stappen) {
    const volgorde = [];
    for (const stap of stappen) {
        for (let nummer = 0; nummer < aantal; nummer += stap) {
            if (!volgorde.includes(nummer))
                volgorde.push(nummer);
        }
    }
    return volgorde;
}
/** Eerst van alle reeksen de grove frames (in verhaalvolgorde), daarna de fijne. */
export function maakLaadwachtrij(reeksen) {
    return [...reeksen.flatMap(groveOpdrachten), ...reeksen.flatMap(fijneOpdrachten)];
}
function groveOpdrachten(reeks) {
    const laatste = reeks.aantal - 1;
    const grof = bepaalLaadvolgorde(reeks.aantal, [GROVE_STAP]);
    return [laatste, ...grof].map((nummer) => ({ reeks, nummer }));
}
function fijneOpdrachten(reeks) {
    const aantalGrof = Math.ceil(reeks.aantal / GROVE_STAP);
    return bepaalLaadvolgorde(reeks.aantal, LAADSTAPPEN)
        .slice(aantalGrof)
        .map((nummer) => ({ reeks, nummer }));
}
