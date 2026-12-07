// Shared motion: smooth scroll, cursor, reveal-on-load. Every page works without it.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export let lenis = null;

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  if (!reduced()) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;

    // in-page anchors glide instead of jumping
    document.querySelectorAll('a[href*="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const url = new URL(a.href, location.href);
        if (url.pathname !== location.pathname || !url.hash) return;
        const target = document.querySelector(url.hash);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -20 });
        history.replaceState(null, '', url.hash);
      });
    });
    if (location.hash) {
      const t = document.querySelector(location.hash);
      if (t) setTimeout(() => lenis.scrollTo(t, { immediate: true, offset: -20 }), 60);
    }
  }
  initCursor();
}

function initCursor() {
  const cur = document.querySelector('.cursor');
  if (!cur || !window.matchMedia('(pointer: fine)').matches) return;
  const label = cur.querySelector('span');
  const xTo = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    xTo(e.clientX); yTo(e.clientY);
    const t = e.target.closest?.('[data-cursor]');
    cur.classList.toggle('lg', !!t);
    label.textContent = t ? t.dataset.cursor : '';
  });
}

// Split a heading into words that rise into place (text stays in the DOM for SEO).
export function riseWords(el, delay = 0) {
  if (!el || reduced()) return;
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true"><span>${w.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</span></span>`).join(' ');
  gsap.from(el.querySelectorAll('.w > span'), { yPercent: 110, duration: 1, stagger: 0.05, ease: 'expo.out', delay });
}

export { gsap, ScrollTrigger };
