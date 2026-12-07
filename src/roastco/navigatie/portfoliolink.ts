/** "Back to portfolio" gaat terug naar de taal waaruit je kwam (?lang=en of ?lang=fr). */

const ANDERE_TALEN = ['en', 'fr'];

export function zetPortfoliolinkInJuisteTaal(): void {
  const taal = new URLSearchParams(location.search).get('lang');
  const link = document.querySelector<HTMLAnchorElement>('.portfolio-context a');
  if (!link || !taal || !ANDERE_TALEN.includes(taal)) return;
  link.href = `../${taal}/projecten.html#roastco`;
}
