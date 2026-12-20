import type { TimelineItem } from '../types/timelineItem';

// De stappen in de tijdlijn, nieuwste eerst. Een stap toevoegen = een object toevoegen.
export const timeline: TimelineItem[] = [
  {
    id: '01',
    year: 'SEPT 2026 - NU',
    title: 'FULL STACK DEVELOPER',
    organization: 'SYNTRA WEST',
    description:
      'Opleiding met focus op frontend en interactie: HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS en SQL.',
  },
  {
    id: '02',
    year: '2026',
    title: 'TEAMPROJECT MAANDBALANS',
    organization: 'SYNTRA WEST, SAMEN MET JENS',
    description:
      'Een budgetplanner gebouwd als praktijkopdracht, met gebruikersaccounts en een databank achter de interface.',
  },
  {
    id: '03',
    year: '2026',
    title: 'EIGEN PORTFOLIO ONLINE',
    organization: 'AFAFTECH.BE',
    description:
      'Mijn eigen portfolio, gebouwd met React, TypeScript en Tailwind CSS en online gezet via GitHub Pages.',
  },
];
