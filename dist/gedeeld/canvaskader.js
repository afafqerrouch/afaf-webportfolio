/** Canvasgrootte en de plaats van een beeld op het canvas. */
const MINIMALE_PIXELS = 1;
/** Geeft het canvas evenveel pixels als het vlak op het scherm (scherp op retina). */
export function pasCanvasGrootteAan(canvas, vlak, maxPixeldichtheid) {
    const rechthoek = vlak.getBoundingClientRect();
    const dichtheid = Math.min(devicePixelRatio || 1, maxPixeldichtheid);
    const breedte = Math.max(MINIMALE_PIXELS, Math.round(rechthoek.width * dichtheid));
    const hoogte = Math.max(MINIMALE_PIXELS, Math.round(rechthoek.height * dichtheid));
    if (canvas.width !== breedte)
        canvas.width = breedte;
    if (canvas.height !== hoogte)
        canvas.height = hoogte;
}
/** Berekent waar een beeld komt als het gecentreerd op het canvas staat. */
export function berekenGecentreerdKader(canvas, beeld, passing) {
    const kiesSchaal = passing === 'passend' ? Math.min : Math.max;
    const schaal = kiesSchaal(canvas.width / beeld.naturalWidth, canvas.height / beeld.naturalHeight);
    const breedte = beeld.naturalWidth * schaal;
    const hoogte = beeld.naturalHeight * schaal;
    return { x: (canvas.width - breedte) / 2, y: (canvas.height - hoogte) / 2, breedte, hoogte };
}
