import type { Project } from '../types/project';

// De projecten in de stapelkaarten. Een project toevoegen = een object toevoegen.
export const projects: Project[] = [
  {
    number: '01',
    title: 'MELT.',
    category: 'INTERACTIEF WEBCONCEPT',
    description:
      'Een digitaal merkconcept waarin scrollen het verhaal stuurt, van cacaoboon tot chocolade. De bezoeker bepaalt zelf het tempo.',
    url: '/melt/index.html',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Lenis', 'Canvas', 'WebP'],
    metrics: [
      { label: 'TYPE', value: 'Interactief webconcept' },
      { label: 'BEWEGING', value: '336 beelden op canvas' },
      { label: 'TOEGANKELIJK', value: 'Stilstaand beeld mogelijk' },
    ],
  },
  {
    number: '02',
    title: 'Le Grand Chic',
    category: 'FRONTEND / MOTIONPROTOTYPE',
    description:
      'Een Franstalig prototype voor een cursus patroontekenen, met zes modules en een 3D-canvas voor de patroonboeken. Elke module heeft een eigen accentkleur.',
    url: '/le-grand-chic/index.html',
    linkLabel: 'BEKIJK PROTOTYPE',
    tech: ['HTML', 'CSS', 'Three.js', 'GSAP'],
    metrics: [
      { label: 'TYPE', value: 'Motionprototype' },
      { label: 'TAAL', value: 'Frans' },
      { label: 'STATUS', value: 'Prototype' },
    ],
  },
  {
    number: '03',
    title: 'Maandbalans',
    category: 'WEBAPP / TEAMPROJECT SYNTRA WEST',
    description:
      'Een persoonlijke budgetplanner die toont wat je per maand uitgeeft en hoeveel ruimte er per categorie overblijft. De app waarschuwt vanaf 80% van een budget.',
    url: 'https://afafqerrouch.github.io/maandbalans-v2/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'PostgreSQL'],
    metrics: [
      { label: 'TYPE', value: 'Webapp' },
      { label: 'TEAM', value: 'Samen met Jens' },
      { label: 'FUNCTIE', value: 'Zoeken en filteren' },
    ],
  },
  {
    number: '04',
    title: 'Dream Garden',
    category: 'MOTIONSTUDIE / INTERACTIEF LOOKBOOK',
    description:
      'Een studie voor HIJOY over bladeren door een modecollectie met de scroll. Het lookbook blijft staan terwijl de beeldlagen schuiven en zoomen; een bloem met een oog vormt de overgang.',
    url: '/dream-garden/index3.html',
    linkLabel: 'BEKIJK DEMO',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Tailwind CSS'],
    metrics: [
      { label: 'TYPE', value: 'Motionstudie' },
      { label: 'INHOUD', value: 'Drie looks' },
      { label: 'BEWEGING', value: 'Lagen schuiven en zoomen' },
    ],
  },
  {
    number: '05',
    title: 'Roast & Co.',
    category: 'FRONTEND / SCHOOLPROJECT',
    description:
      'Een interactieve website voor een fictieve koffiebar in Gent. De intro volgt het verhaal van boon tot kopje, daarna blader je door het menu per categorie.',
    url: '/roast-co/index.html',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP ScrollTrigger', 'Lenis', 'Tailwind CSS'],
    metrics: [
      { label: 'TYPE', value: 'Schoolproject' },
      { label: 'BEWEGING', value: 'Scrollgestuurd canvas' },
      { label: 'INHOUD', value: 'Menu per categorie' },
    ],
  },
  {
    number: '06',
    title: 'Tamarind',
    category: 'FRONTEND / SCROLLANIMATIE',
    description:
      'Een website voor Tamarind, een wok & noodle bar. De hero vertelt in drie stappen hoe een pad thai ontstaat: de worp, de ingrediëntendans en het meesterwerk. Daarna volgen de kaart, reserveren en contact.',
    url: 'https://syntrawestcloud.be/fullstack/2026/afaf/spaghetti/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Lenis', 'Canvas'],
    metrics: [
      { label: 'TYPE', value: 'Website' },
      { label: 'BEWEGING', value: 'Scrollgestuurd canvas' },
      { label: 'INHOUD', value: 'Kaart en reserveren' },
    ],
  },
  {
    number: '07',
    title: 'Velaro Aurea GTS',
    category: 'CONCEPTSITE / LEERPROJECT',
    description:
      'Een productsite voor een fictieve sportieve SUV. Je draait de wagen 360 graden rond, wisselt tussen drie rijmodi, start een 0–100-animatie en stelt kleur en pakketten zelf samen.',
    url: 'https://syntrawestcloud.be/fullstack/2026/afaf/velaro/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'SplitText', 'Lenis', 'Blender'],
    metrics: [
      { label: 'TYPE', value: 'Leerproject' },
      { label: 'INTERACTIE', value: '360° en configurator' },
      { label: 'BEELD', value: 'Gerenderd in Blender' },
    ],
  },
];
