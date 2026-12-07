/** Startpunt van de Roast & Co-pagina (roast-co/index.html). */
import { startMenutabs } from '../roastco/menu/menutabs.js';
import { startMobielMenu } from '../roastco/navigatie/mobielmenu.js';
import { zetPortfoliolinkInJuisteTaal } from '../roastco/navigatie/portfoliolink.js';
import { startVerhaal } from '../roastco/verhaal/verhaalstart.js';

zetPortfoliolinkInJuisteTaal();
startMobielMenu();
startMenutabs();
startVerhaal();
