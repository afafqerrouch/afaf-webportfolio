/** Startpunt van de Roast & Co-pagina (roast-co/index.html). */
import '../gedeeld/gsapglobaal.js'; // eerst: de rest gebruikt de globale gsap en ScrollTrigger
import '../gedeeld/lenisglobaal.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css'; // iconen uit npm: Vite zet ze in de eigen bundel
import { startDemoformulieren } from '../roastco/formulieren/demoformulieren.js';
import { startMenutabs } from '../roastco/menu/menutabs.js';
import { startMobielMenu } from '../roastco/navigatie/mobielmenu.js';
import { zetPortfoliolinkInJuisteTaal } from '../roastco/navigatie/portfoliolink.js';
import { startVerhaal } from '../roastco/verhaal/verhaalstart.js';

zetPortfoliolinkInJuisteTaal();
startMobielMenu();
startMenutabs();
startDemoformulieren();
startVerhaal();
