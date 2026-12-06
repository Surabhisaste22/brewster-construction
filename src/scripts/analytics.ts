/**
 * GA4, loaded only after the first interaction or when the browser is idle,
 * so it never competes with the hero for bandwidth. Events queue in dataLayer until then.
 */
type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: Gtag;
  }
}

const GA_ID = document.body.dataset.ga;

export function track(event: string, params: Record<string, unknown> = {}) {
  if (!GA_ID) {
    if (import.meta.env.DEV) console.debug('[track]', event, params);
    return;
  }
  window.gtag?.('event', event, params);
}

let loaded = false;
function loadGA() {
  if (loaded || !GA_ID) return;
  loaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

if (GA_ID) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });

  const trigger = () => {
    loadGA();
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((e) => removeEventListener(e, trigger));
  };
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((e) => addEventListener(e, trigger, { once: true, passive: true }));
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => void }).requestIdleCallback;
  addEventListener('load', () => {
    if (idle) idle(() => setTimeout(loadGA, 3000), { timeout: 6000 });
    else setTimeout(loadGA, 4000);
  });
}

// Delegated click tracking: any element with data-track, plus every tel: link.
document.addEventListener('click', (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track], a[href^="tel:"]');
  if (!el) return;
  const name = el.dataset.track || 'click_call';
  track(name, { link_url: (el as HTMLAnchorElement).href || undefined, page_path: location.pathname });
});
