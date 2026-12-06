'use strict';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const assetRoot = new URL('assets/', document.currentScript.src);
const file = (directory, i) => new URL(directory + '/' + String(i).padStart(2, '0') + '.webp', assetRoot).href;
document.querySelectorAll('details.reel').forEach(section => {
  const film = section.querySelector('video');
  section.addEventListener('toggle', () => {
    if (section.open && !film.getAttribute('src')) film.src = film.dataset.src;
    if (!section.open) film.pause();
  });
});
document.querySelectorAll('[data-sequence]').forEach(section => {
  const canvas = section.querySelector('canvas'), ctx = canvas.getContext('2d', {alpha: true});
  if (!ctx) return;
  const count = Number(section.dataset.count), directory = section.dataset.path;
  const poster = section.querySelector('.poster'), pin = section.querySelector('.pin');
  const range = section.querySelector('input'), counter = section.querySelector('.counter');
  const portrait = section.hasAttribute('data-loop');
  const storyboard = section.querySelector('.storyboard');
  const shots = [...section.querySelectorAll('.shot')];
  let highlighted;
  const cache = new Map(), pending = new Set(), failed = new Set();
  let selected = 0, target = 0, position = 0, queued = 0, running = 0, near = false, manual = false, last = -1;
  const number = i => String(i).padStart(2,'0');
  function load(i, priority = 'low') {
    if (i < 0 || i >= count || cache.has(i) || pending.has(i) || failed.has(i)) return;
    if (portrait && i === count - 1) i = 0;
    if (cache.has(i) || pending.has(i)) return;
    pending.add(i);
    const image = new Image();
    image.fetchPriority = priority;
    image.onload = () => {pending.delete(i); cache.set(i, image); draw();};
    image.onerror = () => {pending.delete(i); failed.add(i);};
    image.src = file(directory, i);
  }
  function draw() {
    const index = portrait && selected === count - 1 ? 0 : selected;
    load(index, 'high');
    const snap = cache.has(index) ? index : [...cache.keys()].reduce((best, i) =>
      best < 0 || Math.abs(i-index)<Math.abs(best-index) ? i : best,-1);
    if (snap < 0 || snap === last) return;
    // Show exact frames when available; the closest loaded image keeps fast scrolling responsive.
    canvas.hidden = false;
    const rect = poster.parentElement.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 1.65);
    const w = Math.max(1, Math.round(rect.width*dpr)), h = Math.max(1, Math.round(rect.height*dpr));
    if (canvas.width !== w || canvas.height !== h) {canvas.width = w; canvas.height = h;}
    const img = cache.get(snap);
    const ratio = (portrait ? Math.min : Math.max)(w/img.naturalWidth,h/img.naturalHeight);
    const dw = img.naturalWidth*ratio, dh = img.naturalHeight*ratio;
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh);
    last = snap;
    poster.style.opacity = '0';
  }
  function show(i) {
    selected = clamp(Math.round(i), 0, count - 1);
    range.value = String(selected);
    counter.textContent = number(selected + 1) + ' / ' + number(count);
    if (shots.length) {
      const match = shots.reduce((best, shot) =>
        Math.abs(Number(shot.dataset.frame)-selected) < Math.abs(Number(best.dataset.frame)-selected) ? shot : best);
      if (highlighted !== match) {
        highlighted?.setAttribute('aria-pressed','false');
        match.setAttribute('aria-pressed','true');
        highlighted = match;
      }
    }
    draw();
    if (!reduced.matches) {
      for (const step of [1,-1,2,-2]) load(selected+step);
    }
  }
  function tick() {
    running = 0;
    if (manual || reduced.matches) return;
    position += (target - position) * .28;
    if (Math.abs(target-position) < .045) position = target;
    show(position);
    if (position !== target) running = requestAnimationFrame(tick);
  }
  function progress() {
    queued = 0;
    if (reduced.matches || !near) return;
    const available = section.offsetHeight - pin.offsetHeight;
    if (available <= 0) return;
    const documentTop = section.getBoundingClientRect().top + scrollY;
    manual = false;
    target = clamp((scrollY-documentTop)/available,0,1)*(count-1);
    if (!running) running = requestAnimationFrame(tick);
  }
  const queueProgress = () => {if (!queued) queued = requestAnimationFrame(progress);};
  range.hidden = false;
  if (storyboard) storyboard.hidden = false;
  shots.forEach(shot => shot.addEventListener('click', () => {
    manual = true;
    target = position = Number(shot.dataset.frame);
    show(position);
  }));
  range.addEventListener('input', () => {manual = true; target=position=Number(range.value); show(position);});
  const first = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    if (!near || reduced.matches) return;
    load(0);
    if (portrait) for (let i=1;i<count-1;i++) load(i);
    queueProgress();
  },{rootMargin:'320px 0px'});
  first.observe(section);
  addEventListener('scroll', queueProgress, {passive:true});
  new ResizeObserver(() => {last=-1; if (cache.size) draw(); if (!manual) queueProgress();}).observe(poster.parentElement);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      manual = true; target=position=0; selected=0; last=-1; range.value='0';
      counter.textContent = '01 / ' + number(count);
      highlighted?.setAttribute('aria-pressed','false');
      shots[0]?.setAttribute('aria-pressed','true');
      highlighted = shots[0];
      canvas.hidden=true; poster.style.opacity='1';
    } else queueProgress();
  });
});
