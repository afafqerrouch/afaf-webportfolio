/** Startpunt van de homepagina (index.html in nl, en en fr). */
import '../gedeeld/gsapglobaal.js'; // eerst: zet gsap en ScrollTrigger klaar
import { startDraaiAnimaties } from '../portfolio/draaiing/draaianimaties.js';
import { startKopieerknop } from '../portfolio/kopieerknop.js';
import { startNavigatiemenu } from '../portfolio/navigatiemenu.js';
import { startTaalwissel } from '../portfolio/taalwissel.js';

startNavigatiemenu();
startTaalwissel();
startDraaiAnimaties();
startKopieerknop();
