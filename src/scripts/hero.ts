// Home hero slideshow (only shipped when 2+ hero photos exist). WCAG 2.2.2: pause button,
// pauses on hover, focus, hidden tab and when scrolled out of view. No autoplay with reduced motion.
const root = document.querySelector<HTMLElement>('[data-hero-show]');
if (root) {
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const btn = root.querySelector<HTMLButtonElement>('[data-pause]')!;
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-dot]')];
  const cap = root.querySelector<HTMLAnchorElement>('[data-cap]')!;
  const capText = cap.querySelector('[data-cap-text]')!;
  const live = root.querySelector<HTMLElement>('[data-live]')!;
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const n = dots.length;
  let slides: HTMLElement[] = [];
  let i = 0, t = 0, x0 = NaN;
  let loaded = false, user = rm.matches, hover = false, focus = false, off = false;

  const sync = () => {
    clearTimeout(t);
    const play = loaded && !user && !hover && !focus && !off && !document.hidden;
    root.toggleAttribute('data-playing', play);
    btn.setAttribute('aria-pressed', String(user));
    if (play) t = window.setTimeout(() => go(i + 1), 6500);
  };
  const load = () => {
    if (loaded) return;
    loaded = true;
    stage.querySelectorAll('template').forEach((tp) => stage.append(tp.content));
    slides = [...stage.querySelectorAll<HTMLElement>('.hero-slide')];
    sync();
  };
  const go = (k: number, byUser?: boolean) => {
    load();
    k = (k + n) % n;
    if (k !== i) {
      const a = slides[i], b = slides[k], d = b.dataset;
      a.classList.replace('is-active', 'is-leaving');
      setTimeout(() => a.classList.remove('is-leaving'), 750);
      a.setAttribute('aria-hidden', 'true');
      b.removeAttribute('aria-hidden');
      b.classList.add('is-active');
      dots[i].removeAttribute('aria-current');
      dots[k].setAttribute('aria-current', 'true');
      cap.href = d.href!;
      capText.textContent = `${d.caption}, ${d.town}`;
      if (byUser) live.textContent = `Slide ${k + 1} of ${n}: ${d.caption}, ${d.town}`;
      i = k;
    }
    sync();
  };

  btn.onclick = () => { user = !user; sync(); };
  dots.forEach((d, k) => (d.onclick = () => go(k, true)));
  root.addEventListener('keydown', (e) => {
    const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (k && (e.target as Element).closest('[data-controls]')) { go(i + k, true); dots[i].focus(); }
  });
  root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true; sync(); } });
  root.addEventListener('pointerleave', () => { hover = false; sync(); });
  root.addEventListener('focusin', () => { focus = true; sync(); });
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget as Node)) { focus = false; sync(); } });
  root.addEventListener('pointerdown', (e) => { x0 = e.pointerType === 'mouse' ? NaN : e.clientX; }, { passive: true });
  root.addEventListener('pointerup', (e) => { const dx = e.clientX - x0; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1), true); }, { passive: true });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([en]) => { off = !en.isIntersecting; sync(); }).observe(root);
  rm.addEventListener('change', () => { user = rm.matches; sync(); });

  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 1500 }) : setTimeout(load, 1500));
  document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true });
  root.setAttribute('data-ready', '');
  sync();

  if (import.meta.env.DEV) {
    root.querySelectorAll<HTMLElement>('[data-privacy]').forEach((el) =>
      console.warn(`[hero] privacyCheck: ${el.dataset.privacy} may show a house number, plate or name. Blur it, then remove privacyCheck in src/data/hero.ts.`));
  }
}
