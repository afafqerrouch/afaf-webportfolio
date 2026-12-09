/**
 * GSAP en ScrollTrigger uit npm, in plaats van van het CDN.
 * Ze komen zo mee in de eigen bundel: geen extra server om te contacteren (sneller, en geen
 * integrity-hash nodig). De rest van de code gebruikt ze als globale gsap en ScrollTrigger,
 * daarom zet dit bestand ze op window. Importeer het als eerste in een startpunt.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

Object.assign(window, { gsap, ScrollTrigger });
