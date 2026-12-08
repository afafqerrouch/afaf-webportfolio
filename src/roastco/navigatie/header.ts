/** Meet de hoogte van de sticky header: het verhaal en de ankers beginnen daaronder. */

/** Vanaf deze breedte staat het gewone menu van Roast & Co (Tailwind "lg"). */
export const DESKTOP_BREEDTE = 1024;

/** Alleen meetHeader past dit aan. */
let headerHoogte = 0;

export function geefHeaderHoogte(): number {
  return headerHoogte;
}

/** Alleen meten als het mobiele menu dicht is, anders is de header te hoog. */
export function meetHeader(): void {
  const header = document.querySelector('header');
  const isMenuDicht = document.querySelector('#navMenu')?.classList.contains('hidden') ?? true;
  if (!header || (!isMenuDicht && innerWidth < DESKTOP_BREEDTE)) return;
  headerHoogte = header.offsetHeight;
  document.documentElement.style.setProperty('--header-h', `${headerHoogte}px`);
}
