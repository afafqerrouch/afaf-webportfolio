/** Zoekt de HTML-onderdelen van het scrollverhaal. */
export function zoekVerhaalOnderdelen() {
    const verhaal = document.querySelector('.story');
    const podium = verhaal?.querySelector('.story-stage');
    const beeldvlak = verhaal?.querySelector('.story-visual');
    const zweefelement = verhaal?.querySelector('.story-float');
    const canvas = verhaal?.querySelector('.story-canvas');
    const tekenblad = canvas?.getContext('2d');
    if (!verhaal || !podium || !beeldvlak || !zweefelement || !canvas || !tekenblad)
        return null;
    const panelen = [...verhaal.querySelectorAll('.story-panel')];
    const labels = [...verhaal.querySelectorAll('.story-label')];
    const stippen = [...verhaal.querySelectorAll('.story-dots li')];
    return { verhaal, podium, beeldvlak, zweefelement, canvas, tekenblad, panelen, labels, stippen };
}
/** Zoekt het paneel met data-id="…". */
export function zoekPaneel(onderdelen, id) {
    return onderdelen.panelen.find((paneel) => paneel.dataset.id === String(id));
}
