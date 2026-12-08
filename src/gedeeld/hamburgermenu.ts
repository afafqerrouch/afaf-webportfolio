/**
 * Een hamburgermenu: één knop opent en sluit een menu.
 * Het menu sluit ook bij Escape, bij een klik ernaast, bij een klik op een link,
 * en als het scherm breed genoeg wordt voor het gewone menu.
 * aria-expanded op de knop is de enige plek waar staat of het menu open is.
 */

export interface Hamburgermenu {
  knop: HTMLButtonElement;
  menu: HTMLElement;
  /** Toont of verbergt het menu (elke pagina doet dat op haar eigen manier). */
  toon: (isOpen: boolean) => void;
  /** Mediaquery voor brede schermen, waar het gewone menu staat. */
  desktopQuery: string;
}

export function startHamburgermenu(menu: Hamburgermenu): void {
  sluitMenu(menu);
  menu.knop.addEventListener('click', () => (isMenuOpen(menu) ? sluitMenu(menu) : openMenu(menu)));
  menu.menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => sluitMenu(menu)));
  document.addEventListener('keydown', (toets) => sluitBijEscape(menu, toets));
  document.addEventListener('click', (klik) => sluitBijKlikErnaast(menu, klik));
  matchMedia(menu.desktopQuery).addEventListener('change', () => sluitMenu(menu));
}

export function isMenuOpen(menu: Hamburgermenu): boolean {
  return menu.knop.getAttribute('aria-expanded') === 'true';
}

function openMenu(menu: Hamburgermenu): void {
  zetMenu(menu, true);
}

function sluitMenu(menu: Hamburgermenu): void {
  zetMenu(menu, false);
}

function zetMenu(menu: Hamburgermenu, isOpen: boolean): void {
  menu.knop.setAttribute('aria-expanded', String(isOpen));
  menu.toon(isOpen);
}

/** Escape sluit het menu en zet de focus terug op de knop (handig met het toetsenbord). */
function sluitBijEscape(menu: Hamburgermenu, toets: KeyboardEvent): void {
  if (toets.key !== 'Escape' || !isMenuOpen(menu)) return;
  sluitMenu(menu);
  menu.knop.focus();
}

function sluitBijKlikErnaast(menu: Hamburgermenu, klik: MouseEvent): void {
  const doel = klik.target;
  if (!isMenuOpen(menu) || !(doel instanceof Node)) return;
  const isInMenu = menu.knop.contains(doel) || menu.menu.contains(doel);
  if (!isInMenu) sluitMenu(menu);
}
