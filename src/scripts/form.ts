/**
 * Estimate form: validation, phone formatting, bot checks, submission to Apps Script.
 * Never loses a lead silently: on failure the user sees the phone number and a mailto fallback.
 */
import { track } from './analytics';

const PHONE = '(336) 406-0013';
const PHONE_HREF = 'tel:+13364060013';
const EMAIL = 'brewsterconstructionco@gmail.com';
const MIN_FILL_MS = 3000;

function formatPhone(raw: string): string {
  let d = raw.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  if (d.length !== 10) return raw.trim();
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
const phoneDigits = (raw: string) => {
  const d = raw.replace(/\D/g, '');
  return d.length === 11 && d.startsWith('1') ? d.slice(1) : d;
};

function setError(form: HTMLFormElement, name: string, msg: string) {
  const input = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
  if (!input) return;
  const errId = input.getAttribute('aria-describedby');
  const err = errId ? form.querySelector<HTMLElement>(`#${CSS.escape(errId)}`) : null;
  if (msg) {
    input.setAttribute('aria-invalid', 'true');
    if (err) {
      err.textContent = msg;
      err.hidden = false;
    }
  } else {
    input.removeAttribute('aria-invalid');
    if (err) {
      err.textContent = '';
      err.hidden = true;
    }
  }
}

function validate(form: HTMLFormElement): boolean {
  const fd = new FormData(form);
  let firstBad: string | null = null;
  const name = String(fd.get('name') || '').trim();
  const phone = String(fd.get('phone') || '');
  const email = String(fd.get('email') || '').trim();
  const checks: [string, string][] = [
    ['name', name.length < 2 ? 'Please enter your name.' : ''],
    ['phone', phoneDigits(phone).length !== 10 ? 'Please enter a 10-digit phone number.' : ''],
  ];
  if (form.querySelector('[name="email"]')) {
    checks.push(['email', email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please check your email address.' : '']);
  }
  const consent = form.querySelector<HTMLInputElement>('[name="consent"]');
  if (consent) checks.push(['consent', consent.checked ? '' : 'Please check the box so we can contact you.']);
  for (const [field, msg] of checks) {
    setError(form, field, msg);
    if (msg && !firstBad) firstBad = field;
  }
  if (firstBad) form.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
  return !firstBad;
}

function fillHidden(form: HTMLFormElement) {
  const params = new URLSearchParams(location.search);
  const set = (n: string, v: string) => {
    const el = form.querySelector<HTMLInputElement>(`[name="${n}"]`);
    if (el) el.value = v;
  };
  set('page_url', location.href.split('#')[0]);
  set('referrer', document.referrer);
  // Persist UTMs for the session so they survive navigation to /contact/
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const v = params.get(k) || sessionStorage.getItem(k) || '';
    if (params.get(k)) sessionStorage.setItem(k, v);
    set(k, v);
  }
  set('timestamp_rendered', String(Date.now()));
  const town = params.get('town');
  if (town) {
    const sel = form.querySelector<HTMLSelectElement>('[name="town"]');
    if (sel && [...sel.options].some((o) => o.value === town)) sel.value = town;
  }
  const type = params.get('type');
  if (type) {
    const sel = form.querySelector<HTMLSelectElement>('[name="project_type"]');
    if (sel && [...sel.options].some((o) => o.value === type)) sel.value = type;
  }
}

function showFailure(form: HTMLFormElement, status: HTMLElement, payload: Record<string, string>) {
  const body = encodeURIComponent(
    `Name: ${payload.name}\nPhone: ${payload.phone}\nTown: ${payload.town || ''}\nProject: ${payload.project_type || ''}\n\n${payload.message || ''}`,
  );
  status.className = 'form-status rounded-md bg-red-50 p-3 text-sm text-red-900';
  status.innerHTML = `Sorry, something went wrong sending your request. Please call us at <a class="link" href="${PHONE_HREF}">${PHONE}</a> or <a class="link" href="mailto:${EMAIL}?subject=Estimate%20request&body=${body}">email us your details</a>.`;
  void form;
}

let turnstileLoading = false;
function loadTurnstile(form: HTMLFormElement) {
  const key = form.dataset.turnstile;
  if (!key || turnstileLoading) return;
  turnstileLoading = true;
  const s = document.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  s.async = true;
  s.onload = () => {
    document.querySelectorAll<HTMLFormElement>('form[data-turnstile]').forEach((f) => {
      const slot = f.querySelector('.cf-turnstile-slot');
      // @ts-expect-error injected global
      if (slot && window.turnstile) window.turnstile.render(slot, { sitekey: key, 'response-field-name': 'turnstile_token' });
    });
  };
  document.head.appendChild(s);
}

document.querySelectorAll<HTMLFormElement>('form.estimate-form').forEach((form) => {
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = button.querySelector('.btn-label')!;
  const wrapper = form.closest('[data-estimate-form]')!;
  const success = wrapper.querySelector<HTMLElement>('.form-success')!;
  let started = false;

  fillHidden(form);

  form.addEventListener('focusin', () => {
    loadTurnstile(form);
    if (!started) {
      started = true;
      track('form_start', { form_variant: form.dataset.variant });
    }
  });

  const phoneInput = form.querySelector<HTMLInputElement>('[name="phone"]');
  phoneInput?.addEventListener('blur', () => {
    phoneInput.value = formatPhone(phoneInput.value);
  });
  form.querySelectorAll('input, textarea').forEach((el) =>
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid')) setError(form, (el as HTMLInputElement).name, '');
    }),
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'form-status text-sm';
    if (!validate(form)) {
      status.textContent = 'Please fix the highlighted fields.';
      return;
    }
    const fd = new FormData(form);
    const payload: Record<string, string> = {};
    fd.forEach((v, k) => (payload[k] = String(v)));
    payload.phone = formatPhone(payload.phone || '');
    payload.consent = payload.consent ? 'yes' : form.dataset.variant === 'quick' ? 'implied (quick form)' : 'no';

    // Bot checks: honeypot filled or submitted impossibly fast → pretend success, send nothing.
    const rendered = Number(payload.timestamp_rendered || 0);
    if (payload.website || (rendered && Date.now() - rendered < MIN_FILL_MS)) {
      wrapper.querySelector('form')!.classList.add('hidden');
      success.classList.remove('hidden');
      return;
    }

    const endpoint = form.dataset.endpoint || '';
    if (!endpoint) {
      showFailure(form, status, payload);
      track('form_submit_error', { reason: 'no_endpoint' });
      return;
    }

    button.disabled = true;
    label.textContent = 'Sending…';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        redirect: 'follow',
      });
      // Apps Script answers via a redirect; a network-level success counts as success.
      let ok = res.ok || res.type === 'opaque' || res.type === 'opaqueredirect';
      if (res.ok) {
        try {
          const data = await res.clone().json();
          if (data && data.ok === false) ok = false;
        } catch {
          /* non-JSON body is fine */
        }
      }
      if (!ok) throw new Error(`HTTP ${res.status}`);
      track('form_submit_success', { form_variant: form.dataset.variant, town: payload.town, project_type: payload.project_type });
      form.classList.add('hidden');
      success.classList.remove('hidden');
      success.focus();
      setTimeout(() => (location.href = '/thank-you/'), 1200);
    } catch (err) {
      track('form_submit_error', { reason: String(err).slice(0, 80) });
      showFailure(form, status, payload);
      button.disabled = false;
      label.textContent = 'Try again';
    }
  });
});
