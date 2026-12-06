/**
 * Brewster Construction: website lead capture → Google Sheet + email notification.
 * Deploy as a Web App (Execute as: Me, Who has access: Anyone). See docs/form-setup.md.
 *
 * Script properties (Project Settings → Script properties):
 *   NOTIFY_EMAIL      owner inbox (default: brewsterconstructionco@gmail.com, pending owner confirmation)
 *   SITE_URL          https://www.your-real-domain.com (used for the no-JS thank-you link)
 *   TURNSTILE_SECRET  optional, only if PUBLIC_TURNSTILE_SITE_KEY is set on the site
 */

var SHEET_NAME = 'Leads';
var HEADERS = [
  'Timestamp', 'Name', 'Phone', 'Email', 'Town', 'Project Type', 'Timeline', 'Budget',
  'Contact Method', 'Message', 'Address/Lot', 'Heard About Us', 'Page URL',
  'UTM Source', 'UTM Medium', 'UTM Campaign', 'Consent', 'Status', 'Notes'
];
var LIMITS = { name: 100, phone: 20, email: 150, town: 60, project_type: 60, timeline: 40, budget: 40,
  contact_method: 20, message: 2000, address: 200, heard: 60, page_url: 500, referrer: 500,
  utm_source: 100, utm_medium: 100, utm_campaign: 100, consent: 40, form_variant: 10 };
var RATE_LIMIT_MINUTES = 10;
var MIN_FILL_MS = 3000;
var DEFAULT_NOTIFY = 'brewsterconstructionco@gmail.com';

function doGet() {
  return json_({ ok: true, service: 'Brewster Construction lead endpoint' });
}

function doPost(e) {
  var isJson = false;
  var data = {};
  try {
    var body = e && e.postData && e.postData.contents;
    if (body && body.charAt(0) === '{') {
      data = JSON.parse(body);
      isJson = true;
    } else {
      data = (e && e.parameter) || {}; // no-JS fallback: url-encoded form post
    }
  } catch (err) {
    return respond_(isJson, { ok: false, error: 'bad_request' });
  }

  // ---- Bot checks (silently accept so bots learn nothing) ----
  if (data.website) return respond_(isJson, { ok: true });
  var rendered = Number(data.timestamp_rendered || 0);
  if (rendered && Date.now() - rendered < MIN_FILL_MS) return respond_(isJson, { ok: true });
  if (rendered && Date.now() - rendered > 1000 * 60 * 60 * 24 * 2) data._note = 'stale form (>48h)';
  if (!isJson) data._note = (data._note ? data._note + '; ' : '') + 'submitted without JavaScript';

  // ---- Optional Turnstile ----
  var secret = PropertiesService.getScriptProperties().getProperty('TURNSTILE_SECRET');
  if (secret && isJson) {
    if (!verifyTurnstile_(secret, data.turnstile_token)) return respond_(isJson, { ok: false, error: 'verification_failed' });
  }

  // ---- Server-side validation ----
  var clean = {};
  Object.keys(LIMITS).forEach(function (k) {
    clean[k] = String(data[k] == null ? '' : data[k]).trim().slice(0, LIMITS[k]);
  });
  var digits = clean.phone.replace(/\D/g, '');
  if (digits.length === 11 && digits.charAt(0) === '1') digits = digits.slice(1);
  if (clean.name.length < 2) return respond_(isJson, { ok: false, error: 'name_required' });
  if (digits.length !== 10) return respond_(isJson, { ok: false, error: 'phone_invalid' });
  clean.phone = '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6);
  if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) clean.email = '';

  // ---- Rate limit: same phone/email within N minutes ----
  var cache = CacheService.getScriptCache();
  var key = 'lead_' + digits + '_' + clean.email.toLowerCase();
  if (cache.get(key)) return respond_(isJson, { ok: true, duplicate: true });
  cache.put(key, '1', RATE_LIMIT_MINUTES * 60);

  // ---- Write row (locked for concurrent submissions) ----
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var sheet = getSheet_();
    var row = [
      new Date(), clean.name, clean.phone, clean.email, clean.town, clean.project_type, clean.timeline,
      clean.budget, clean.contact_method, clean.message, clean.address, clean.heard, clean.page_url,
      clean.utm_source, clean.utm_medium, clean.utm_campaign, clean.consent, 'New', data._note || ''
    ].map(safeCell_);
    sheet.appendRow(row);
  } catch (err) {
    console.error(err);
    return respond_(isJson, { ok: false, error: 'storage_failed' });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }

  // ---- Notify owner (failure here does not lose the lead: it's already in the sheet) ----
  try { notify_(clean); } catch (err) { console.error('notify failed', err); }

  return respond_(isJson, { ok: true });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

/** Prevent spreadsheet formula injection. */
function safeCell_(v) {
  if (typeof v !== 'string') return v;
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function notify_(d) {
  var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || DEFAULT_NOTIFY;
  var subject = 'New estimate request: ' + d.name + (d.town ? ' (' + d.town + ')' : '') + (d.project_type ? ' · ' + d.project_type : '');
  var lines = [
    'Name: ' + d.name,
    'Phone: ' + d.phone,
    'Email: ' + (d.email || '-'),
    'Town: ' + (d.town || '-'),
    'Project: ' + (d.project_type || '-'),
    'Timeline: ' + (d.timeline || '-'),
    'Budget: ' + (d.budget || '-'),
    'Preferred contact: ' + (d.contact_method || '-'),
    'Address/lot: ' + (d.address || '-'),
    'Heard about us: ' + (d.heard || '-'),
    '',
    'Message:',
    d.message || '-',
    '',
    'Page: ' + d.page_url,
    'UTM: ' + [d.utm_source, d.utm_medium, d.utm_campaign].filter(String).join(' / '),
    '',
    'Open the "Brewster Leads" sheet to update the status.'
  ];
  var opts = { name: 'Brewster Website' };
  if (d.email) opts.replyTo = d.email;
  MailApp.sendEmail(to, subject, lines.join('\n'), opts);
}

function verifyTurnstile_(secret, token) {
  if (!token) return false;
  var res = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post',
    payload: { secret: secret, response: token },
    muteHttpExceptions: true
  });
  try { return JSON.parse(res.getContentText()).success === true; } catch (e) { return false; }
}

function respond_(isJson, obj) {
  if (isJson) return json_(obj);
  var site = PropertiesService.getScriptProperties().getProperty('SITE_URL') || '';
  var msg = obj.ok
    ? 'Thanks! We received your request and will be in touch soon.'
    : 'Sorry, something went wrong. Please call (336) 406-0013.';
  var link = site ? '<p><a href="' + site + '/thank-you/" target="_top">Back to Brewster Construction</a></p>' : '';
  return HtmlService.createHtmlOutput(
    '<div style="font-family:sans-serif;max-width:520px;margin:40px auto;text-align:center">' +
    '<h1 style="color:#14263A">' + msg + '</h1>' + link + '</div>'
  ).setTitle('Brewster Construction');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to authorize and create the header row. */
function setup() {
  getSheet_();
  Logger.log('Sheet ready. Now Deploy → New deployment → Web app.');
}
