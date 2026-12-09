/** Bouwt elke pagina in elke taal (html/sjablonen/ + html/vertalingen/ → index.html, en/…, fr/…), de blog (inhoud/blog/ → blog/) en de sitemap. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { schrijfBlogpaginas } from './blogpaginas.js';
import { leesBlogposts } from './blogposts.js';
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

const BLOG_TAAL = 'nl';

function bouwAllePaginas(): void {
  const woordenboeken = new Map(TALEN.map((taal) => [taal, leesWoordenboek(VERTALINGEN, taal)] as const));
  controleerZelfdeSleutels(woordenboeken);
  for (const pagina of PAGINAS) {
    const sjabloon = voegDelenIn(readFileSync(`${SJABLONEN}/${pagina.naam}.html`, 'utf-8'), DELEN);
    for (const [taal, woordenboek] of woordenboeken) schrijfPagina(pagina, sjabloon, taal, woordenboek);
  }
  bouwBlog(woordenboeken);
}

function bouwBlog(woordenboeken: Map<Taal, Woordenboek>): void {
  const taal = TALEN.find((kandidaat) => kandidaat.code === BLOG_TAAL);
  const woordenboek = taal && woordenboeken.get(taal);
  if (!taal || !woordenboek) throw new Error(`Taal "${BLOG_TAAL}" voor de blog ontbreekt in bouw/talen.ts.`);
  const posts = leesBlogposts();
  schrijfBlogpaginas(posts, { taal, woordenboek });
  schrijfSitemap(posts);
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
