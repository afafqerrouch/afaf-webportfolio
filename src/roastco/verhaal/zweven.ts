/** De boon zweeft zacht zolang je helemaal bovenaan staat. */
import { BEGINTIJD, ZWEEFMARGE } from '../config/verhaaltijden.js';
import { wisselZweven } from './verhaaltoestand.js';

const ZWEVEN = { y: -14, draai: 1.2, duur: 2.4 };
const LANDEN_DUUR = 0.5;
const EINDELOOS = -1;

export function startZweven(element: HTMLElement): gsap.core.Tween {
  return gsap.to(element, {
    y: ZWEVEN.y,
    rotation: ZWEVEN.draai,
    duration: ZWEVEN.duur,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: EINDELOOS,
  });
}

export function werkZwevenBij(animatie: gsap.core.Tween, element: HTMLElement, tijd: number): void {
  const moetZweven = tijd <= BEGINTIJD + ZWEEFMARGE;
  if (!wisselZweven(moetZweven)) return;
  if (moetZweven) {
    animatie.play();
    return;
  }
  animatie.pause();
  gsap.to(element, { y: 0, rotation: 0, duration: LANDEN_DUUR, ease: 'power2.out' });
}
