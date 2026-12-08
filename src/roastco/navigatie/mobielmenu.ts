/** Het mobiele menu van Roast & Co: de knop opent en sluit het, een link kiezen sluit het. */
import { startHamburgermenu } from '../../gedeeld/hamburgermenu.js';
import { DESKTOP_BREEDTE } from './header.js';

const VERBORGEN = 'hidden';

export function startMobielMenu(): void {
  const knop = document.querySelector<HTMLButtonElement>('#navToggle');
  const menu = document.querySelector<HTMLElement>('#navMenu');
  if (!knop || !menu) return;
  startHamburgermenu({
    knop,
    menu,
    desktopQuery: `(min-width: ${DESKTOP_BREEDTE}px)`,
    toon: (isOpen) => menu.classList.toggle(VERBORGEN, !isOpen),
  });
}
