/** De talen van de site en waar hun pagina's komen. */

export interface Taal {
  /** Korte code, zoals in lang="…" op de taalknoppen en in html/vertalingen/<code>.json. */
  code: string;
  /** Waarde voor <html lang="…">. */
  htmlLang: string;
  /** Map waarin de pagina's van deze taal komen ('' = hoofdmap). */
  map: string;
  /** Pad van die map terug naar de hoofdmap (voor assets/, style.css, dist/ …). */
  pad: string;
  /** Wordt achter de link naar Roast & Co gezet, zodat "Back to portfolio" de taal kent. */
  roastcoParameter: string;
}

export const TALEN: readonly Taal[] = [
  { code: 'nl', htmlLang: 'nl-BE', map: '', pad: '', roastcoParameter: '' },
  { code: 'en', htmlLang: 'en', map: 'en/', pad: '../', roastcoParameter: '?lang=en' },
  { code: 'fr', htmlLang: 'fr', map: 'fr/', pad: '../', roastcoParameter: '?lang=fr' },
];

/** Elk sjabloon in html/sjablonen/ wordt één pagina per taal. */
export const PAGINAS = ['index', 'projecten'] as const;
