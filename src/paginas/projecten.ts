/** Startpunt van de projectenpagina (projecten.html in nl, en en fr). */
import { startDraaiAnimaties } from '../portfolio/draaiing/draaianimaties.js';
import { startReels } from '../portfolio/reels.js';
import { startScrollscene } from '../portfolio/scene/scrollscene.js';
import { startTaalwissel } from '../portfolio/taalwissel.js';

startReels();
document.querySelectorAll<HTMLElement>('[data-sequence]').forEach(startScrollscene);
startTaalwissel();
startDraaiAnimaties();
