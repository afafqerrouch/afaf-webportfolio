/** De taalknoppen (NL / EN / FR) houden de sectie bij waar je bent, bv. #contact. */

export function startTaalwissel(): void {
  bewaarSectieInTaallinks();
  addEventListener('hashchange', bewaarSectieInTaallinks);
}

function bewaarSectieInTaallinks(): void {
  const anker = location.hash;
  const isBestaandeSectie = document.getElementById(anker.slice(1)) !== null;
  document.querySelectorAll<HTMLAnchorElement>('.language-switch a').forEach((link) => {
    const url = new URL(link.href);
    url.hash = isBestaandeSectie ? anker : '';
    link.href = url.href;
  });
}
