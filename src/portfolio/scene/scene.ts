/** Stelt een scène samen: de HTML-onderdelen, de instellingen, de toestand en de beelden. */
import type { SceneInstellingen } from './beeldnummer.js';
import { maakBeeldvoorraad, type Beeldvoorraad } from './beeldvoorraad.js';
import { maakToestand, type SceneToestand } from './scenetoestand.js';

export interface SceneOnderdelen {
  sectie: HTMLElement;
  pin: HTMLElement;
  /** Het vlak waarin poster en canvas staan. */
  vlak: HTMLElement;
  poster: HTMLImageElement;
  canvas: HTMLCanvasElement;
  tekenblad: CanvasRenderingContext2D;
  schuif: HTMLInputElement;
  teller: HTMLElement;
  storyboard: HTMLElement | null;
  shots: HTMLButtonElement[];
}

export interface Scene {
  onderdelen: SceneOnderdelen;
  instellingen: SceneInstellingen;
  toestand: SceneToestand;
  voorraad: Beeldvoorraad;
}

/** Geeft null als de HTML niet compleet is: dan blijft de stilstaande poster staan. */
export function maakScene(sectie: HTMLElement, bijNieuwBeeld: (scene: Scene) => void): Scene | null {
  const onderdelen = zoekOnderdelen(sectie);
  if (!onderdelen) return null;
  const instellingen = leesInstellingen(sectie);
  const scene: Scene = {
    onderdelen,
    instellingen,
    toestand: maakToestand(),
    voorraad: maakBeeldvoorraad(instellingen, () => bijNieuwBeeld(scene)),
  };
  return scene;
}

function zoekOnderdelen(sectie: HTMLElement): SceneOnderdelen | null {
  const canvas = sectie.querySelector('canvas');
  const tekenblad = canvas?.getContext('2d', { alpha: true });
  const poster = sectie.querySelector<HTMLImageElement>('.poster');
  const pin = sectie.querySelector<HTMLElement>('.pin');
  const schuif = sectie.querySelector('input');
  const teller = sectie.querySelector<HTMLElement>('.counter');
  const vlak = poster?.parentElement;
  if (!canvas || !tekenblad || !poster || !vlak || !pin || !schuif || !teller) return null;
  const storyboard = sectie.querySelector<HTMLElement>('.storyboard');
  const shots = [...sectie.querySelectorAll<HTMLButtonElement>('.shot')];
  return { sectie, pin, vlak, poster, canvas, tekenblad, schuif, teller, storyboard, shots };
}

function leesInstellingen(sectie: HTMLElement): SceneInstellingen {
  return {
    aantal: Number(sectie.dataset.count),
    map: sectie.dataset.path ?? '',
    isLus: sectie.hasAttribute('data-loop'),
  };
}
