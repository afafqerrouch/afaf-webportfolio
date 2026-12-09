/**
 * Maakt de blogpagina's: blog/index.html (overzicht) en blog/<slug>.html (één post).
 * De blog is alleen in het Nederlands. Sjablonen: html/sjablonen/blog-overzicht.html en blog-post.html.
 *
 * Eerst vult sjabloon.ts de gewone plaatshouders ({{t:…}}, {{site}} …) in. Daarna komen de
 * blogwaarden op de plaats van [[blog:…]]. De tekst van een post komt als laatste, zodat
 * code met {{ }} erin (bv. React) niet als plaatshouder gelezen wordt.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import type { BlogPost } from './blogposts.js';
import { voegDelenIn } from './delen.js';
import type { Pagina } from './paginas.js';
import { SITE_ADRES } from './site.js';
import { vulSjabloonIn } from './sjabloon.js';
import type { Taal } from './talen.js';
import type { Woordenboek } from './woordenboek.js';

export const BLOG_UITMAP = 'blog';

const SJABLONEN = 'html/sjablonen';
const DELEN = 'html/delen';
const WAARSCHUWING = '<!-- Gegenereerd door "npm run build:html" uit inhoud/blog/. Pas daar de tekst aan, niet dit bestand. -->\n';
const DATUMNOTATIE = new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

interface Taalcontext {
  taal: Taal;
  woordenboek: Woordenboek;
}

export function schrijfBlogpaginas(posts: BlogPost[], context: Taalcontext): void {
  rmSync(BLOG_UITMAP, { recursive: true, force: true }); // verwijderde posts verdwijnen ook
  mkdirSync(BLOG_UITMAP, { recursive: true });
  schrijfOverzicht(posts, context);
  for (const post of posts) schrijfPost(post, context);
  console.log(`✓ ${BLOG_UITMAP}/ (${posts.length} post${posts.length === 1 ? '' : 's'})`);
}

function schrijfOverzicht(posts: BlogPost[], context: Taalcontext): void {
  const html = vulBlogSjabloonIn('blog-overzicht', 'blog/', context, {
    lijst: posts.length
      ? `<ol class="blog-lijst" reversed>\n${posts.map(maakLijstItem).join('\n')}\n      </ol>`
      : '<p class="blog-leeg">De eerste post komt eraan.</p>',
  });
  writeFileSync(`${BLOG_UITMAP}/index.html`, html);
}

function schrijfPost(post: BlogPost, context: Taalcontext): void {
  const html = vulBlogSjabloonIn('blog-post', `blog/${post.slug}`, context, {
    titel: escape(post.titel),
    samenvatting: escape(post.samenvatting),
    datum: post.datum,
    'datum-leesbaar': formatteerDatum(post.datum),
    tags: maakTags(post.tags),
    gegevens: maakGestructureerdeGegevens(post),
  });
  writeFileSync(`${BLOG_UITMAP}/${post.slug}.html`, html.replace('[[blog:inhoud]]', () => post.inhoudHtml));
}

function vulBlogSjabloonIn(naam: string, adres: string, context: Taalcontext, waarden: Record<string, string>): string {
  const sjabloon = voegDelenIn(readFileSync(`${SJABLONEN}/${naam}.html`, 'utf-8'), DELEN);
  const gevuld = vulSjabloonIn(sjabloon, { ...context, pagina: maakBlogPagina(adres) });
  const metWaarden = gevuld.replace(/\[\[blog:([\w-]+)\]\]/g, (geheel, sleutel: string) => waarden[sleutel] ?? geheel);
  const doctypeEinde = metWaarden.indexOf('>') + 1;
  return `${metWaarden.slice(0, doctypeEinde)}\n${WAARSCHUWING}${metWaarden.slice(doctypeEinde).replace(/^\n/, '')}`;
}

/** De blog gebruikt de gedeelde kop-meta (canonical, deelbeeld …); de links gaan naar de hoofdmap. */
function maakBlogPagina(adres: string): Pagina {
  return {
    naam: 'blog',
    adres,
    container: 'blog-breedte',
    logoLink: '/',
    linkProjecten: '/projecten.html',
    linkOverMij: '/#profiel',
    linkContact: '/#contact',
  };
}

function maakLijstItem(post: BlogPost): string {
  return `        <li class="blog-item">
          <time datetime="${post.datum}">${formatteerDatum(post.datum)}</time>
          <h2><a href="/blog/${post.slug}">${escape(post.titel)}</a></h2>
          <p>${escape(post.samenvatting)}</p>
          ${maakTags(post.tags)}
        </li>`;
}

function maakTags(tags: string[]): string {
  if (!tags.length) return '';
  return `<ul class="blog-tags">${tags.map((tag) => `<li>${escape(tag)}</li>`).join('')}</ul>`;
}

/** schema.org BlogPosting: vertelt Google dat dit een blogpost van Afaf is. */
function maakGestructureerdeGegevens(post: BlogPost): string {
  const gegevens = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.titel,
    description: post.samenvatting,
    datePublished: post.datum,
    inLanguage: 'nl-BE',
    url: `${SITE_ADRES}/blog/${post.slug}`,
    keywords: post.tags.join(', '),
    author: { '@type': 'Person', name: 'Afaf Qerrouech', url: `${SITE_ADRES}/` },
  };
  return JSON.stringify(gegevens).replace(/</g, '\\u003c');
}

function formatteerDatum(datum: string): string {
  return DATUMNOTATIE.format(new Date(`${datum}T00:00:00Z`));
}

function escape(tekst: string): string {
  return tekst.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
