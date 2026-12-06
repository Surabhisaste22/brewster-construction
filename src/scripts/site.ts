import './analytics';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Header: solid after scrolling past the top (home overlay mode) ----------
const header = document.getElementById('site-header');
if (header?.dataset.overlay) {
  const onScroll = () => header.classList.toggle('is-solid', scrollY > 40 || !!document.querySelector('#mobile-nav[open]'));
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
}

// ---------- Mobile nav (<details>): close on Escape / link click, lock scroll ----------
const mobileNav = document.getElementById('mobile-nav') as HTMLDetailsElement | null;
if (mobileNav) {
  const summary = mobileNav.querySelector('summary')!;
  mobileNav.addEventListener('toggle', () => {
    document.documentElement.style.overflow = mobileNav.open ? 'hidden' : '';
    summary.setAttribute('aria-label', mobileNav.open ? 'Close menu' : 'Open menu');
    summary.setAttribute('aria-expanded', String(mobileNav.open));
    header?.classList.toggle('is-solid', mobileNav.open || scrollY > 40);
  });
  summary.setAttribute('aria-expanded', 'false');
  mobileNav.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) mobileNav.open = false;
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.open) {
      mobileNav.open = false;
      summary.focus();
    }
  });
  matchMedia('(min-width: 1024px)').addEventListener('change', (m) => {
    if (m.matches) mobileNav.open = false;
  });
}

// ---------- Sticky mobile CTA: hide over the estimate form and while the keyboard is open ----------
const sticky = document.getElementById('sticky-cta');
if (sticky) {
  let formVisible = false;
  let keyboardOpen = false;
  const update = () => sticky.classList.toggle('is-hidden', formVisible || keyboardOpen);
  const forms = document.querySelectorAll('[data-estimate-form], footer');
  const visible = new Set<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      formVisible = visible.size > 0;
      update();
    },
    { threshold: 0.15 },
  );
  forms.forEach((f) => io.observe(f));
  const vv = window.visualViewport;
  if (vv) {
    vv.addEventListener('resize', () => {
      keyboardOpen = vv.height < window.innerHeight * 0.75;
      update();
    });
  }
  document.addEventListener('focusin', (e) => {
    const t = e.target as HTMLElement;
    if (t.matches('input:not([type=checkbox]):not([type=radio]), textarea, select')) {
      keyboardOpen = true;
      update();
    }
  });
  document.addEventListener('focusout', () => {
    keyboardOpen = false;
    setTimeout(update, 150);
  });
}

// ---------- Reveal on scroll ----------
const reveals = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  reveals.forEach((el) => io.observe(el));
}

// ---------- Stat counters (final number is already in the HTML) ----------
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
if (counters.length && !reduceMotion) {
  const fmt = new Intl.NumberFormat('en-US');
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target as HTMLElement;
        const target = Number(el.dataset.count);
        const start = performance.now();
        const dur = 1400;
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt.format(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = '0';
        requestAnimationFrame(step);
      }),
    { threshold: 0.6 },
  );
  counters.forEach((c) => io.observe(c));
}
