/** De pagina's van de portfolio, en wat er per pagina verschilt in de gedeelde kop (html/delen/kop.html). */

export interface Pagina {
  /** Naam van het sjabloon in html/sjablonen/ en van het HTML-bestand. */
  naam: string;
  /** Pad van de pagina achter het taaladres, zoals in canonical, og:url en sitemap ('' = startpagina). */
  adres: string;
  /** CSS-klasse die de kop even breed maakt als de inhoud van die pagina. */
  container: string;
  /** Waar het logo naartoe gaat. Links zonder .html, zoals in canonical en sitemap (Google ziet zo één adres per pagina). */
  logoLink: string;
  linkProjecten: string;
  linkOverMij: string;
  linkContact: string;
}

export const PAGINAS: readonly Pagina[] = [
  {
    naam: 'index',
    adres: '',
    container: 'shell',
    logoLink: '#boven',
    linkProjecten: 'projecten',
    linkOverMij: '#profiel',
    linkContact: '#contact',
  },
  {
    naam: 'projecten',
    adres: 'projecten',
    container: 'wrap',
    logoLink: './',
    linkProjecten: '#overzicht',
    linkOverMij: './#profiel',
    linkContact: './#contact',
  },
];
