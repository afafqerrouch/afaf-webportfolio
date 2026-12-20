import type { SkillBlock } from '../types/skill';

// De vier kaarten in de sectie "Skills". colSpan bepaalt de breedte in het raster.
export const skillBlocks: SkillBlock[] = [
  {
    title: 'FRONTEND',
    badge: 'DE BASIS',
    stat: 'RESPONSIVE',
    description:
      "Pagina's opgebouwd uit herbruikbare componenten, met types die fouten tonen voor de pagina opent en opmaak rechtstreeks bij het element.",
    items: ['HTML & CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
    colSpan: 'lg:col-span-7',
  },
  {
    title: 'BEWEGING & INTERACTIE',
    badge: 'MOTION',
    stat: 'SCROLLGESTUURD',
    description:
      'Animaties die het tempo van de scroll volgen, met een stilstaande versie voor wie minder beweging wil.',
    items: ['GSAP', 'ScrollTrigger', 'Lenis', 'Canvas'],
    colSpan: 'lg:col-span-5',
  },
  {
    title: 'DATA',
    badge: 'DATABANK',
    stat: 'POSTGRESQL',
    description:
      'Gegevens opvragen en bewaren in een databank, met gebruikersaccounts achter de interface.',
    items: ['SQL', 'PostgreSQL', 'Supabase'],
    colSpan: 'lg:col-span-5',
  },
  {
    title: 'WERKWIJZE',
    badge: 'VERSIEBEHEER',
    stat: 'STAP VOOR STAP',
    description:
      'Elke werkende stap bewaard als herstelpunt, en online gezet via GitHub Pages.',
    items: ['Git', 'GitHub', 'Vite'],
    colSpan: 'lg:col-span-7',
  },
];
