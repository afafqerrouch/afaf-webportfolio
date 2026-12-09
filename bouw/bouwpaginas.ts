/** Bouwt elke pagina in elke taal: html/sjablonen/ + html/vertalingen/ → index.html, en/…, fr/…, en daarna de sitemap. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { voegDelenIn } from './delen.js';
import { PAGINAS, type Pagina } from './paginas.js';
import { schrijfSitemap } from './sitemap.js';
import { vulSjabloonIn } from './sjabloon.js';
import { TALEN, type Taal } from './talen.js';
import { controleerZelfdeSleutels, leesWoordenboek, type Woordenboek } from './woordenboek.js';

const SJABLONEN = 'html/sjablonen';
const VERTALINGEN = 'html/vertalingen';
const DELEN = 'html/delen';
const WAARSCHUWING = '<!-- Gegenereerd door "npm run build:html". Pas html/sjablonen/ of html/vertalingen/ aan, niet dit bestand. -->\n';

function bouwAllePaginas(): void {
  const woordenboeken = new Map(TALEN.map((taal) => [taal, leesWoordenboek(VERTALINGEN, taal)] as const));
  controleerZelfdeSleutels(woordenboeken);
  for (const pagina of PAGINAS) {
    const sjabloon = voegDelenIn(readFileSync(`${SJABLONEN}/${pagina.naam}.html`, 'utf-8'), DELEN);
    for (const [taal, woordenboek] of woordenboeken) schrijfPagina(pagina, sjabloon, taal, woordenboek);
  }
}

function schrijfPagina(pagina: Pagina, sjabloon: string, taal: Taal, woordenboek: Woordenboek): void {
  if (taal.map) mkdirSync(taal.map, { recursive: true });
  const bestand = `${taal.map}${pagina.naam}.html`;
  writeFileSync(bestand, voegWaarschuwingToe(vulSjabloonIn(sjabloon, { taal, pagina, woordenboek })));
  console.log(`✓ ${bestand}`);
}

/** Zet de waarschuwing net na <!doctype html>, zodat die regel bovenaan blijft. */
function voegWaarschuwingToe(html: string): string {
  const doctypeEinde = html.indexOf('>') + 1;
  return `${html.slice(0, doctypeEinde)}\n${WAARSCHUWING}${html.slice(doctypeEinde).replace(/^\n/, '')}`;
}

bouwAllePaginas();
schrijfSitemap();
