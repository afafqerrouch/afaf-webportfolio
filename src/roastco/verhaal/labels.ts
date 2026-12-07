/** De labels (Grind, Brew, …): niet gescrubd maar afgespeeld als de laatste scène begint. */
import { LABELS_TIJD } from '../config/verhaaltijden.js';
import { wisselLabels } from './verhaaltoestand.js';

const LABELS = { startY: 40, startDraai: -8, duur: 0.7, spreiding: 0.12, versnelling: 'back.out(1.4)' };

export function maakLabelsAnimatie(labels: HTMLElement[]): gsap.core.Timeline {
  return gsap.timeline({ paused: true }).fromTo(
    labels,
    { y: LABELS.startY, rotation: LABELS.startDraai, autoAlpha: 0 },
    {
      y: 0,
      rotation: (_volgnummer: number, label: HTMLElement) => Number(label.dataset.r ?? 0),
      autoAlpha: 1,
      duration: LABELS.duur,
      stagger: LABELS.spreiding,
      ease: LABELS.versnelling,
    },
  );
}

/** Speelt de labels af of terug, maar alleen als de toestand wisselt. */
export function werkLabelsBij(animatie: gsap.core.Timeline, tijd: number): void {
  const isZichtbaar = tijd >= LABELS_TIJD;
  if (!wisselLabels(isZichtbaar)) return;
  if (isZichtbaar) animatie.play();
  else animatie.reverse();
}
