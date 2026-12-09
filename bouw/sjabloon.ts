/**
 * Vult een sjabloon in voor één taal. Plaatshouders:
 *   {{t:sleutel}}            tekst uit het woordenboek
 *   {{pad}}                  pad terug naar de hoofdmap
 *   {{site}}                 adres van de live site (bv. in hreflang-links)
 *   {{taal:eigenschap}}      een eigenschap van de taal (bv. htmlLang, map)
 *   {{huidig:code}}          aria-current="true" op de knop van de huidige taal
 *   {{pagina:eigenschap}}    iets dat per pagina verschilt (zie bouw/paginas.ts)
 */
import type { Pagina } from './paginas.js';
import { SITE_ADRES } from './site.js';
import type { Taal } from './talen.js';
import type { Woordenboek } from './woordenboek.js';

const PLAATSHOUDER = /\{\{(\w+)(?::([\w-]+))?\}\}/g;
const TAALEIGENSCHAPPEN = ['htmlLang', 'map', 'roastcoParameter'] as const;

interface Context {
  taal: Taal;
  pagina: Pagina;
  woordenboek: Woordenboek;
}

export function vulSjabloonIn(sjabloon: string, context: Context): string {
  return sjabloon.replace(PLAATSHOUDER, (_geheel, soort: string, naam = '') => vulPlaatshouderIn(soort, naam, context));
}

function vulPlaatshouderIn(soort: string, naam: string, { taal, pagina, woordenboek }: Context): string {
  switch (soort) {
    case 't':
      return zoekVertaling(naam, woordenboek, taal);
    case 'pagina':
      return zoekPaginaEigenschap(naam, pagina);
    case 'pad':
      return taal.pad;
    case 'site':
      return SITE_ADRES;
    case 'taal':
      return zoekTaaleigenschap(naam, taal);
    case 'huidig':
      return naam === taal.code ? ' aria-current="true"' : '';
    default:
      throw new Error(`Onbekende plaatshouder {{${soort}}}.`);
  }
}

function zoekVertaling(sleutel: string, woordenboek: Woordenboek, taal: Taal): string {
  const vertaling = woordenboek[sleutel];
  if (vertaling === undefined) throw new Error(`Vertaling "${sleutel}" ontbreekt in ${taal.code}.json.`);
  return vertaling;
}

function zoekTaaleigenschap(naam: string, taal: Taal): string {
  const eigenschap = TAALEIGENSCHAPPEN.find((kandidaat) => kandidaat === naam);
  if (!eigenschap) throw new Error(`Onbekende taaleigenschap {{taal:${naam}}}.`);
  return taal[eigenschap];
}

function zoekPaginaEigenschap(naam: string, pagina: Pagina): string {
  if (!(naam in pagina)) throw new Error(`Onbekende pagina-eigenschap {{pagina:${naam}}}.`);
  return pagina[naam as keyof Pagina];
}
