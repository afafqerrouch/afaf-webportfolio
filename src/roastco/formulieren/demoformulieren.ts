/**
 * De formulieren van Roast & Co zijn een demo: ze versturen niets.
 * Bij "verzenden" tonen we eerlijk een melding, in plaats van de pagina te herladen.
 * De melding staat al in de HTML (verborgen); het formulier wijst ernaar met data-demo-melding="<id>".
 */

export function startDemoformulieren(): void {
  const formulieren = document.querySelectorAll<HTMLFormElement>('form[data-demo-melding]');
  for (const formulier of formulieren) {
    formulier.addEventListener('submit', (gebeurtenis) => toonDemoMelding(gebeurtenis, formulier));
  }
}

function toonDemoMelding(gebeurtenis: SubmitEvent, formulier: HTMLFormElement): void {
  gebeurtenis.preventDefault(); // niets versturen, niet herladen
  const melding = document.getElementById(formulier.dataset.demoMelding ?? '');
  if (!melding) return;
  melding.hidden = false;
  formulier.reset(); // wat de bezoeker typte, blijft nergens staan
}
