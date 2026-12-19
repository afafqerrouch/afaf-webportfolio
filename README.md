# Afaf Qerrouech — webportfolio

Site in drie talen (nl, en, fr) met de demo Roast & Co, op **https://afaftech.be**.
Gebouwd met **Vite** en **TypeScript**, gepubliceerd via GitHub Pages.

## Werken aan de site

```bash
npm install        # eenmalig
npm run dev        # ontwikkelserver met live herladen → http://localhost:5173
npm run build      # pagina's maken, alles controleren en de site bouwen in dist/
npm run preview    # de gebouwde site (dist/) lokaal bekijken
npm run check      # alleen de TypeScript controleren
```

**Publiceren:** push naar `main`. GitHub Actions (`.github/workflows/publiceer.yml`) voert
`npm run build` uit en zet `dist/` online. Je commit `dist/` dus níét.
Eenmalig nodig: *Settings → Pages → Source: GitHub Actions*.

Pas je iets aan in `html/` terwijl `npm run dev` loopt? Voer dan `npm run build:html` uit
(of herstart `npm run dev`) om de pagina's opnieuw te maken.

## Een blogpost schrijven (alleen Nederlands)

1. Kopieer `inhoud/blog/_sjabloon.md` en noem de kopie `JJJJ-MM-DD-korte-naam.md`,
   bv. `inhoud/blog/2026-12-10-sql-joins.md` (kleine letters, cijfers en `-`, geen spaties).
2. Vul bovenaan `titel`, `samenvatting` en `tags` in, en schrijf je tekst eronder (Markdown).
3. Bekijken: `npm run dev` → http://localhost:5173/blog/
4. Online zetten: `git add .` → `git commit -m "Blog: sql joins"` → `git push`. Na ± 2 minuten staat het op afaftech.be/blog.

De datum komt uit de bestandsnaam. Bestanden die met `_` beginnen, worden niet gepubliceerd (handig voor concepten).
De blog verschijnt vanzelf in de lijst, in de sitemap voor Google en krijgt gegevens voor Google (BlogPosting).

## Mappen

```
inhoud/blog/       je blogposts als .md-bestanden (zie hierboven)
html/
  sjablonen/       opbouw van index.html en projecten.html (één keer, voor alle talen),
                   en blog-overzicht.html / blog-post.html
  delen/           stukken die op meer pagina's staan: kop.html (logo, menu, talen),
                   meta.html (CSP-beveiliging, canonical, deelbeeld voor sociale media),
                   persoon.html (gegevens voor Google over wie je bent; alleen op de startpagina),
                   blog-kop.html (kop van de blog, zonder taalknoppen)
  vertalingen/     nl.json, en.json, fr.json: de teksten per taal (zelfde sleutels)
bouw/              generator: maakt uit html/ en inhoud/blog/ de pagina's index.html, en/…, fr/…, blog/… en public/sitemap.xml
                   (die gemaakte bestanden commit je niet)
src/               alle TypeScript
  paginas/         startpunt per pagina: home.ts, projecten.ts, roastco.ts
  gedeeld/         hulpjes voor meerdere pagina's
  portfolio/       draai-animaties, MELT-scrollscène, reels, taalwissel
  roastco/         scrollverhaal, frames, navigatie en menu van Roast & Co
css/
  paginas/         één ingang per pagina, importeert de rest in de juiste volgorde
  gedeeld.css      kleuren en maten die op beide pagina's terugkomen
  home.css · projecten.css · projecten-extra.css · navigatie.css
roast-co/          de demo (index.html + css/app.css, gebouwd door Tailwind)
public/            gaat ongewijzigd mee naar de site: beelden, frames, lettertypes, CNAME,
                   404.html (eigen foutpagina) en robots.txt
vite.config.ts     welke pagina's Vite bouwt
```

Plaatshouders in een sjabloon: `{{t:sleutel}}` (tekst), `{{pad}}` (pad naar de hoofdmap),
`{{site}}` (https://afaftech.be, ingesteld in `bouw/site.ts`), `{{taal:htmlLang}}`,
`{{huidig:nl}}` (markeert de actieve taalknop), `{{deel:kop}}` (voegt html/delen/kop.html in) en
`{{pagina:linkOverMij}}` enz. (wat per pagina verschilt, ingesteld in `bouw/paginas.ts`).

Beelden in `public/` gebruik je met een pad vanaf de hoofdmap, bv. `/assets/melt/00.webp`.

## Afspraken (clean code)

1. Eén bestand = één taak; de bestandsnaam zegt die taak.
2. Eén functie = één taak, maximaal ± 25 regels.
3. Functies beginnen met een werkwoord, booleans met is/heeft/mag.
4. Geen magische getallen: vaste waarden krijgen een naam (in TypeScript een constante, in CSS een variabele in `:root`).
5. DRY: één regel staat op één plaats.
6. HTML: herhaalde elementen hebben een `data-id`.
7. Gedeelde toestand pas je alleen aan via de functies in `*toestand.ts` / `*voorraad.ts`.

## Beveiliging

- Geen enkele pagina laadt scripts, stijlen of lettertypes van buiten. GSAP, Lenis en Bootstrap Icons komen uit npm
  (`src/gedeeld/gsapglobaal.ts`, `src/gedeeld/lenisglobaal.ts`, de import in `src/paginas/roastco.ts`) en zitten in de eigen bundel.
- De Content-Security-Policy (CSP) laat alleen eigen bestanden toe. Ze staat op twee plaatsen: `html/delen/meta.html`
  (portfolio en blog) en bovenaan `roast-co/index.html` (de demo). Pas je de ene aan, pas dan ook de andere aan.
  Voeg je een externe dienst toe (bv. een formulier of video van YouTube), zet dat adres dan ook in de CSP.
- De formulieren van Roast & Co versturen niets (`src/roastco/formulieren/demoformulieren.ts`): ze tonen alleen een demo-melding.
- `.github/dependabot.yml` controleert elke week de pakketten en maakt een pull request bij een nieuwe versie.
  Zelf controleren kan met `npm audit`.
