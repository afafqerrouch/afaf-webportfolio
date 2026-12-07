/** De tabs van de menukaart (Coffee, Tea & more, Bakery): één tab tegelijk open. */

export function startMenutabs(): void {
  const tabs = [...document.querySelectorAll<HTMLElement>('[role="tab"]')];
  tabs.forEach((tab) => tab.addEventListener('click', () => kiesTab(tabs, tab)));
}

function kiesTab(tabs: HTMLElement[], gekozen: HTMLElement): void {
  for (const tab of tabs) {
    const isGekozen = tab === gekozen;
    tab.setAttribute('aria-selected', String(isGekozen));
    const paneel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
    if (paneel) paneel.hidden = !isGekozen;
  }
}
