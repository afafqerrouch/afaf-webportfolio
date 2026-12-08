/** De taalknoppen (NL / EN / FR) houden de sectie bij waar je bent, bv. #contact. */
export function startTaalwissel() {
    bewaarSectieInTaallinks();
    addEventListener('hashchange', bewaarSectieInTaallinks);
}
function bewaarSectieInTaallinks() {
    const anker = location.hash;
    const isBestaandeSectie = document.getElementById(anker.slice(1)) !== null;
    document.querySelectorAll('.language-switch a').forEach((link) => {
        const url = new URL(link.href);
        url.hash = isBestaandeSectie ? anker : '';
        link.href = url.href;
    });
}
