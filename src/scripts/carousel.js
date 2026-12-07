// Native horizontal scrollers with buttons, arrow keys and mouse drag.
export function initCarousels(root = document) {
  root.querySelectorAll('[data-carousel]').forEach((car) => {
    if (car.dataset.ready) return;
    car.dataset.ready = '1';
    const rail = car.querySelector('.rail');
    const slides = [...rail.children];
    const counter = car.querySelector('[data-i]');
    const current = () => {
      let best = 0, d = Infinity;
      slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft - rail.offsetLeft - rail.scrollLeft); if (dd < d) { d = dd; best = i; } });
      return best;
    };
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const go = (dir) => {
      const i = Math.max(0, Math.min(slides.length - 1, current() + dir));
      rail.scrollTo({ left: slides[i].offsetLeft - rail.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
    };
    car.querySelector('[data-prev]')?.addEventListener('click', () => go(-1));
    car.querySelector('[data-next]')?.addEventListener('click', () => go(1));
    rail.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    rail.addEventListener('scroll', () => { if (counter) counter.textContent = String(current() + 1); }, { passive: true });
    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      if (Math.abs(e.clientX - sx) > 4) { moved = true; rail.classList.add('drag'); }
      rail.scrollLeft = sl - (e.clientX - sx);
    });
    window.addEventListener('pointerup', () => { if (!down) return; down = false; rail.classList.remove('drag'); });
    rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });
}
