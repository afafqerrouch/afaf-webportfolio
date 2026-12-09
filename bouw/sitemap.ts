/** Schrijft public/sitemap.xml: elke pagina in elke taal (met hreflang), plus de blog (alleen Nederlands). */
import { writeFileSync } from 'node:fs';
import type { BlogPost } from './blogposts.js';
import { PAGINAS, type Pagina } from './paginas.js';
import { SITE_ADRES } from './site.js';
import { TALEN, type Taal } from './talen.js';

const SITEMAP_BESTAND = 'public/sitemap.xml';

export function schrijfSitemap(blogposts: BlogPost[]): void {
  const adressen = [
    ...PAGINAS.flatMap((pagina) => TALEN.map((taal) => maakUrlBlok(pagina, taal))),
    ...maakBlogBlokken(blogposts),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...adressen,
    '</urlset>',
    '',
  ].join('\n');
  writeFileSync(SITEMAP_BESTAND, xml);
  console.log(`✓ ${SITEMAP_BESTAND}`);
}

function maakUrlBlok(pagina: Pagina, taal: Taal): string {
  const alternatieven = TALEN.map(
    (andere) => `    <xhtml:link rel="alternate" hreflang="${andere.code}" href="${maakAdres(pagina, andere)}" />`,
  );
  return ['  <url>', `    <loc>${maakAdres(pagina, taal)}</loc>`, ...alternatieven, '  </url>'].join('\n');
}

function maakBlogBlokken(blogposts: BlogPost[]): string[] {
  const overzicht = `  <url>\n    <loc>${SITE_ADRES}/blog/</loc>\n  </url>`;
  const posts = blogposts.map(
    (post) => `  <url>\n    <loc>${SITE_ADRES}/blog/${post.slug}</loc>\n    <lastmod>${post.datum}</lastmod>\n  </url>`,
  );
  return [overzicht, ...posts];
}

function maakAdres(pagina: Pagina, taal: Taal): string {
  return `${SITE_ADRES}/${taal.map}${pagina.adres}`;
}
