/**
 * Lenis uit npm, in plaats van van het CDN (zelfde idee als gsapglobaal.ts).
 * De rest van de code gebruikt Lenis als globale klasse, daarom zet dit bestand ze op window.
 * Importeer het in het startpunt, vóór de code die Lenis gebruikt.
 */
import Lenis from 'lenis';

Object.assign(window, { Lenis });
