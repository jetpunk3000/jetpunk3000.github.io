(() => {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return;
  const bar = document.querySelector('.progress');
  const dots = document.createElement('nav');
  dots.className = 'dots'; dots.setAttribute('aria-label', 'Slides');
  slides.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Slide ${i + 1}: ${s.dataset.title || ''}`);
    b.addEventListener('click', () => go(i));
    dots.appendChild(b);
  });
  document.body.appendChild(dots);
  const counter = document.createElement('div'); counter.className = 'counter'; counter.setAttribute('aria-hidden', 'true');
  document.body.appendChild(counter);
  const hud = document.createElement('div'); hud.className = 'hud'; hud.setAttribute('aria-hidden', 'true');
  hud.innerHTML = '<span><kbd>←</kbd> <kbd>→</kbd> <kbd>space</kbd> navigate</span>';
  document.body.appendChild(hud);

  let cur = 0;
  const set = (i) => {
    cur = i;
    bar.style.width = `${((i + 1) / slides.length) * 100}%`;
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
    counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };
  const go = (i) => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[i].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${slides[i].id}`);
  };
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        if (e.intersectionRatio >= 0.5) set(slides.indexOf(e.target));
      }
    });
  }, { threshold: [0.15, 0.5] });
  slides.forEach((s) => io.observe(s));
  set(0);

  addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k) && !(k === ' ' && e.shiftKey)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k) || (k === ' ' && e.shiftKey)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(slides.length - 1); }
  });

  // horizontal swipe = next/prev (vertical swipe is native scroll)
  let sx = 0, sy = 0, skip = false;
  addEventListener('touchstart', (e) => { skip = !!(e.target.closest && e.target.closest('.scrollx')); sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (skip) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });

  if (location.hash) {
    const i = slides.findIndex((s) => `#${s.id}` === location.hash);
    if (i > 0) setTimeout(() => go(i), 50);
  }
})();
