/** De knoppen van het storyboard: welke knop hoort bij welk beeld? */

/** De knop waarvan het beeld (data-frame) het dichtst bij het gekozen beeld ligt. */
export function zoekShotBijBeeld(shots: HTMLButtonElement[], beeld: number): HTMLButtonElement | undefined {
  const afstand = (shot: HTMLButtonElement) => Math.abs(leesBeeldVanShot(shot) - beeld);
  return shots.reduce<HTMLButtonElement | undefined>(
    (beste, shot) => (beste === undefined || afstand(shot) < afstand(beste) ? shot : beste),
    undefined,
  );
}

/** Zet aria-pressed="true" op de juiste knop en "false" op alle andere. */
export function markeerShot(shots: HTMLButtonElement[], beeld: number): void {
  const gekozen = zoekShotBijBeeld(shots, beeld);
  for (const shot of shots) shot.setAttribute('aria-pressed', String(shot === gekozen));
}

export function leesBeeldVanShot(shot: HTMLButtonElement): number {
  return Number(shot.dataset.frame);
}
