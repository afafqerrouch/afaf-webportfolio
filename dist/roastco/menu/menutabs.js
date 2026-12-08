/** De tabs van de menukaart (Coffee, Tea & more, Bakery): één tab tegelijk open. */
export function startMenutabs() {
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    tabs.forEach((tab) => tab.addEventListener('click', () => kiesTab(tabs, tab)));
}
function kiesTab(tabs, gekozen) {
    for (const tab of tabs) {
        const isGekozen = tab === gekozen;
        tab.setAttribute('aria-selected', String(isGekozen));
        const paneel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
        if (paneel)
            paneel.hidden = !isGekozen;
    }
}
