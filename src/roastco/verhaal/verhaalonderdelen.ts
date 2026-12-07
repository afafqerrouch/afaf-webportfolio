/** Zoekt de HTML-onderdelen van het scrollverhaal. */

export interface VerhaalOnderdelen {
  verhaal: HTMLElement;
  podium: HTMLElement;
  /** Het vlak met canvas en boon; schuift in de hero opzij. */
  beeldvlak: HTMLElement;
  zweefelement: HTMLElement;
  canvas: HTMLCanvasElement;
  tekenblad: CanvasRenderingContext2D;
  panelen: HTMLElement[];
  labels: HTMLElement[];
  stippen: HTMLElement[];
}

export function zoekVerhaalOnderdelen(): VerhaalOnderdelen | null {
  const verhaal = document.querySelector<HTMLElement>('.story');
  const podium = verhaal?.querySelector<HTMLElement>('.story-stage');
  const beeldvlak = verhaal?.querySelector<HTMLElement>('.story-visual');
  const zweefelement = verhaal?.querySelector<HTMLElement>('.story-float');
  const canvas = verhaal?.querySelector<HTMLCanvasElement>('.story-canvas');
  const tekenblad = canvas?.getContext('2d');
  if (!verhaal || !podium || !beeldvlak || !zweefelement || !canvas || !tekenblad) return null;
  const panelen = [...verhaal.querySelectorAll<HTMLElement>('.story-panel')];
  const labels = [...verhaal.querySelectorAll<HTMLElement>('.story-label')];
  const stippen = [...verhaal.querySelectorAll<HTMLElement>('.story-dots li')];
  return { verhaal, podium, beeldvlak, zweefelement, canvas, tekenblad, panelen, labels, stippen };
}

/** Zoekt het paneel met data-id="…". */
export function zoekPaneel(onderdelen: VerhaalOnderdelen, id: number): HTMLElement | undefined {
  return onderdelen.panelen.find((paneel) => paneel.dataset.id === String(id));
}
