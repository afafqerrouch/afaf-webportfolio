/** Knop naast het e-mailadres die het adres naar het klembord kopieert. */

/** Zo lang blijft "Gekopieerd!" staan, daarna komt de gewone tekst terug. */
const BEVESTIGING_DUUR_MS = 2000;

export function startKopieerknop(): void {
  const knop = document.querySelector<HTMLButtonElement>('[data-kopieer-knop]');
  const bron = document.querySelector<HTMLAnchorElement>('[data-kopieer-bron]');
  if (!knop || !bron || !heeftKlembord()) return;
  knop.hidden = false; // zonder JavaScript of klembord blijft de knop weg; de mailto-link werkt altijd
  knop.addEventListener('click', () => void kopieerAdres(knop, bron));
}

function heeftKlembord(): boolean {
  return window.isSecureContext && 'clipboard' in navigator;
}

async function kopieerAdres(knop: HTMLButtonElement, bron: HTMLAnchorElement): Promise<void> {
  try {
    await navigator.clipboard.writeText(bron.textContent?.trim() ?? '');
    toonTijdelijk(knop, knop.dataset.tekstGekopieerd ?? '');
  } catch {
    // Klembord geweigerd: niets doen, de bezoeker kan het adres nog selecteren of op de link klikken.
  }
}

function toonTijdelijk(knop: HTMLButtonElement, tekst: string): void {
  knop.textContent = tekst;
  window.setTimeout(() => {
    knop.textContent = knop.dataset.tekstKopieer ?? '';
  }, BEVESTIGING_DUUR_MS);
}
