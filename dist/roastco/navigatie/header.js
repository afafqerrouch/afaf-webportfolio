/** Meet de hoogte van de sticky header: het verhaal en de ankers beginnen daaronder. */
const DESKTOP_BREEDTE = 1024;
/** Alleen meetHeader past dit aan. */
let headerHoogte = 0;
export function geefHeaderHoogte() {
    return headerHoogte;
}
/** Alleen meten als het mobiele menu dicht is, anders is de header te hoog. */
export function meetHeader() {
    const header = document.querySelector('header');
    const isMenuDicht = document.querySelector('#navMenu')?.classList.contains('hidden') ?? true;
    if (!header || (!isMenuDicht && innerWidth < DESKTOP_BREEDTE))
        return;
    headerHoogte = header.offsetHeight;
    document.documentElement.style.setProperty('--header-h', `${headerHoogte}px`);
}
