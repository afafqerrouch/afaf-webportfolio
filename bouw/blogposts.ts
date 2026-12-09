/**
 * Leest de blogposts uit inhoud/blog/.
 *
 * Een post is een bestand met de naam JJJJ-MM-DD-korte-naam.md, bv. 2026-12-10-sql-joins.md.
 * Bovenaan staat een kop tussen twee lijnen "---" met titel, samenvatting en tags.
 * Bestanden die met "_" beginnen (sjabloon, concepten) worden niet gepubliceerd.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { marked } from 'marked';

export const BLOG_BRONMAP = 'inhoud/blog';

export interface BlogPost {
  /** Deel van het adres: /blog/<slug> */
  slug: string;
  /** Datum uit de bestandsnaam, als JJJJ-MM-DD. */
  datum: string;
  titel: string;
  samenvatting: string;
  tags: string[];
  /** De tekst van de post, omgezet naar HTML. */
  inhoudHtml: string;
}

const BESTANDSNAAM = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/;
const KOP = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;

/** Alle gepubliceerde posts, nieuwste eerst. */
export function leesBlogposts(): BlogPost[] {
  return readdirSync(BLOG_BRONMAP)
    .filter((bestand) => bestand.endsWith('.md') && !bestand.startsWith('_'))
    .map(leesBlogpost)
    .sort((a, b) => b.datum.localeCompare(a.datum) || a.slug.localeCompare(b.slug));
}

function leesBlogpost(bestand: string): BlogPost {
  const naam = BESTANDSNAAM.exec(bestand);
  if (!naam) throw new Error(`Blogpost "${bestand}": noem het bestand JJJJ-MM-DD-korte-naam.md (kleine letters, cijfers en -).`);
  const [, datum, slug] = naam;
  const delen = KOP.exec(readFileSync(`${BLOG_BRONMAP}/${bestand}`, 'utf-8'));
  if (!delen) throw new Error(`Blogpost "${bestand}": bovenaan ontbreekt de kop tussen twee lijnen "---".`);
  const kop = leesKop(delen[1]);
  return {
    slug,
    datum,
    titel: verplicht(kop, 'titel', bestand),
    samenvatting: verplicht(kop, 'samenvatting', bestand),
    tags: (kop.get('tags') ?? '').split(',').map((tag) => tag.trim()).filter(Boolean),
    inhoudHtml: marked.parse(delen[2], { async: false }),
  };
}

/** "titel: Mijn post" → Map { "titel" → "Mijn post" } */
function leesKop(tekst: string): Map<string, string> {
  const kop = new Map<string, string>();
  for (const regel of tekst.split(/\r?\n/)) {
    const scheiding = regel.indexOf(':');
    if (scheiding > 0) kop.set(regel.slice(0, scheiding).trim(), regel.slice(scheiding + 1).trim());
  }
  return kop;
}

function verplicht(kop: Map<string, string>, sleutel: string, bestand: string): string {
  const waarde = kop.get(sleutel);
  if (!waarde) throw new Error(`Blogpost "${bestand}": "${sleutel}:" ontbreekt of is leeg in de kop.`);
  return waarde;
}
