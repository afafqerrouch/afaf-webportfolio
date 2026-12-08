/** Het hamburgermenu van de portfolio (homepagina en projecten) op een smal scherm. */
import { startHamburgermenu } from '../gedeeld/hamburgermenu.js';

/** Zelfde breekpunt als in css/navigatie.css. */
const MOBIEL_MENU_BREEDTE = 660;

export function startNavigatiemenu(): void {
  const kop = document.querySelector<HTMLElement>('.portfolio-nav');
  const knop = kop?.querySelector<HTMLButtonElement>('[data-menu-knop]');
  const menu = kop?.querySelector<HTMLElement>('.menu-paneel');
  if (!kop || !knop || !menu) return;
  knop.hidden = false; // zonder JavaScript blijft de knop weg en staat het menu gewoon open
  startHamburgermenu({
    knop,
    menu,
    desktopQuery: `(min-width: ${MOBIEL_MENU_BREEDTE + 1}px)`,
    toon: (isOpen) => {
      kop.dataset.menu = isOpen ? 'open' : 'dicht';
    },
  });
}
