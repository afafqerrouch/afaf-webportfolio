/** Laadt de frames: eerst het allereerste, de rest pas als de bezoeker iets doet. */
import { FRAMEMAP, FRAMEREEKSEN, FRAMES_VERSIE, type Framereeks } from '../config/framereeksen.js';
import { bewaarFrame, heeftFrame } from './framevoorraad.js';
import { wachtOpInteractie } from './interactiewacht.js';
import { maakLaadwachtrij, type Laadopdracht } from './laadvolgorde.js';

const CIJFERS_IN_FRAMENUMMER = 4;
/** Hoeveel frames tegelijk mogen laden. */
const AANTAL_LAADWERKERS = 6;

export async function laadAlleFrames(bijNieuwFrame: () => void): Promise<void> {
  const eersteReeks = FRAMEREEKSEN[0];
  await laadFrame(eersteReeks, 0, bijNieuwFrame, 'high'); // de boon in de hero
  wachtOpInteractie(() => void laadWachtrij(maakLaadwachtrij(FRAMEREEKSEN), bijNieuwFrame));
}

export function maakFrameUrl(reeks: Framereeks, nummer: number): string {
  const bestandsnummer = String(nummer).padStart(CIJFERS_IN_FRAMENUMMER, '0');
  return `${FRAMEMAP}/${reeks.map}/frame_${bestandsnummer}.webp?v=${FRAMES_VERSIE}`;
}

function laadFrame(
  reeks: Framereeks,
  nummer: number,
  bijNieuwFrame: () => void,
  prioriteit: HTMLImageElement['fetchPriority'] = 'auto',
): Promise<void> {
  if (heeftFrame(reeks, nummer)) return Promise.resolve();
  return new Promise((klaar) => {
    const beeld = new Image();
    beeld.decoding = 'async';
    beeld.fetchPriority = prioriteit;
    beeld.onload = () => {
      bewaarFrame(reeks, nummer, beeld);
      bijNieuwFrame();
      klaar();
    };
    beeld.onerror = () => {
      console.error('Frame niet gevonden:', beeld.src);
      klaar();
    };
    beeld.src = maakFrameUrl(reeks, nummer);
  });
}

/** Een paar "werkers" nemen om de beurt de volgende opdracht uit de wachtrij. */
async function laadWachtrij(wachtrij: Laadopdracht[], bijNieuwFrame: () => void): Promise<void> {
  const werker = async () => {
    for (let opdracht = wachtrij.shift(); opdracht; opdracht = wachtrij.shift()) {
      await laadFrame(opdracht.reeks, opdracht.nummer, bijNieuwFrame);
    }
  };
  await Promise.all(Array.from({ length: AANTAL_LAADWERKERS }, werker));
}
