'use strict';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 640px)');
const route = document.querySelector('#route');
const stage = route.querySelector('.stage');
const chapters = [...route.querySelectorAll('.chapter')];
const images = [...route.querySelectorAll('.photos img')];
const copies = chapters.map(chapter => chapter.querySelector('.copy'));
const actions = copies.map(copy => [...copy.querySelectorAll('a')]);
const indicator = route.querySelector('.position');
const links = [...document.querySelectorAll('.top nav a')];
const desktop = [74, 26, 74, 26];
const mobile = [74, 26, 74, 26];
const poses = [0, 1, 0, 1];
const colors = ['#594b87', '#783d51', '#345e78', '#4b4575'];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = x => { x = clamp(x, 0, 1); return x*x*(3-2*x); };
let stops = [], centers = [], wanted = 0, actual = 0, running = 0, measured = 0, shown = -1;
function measure() {
  measured = 0;
  const header = document.querySelector('.top').offsetHeight;
  const boxes = chapters.map(chapter => chapter.getBoundingClientRect());
  stops = boxes.map(box => box.top + scrollY - header);
  centers = boxes.map(box => box.top + scrollY + box.height * .5);
  update();
}
function update() {
  if (reduced.matches || stops.length === 0) return;
  const y = scrollY;
  const i = Math.max(0, stops.findLastIndex(stop => stop <= y));
  wanted = i === stops.length - 1 ? i : i + clamp((y-stops[i]) / Math.max(1,stops[i+1]-stops[i]),0,1);
  if (!running) running = requestAnimationFrame(tick);
}
function tick() {
  running = 0;
  if (reduced.matches) return;
  actual += (wanted-actual)*.22;
  if (Math.abs(wanted-actual) < .001) actual = wanted;
  draw(actual);
  if (actual !== wanted) running = requestAnimationFrame(tick);
}
function draw(value) {
  const idx = Math.floor(value), next = Math.min(idx+1, chapters.length-1);
  const fraction = value - idx;
  // Hold each composition long enough to read, then ease the portrait to the next side.
  const ease = smooth((fraction-.12)/.76);
  const placement = compact.matches ? mobile : desktop;
  const x = placement[idx] + (placement[next]-placement[idx])*ease;
  // Both columns share one eased value; the text always travels opposite the portrait.
  const textShift = (74-x) / 48 * 100;
  const box = stage.getBoundingClientRect();
  const stageY = scrollY + box.top + box.height * .5;
  const incoming = idx !== next && fraction >= .5;
  const active = incoming ? next : idx;
  // Switch headings near the crossover, instead of overlaying both on the photo.
  const textAlpha = idx === next ? 1 : incoming
    ? smooth((fraction - .55) / .16)
    : 1 - smooth((fraction - .26) / .19);
  copies.forEach((copy, k) => {
    const on = active === k;
    copy.style.setProperty('--copy-x', textShift.toFixed(2)+'%');
    copy.style.setProperty('--copy-y', (stageY-centers[k]).toFixed(2)+'px');
    copy.style.setProperty('--copy-opacity', on ? textAlpha.toFixed(3) : '0');
    copy.toggleAttribute('data-on', on);
  });
    stage.style.setProperty('--x', x.toFixed(2)+'%');
  stage.style.setProperty('--travel', (value/(chapters.length-1)).toFixed(3));
  const cross = smooth((fraction-.40)/.20);
  const from = poses[idx], to = poses[next];
  images[0].style.opacity = from === to ? (from === 0 ? '1' : '0') : '1';
  images[1].style.opacity = from === to ? (from === 1 ? '1' : '0') : String(to === 1 ? cross : 1 - cross);
  const current = fraction < .5 ? idx : next;
  if (current !== shown) {
    shown = current;
    actions.forEach((group,k)=>group.forEach(link=>link.tabIndex=k===current?0:-1));
    stage.style.setProperty('--glow', colors[current]);
    indicator.textContent = chapters[current].dataset.name;
  }
  links.forEach(link => {
    const currentId = chapters[current].id;
    const atProfile = scrollY >= stops[0] - 12 && (link.hash === '#'+currentId || (link.hash === '#profiel' && current > 0));
    if (atProfile) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
function setup() {
  document.body.classList.toggle('enhanced', !reduced.matches);
  if (!reduced.matches) { shown = -1; measure(); actual = wanted; draw(actual); }
  else actions.flat().forEach(link=>link.removeAttribute('tabindex'));
}
addEventListener('scroll', update, {passive:true});
addEventListener('resize', () => {if (!measured) measured=requestAnimationFrame(measure);},{passive:true});
reduced.addEventListener('change', setup);
setup();
