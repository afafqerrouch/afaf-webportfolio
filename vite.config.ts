/**
 * Vite bouwt de hele site naar dist/. Elke HTML-pagina is een ingang:
 * de pagina's in elke taal (gegenereerd uit html/), de blog (gegenereerd uit inhoud/blog/) en de demo Roast & Co.
 * Alles in public/ (beelden, frames, lettertypes, CNAME) gaat ongewijzigd mee.
 */
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { BLOG_UITMAP } from './bouw/blogpaginas.js';
import { PAGINAS } from './bouw/paginas.js';
import { TALEN } from './bouw/talen.js';

const DEMO_PAGINAS = { roastco: 'roast-co/index.html' };

/** Bv. { "nl-index": "/…/index.html", "en-projecten": "/…/en/projecten.html", … } */
function verzamelIngangen(): Record<string, string> {
  const ingangen: Record<string, string> = {};
  for (const taal of TALEN) {
    for (const pagina of PAGINAS) ingangen[`${taal.code}-${pagina.naam}`] = resolve(`${taal.map}${pagina.naam}.html`);
  }
  for (const [naam, pad] of Object.entries(DEMO_PAGINAS)) ingangen[naam] = resolve(pad);
  for (const bestand of zoekBlogpaginas()) ingangen[`blog-${bestand.replace('.html', '')}`] = resolve(BLOG_UITMAP, bestand);
  return ingangen;
}

/** De HTML-bestanden die "npm run build:html" in blog/ zette. */
function zoekBlogpaginas(): string[] {
  return existsSync(BLOG_UITMAP) ? readdirSync(BLOG_UITMAP).filter((bestand) => bestand.endsWith('.html')) : [];
}

export default defineConfig({
  build: {
    outDir: 'dist',
    assetsDir: 'bundels',
    emptyOutDir: true,
    rollupOptions: { input: verzamelIngangen() },
  },
});
