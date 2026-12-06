(() => {
  'use strict';

  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const motions = {
    left: { rotationY: -53, rotationZ: -9, xPercent: -4, yPercent: 6, origin: '10% 62%' },
    right: { rotationY: 51, rotationZ: 10, xPercent: 4, yPercent: 6, origin: '92% 63%' },
    hinge: { rotationX: 43, rotationZ: -6, yPercent: 8, origin: '50% 95%' },
    title: { rotationX: -31, rotationZ: -3, yPercent: 10, origin: '1% 88%' },
    'type-left': { rotationY: -30, rotationZ: -6, yPercent: 9, origin: '0% 95%' },
    'type-right': { rotationY: 32, rotationZ: 5, yPercent: 8, origin: '5% 90%' },
    dream: { rotationY: 56, rotationZ: -8, xPercent: 3, yPercent: 7, origin: '90% 62%' }
  };

  const media = gsap.matchMedia();
  media.add({
    wide: '(min-width: 761px)',
    compact: '(max-width: 760px)',
    reduce: '(prefers-reduced-motion: reduce)'
  }, ({ conditions }) => {
    if (conditions.reduce) return;
    const intensity = conditions.wide ? 1 : 0.5;
    const plate = document.querySelector('[data-hero-turn]');
    const intro = document.querySelector('[data-hero-copy]');

    if (plate && intro) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(plate, { rotationY: -60 * intensity, rotationZ: 12 * intensity, xPercent: 6, opacity: 0.62, transformOrigin: '82% 65%', transformPerspective: 1800 }, { rotationY: 0, rotationZ: 0, xPercent: 0, opacity: 1, duration: 1.4 })
        .fromTo(intro, { rotationZ: -3 * intensity, y: 17, opacity: 0.68, transformOrigin: '0% 90%' }, { rotationZ: 0, y: 0, opacity: 1, duration: 0.9 }, 0.15);
      gsap.to(plate.parentElement, {
        yPercent: -5,
        rotationZ: -5 * intensity,
        ease: 'none',
        scrollTrigger: { trigger: '.hero_tail', start: 'top 92%', end: 'top 35%', scrub: 0.6 }
      });
    }

    document.querySelectorAll('[data-turn]').forEach((surface) => {
      const { origin, ...axes } = motions[surface.dataset.turn] ?? motions.left;
      const from = Object.fromEntries(Object.entries(axes).map(([axis, value]) => [axis, value * intensity]));
      const to = Object.fromEntries(Object.keys(axes).map((axis) => [axis, 0]));
      const stage = surface.closest('.turn-stage') ?? surface;

      gsap.fromTo(surface, {
        ...from,
        opacity: 0.72,
        transformOrigin: origin,
        transformPerspective: 1800
      }, {
        ...to,
        opacity: 1,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: stage,
          start: 'top 98%',
          end: 'top 52%',
          scrub: conditions.wide ? 0.65 : 0.35,
          invalidateOnRefresh: true
        }
      });
    });
  });
})();
{
  const links = document.querySelectorAll('.language-switch a');
  const preserveSection = () => {
    const section = document.getElementById(window.location.hash.slice(1));
    links.forEach(link => {
      const url = new URL(link.href);
      url.hash = section ? window.location.hash : '';
      link.href = url.href;
    });
  };
  preserveSection();
  window.addEventListener('hashchange', preserveSection);
}
