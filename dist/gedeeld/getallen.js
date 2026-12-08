/** Rekenhulp voor getallen die binnen grenzen moeten blijven. */
/** Houdt een getal tussen een minimum en een maximum. */
export function begrens(getal, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, getal));
}
