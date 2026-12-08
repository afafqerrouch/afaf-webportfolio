/** Het mobiele menu: de knop opent en sluit het, een link kiezen sluit het. */
const VERBORGEN = 'hidden';
export function startMobielMenu() {
    const knop = document.querySelector('#navToggle');
    const menu = document.querySelector('#navMenu');
    if (!knop || !menu)
        return;
    knop.addEventListener('click', () => wisselMenu(knop, menu));
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => sluitMenu(knop, menu)));
}
function wisselMenu(knop, menu) {
    const isOpen = !menu.classList.toggle(VERBORGEN);
    knop.setAttribute('aria-expanded', String(isOpen));
}
function sluitMenu(knop, menu) {
    menu.classList.add(VERBORGEN);
    knop.setAttribute('aria-expanded', 'false');
}
