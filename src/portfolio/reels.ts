/** De video's in <details class="reel">: pas laden als je ze openklapt, pauzeren als je ze dichtklapt. */

export function startReels(): void {
  document.querySelectorAll<HTMLDetailsElement>('details.reel').forEach(koppelReel);
}

function koppelReel(reel: HTMLDetailsElement): void {
  const film = reel.querySelector('video');
  if (!film) return;
  reel.addEventListener('toggle', () => (reel.open ? laadFilm(film) : film.pause()));
}

function laadFilm(film: HTMLVideoElement): void {
  const isAlGeladen = film.hasAttribute('src');
  if (!isAlGeladen && film.dataset.src) film.src = film.dataset.src;
}
