# Estimate form → Google Sheets setup

The site's forms POST to a free Google Apps Script web app that writes each lead to a Google Sheet and emails the owner. About 15 minutes, no paid services.

## 1. Create the sheet

1. Sign in to the Google account that should own the leads (ideally the business account).
2. Go to **sheets.new**. Name the file **Brewster Leads**.
3. You don't need to type headers. The script creates this header row on a tab called `Leads`:
   `Timestamp, Name, Phone, Email, Town, Project Type, Timeline, Budget, Contact Method, Message, Address/Lot, Heard About Us, Page URL, UTM Source, UTM Medium, UTM Campaign, Consent, Status, Notes`

## 2. Add the script

1. In the sheet: **Extensions → Apps Script**.
2. Delete the sample code in `Code.gs` and paste the full contents of [`docs/google-apps-script/Code.gs`](google-apps-script/Code.gs).
3. Click **Save** (disk icon). Name the project **Brewster Lead Form**.
4. **Project Settings** (gear icon) → **Script properties** → **Add script property**:
   - `NOTIFY_EMAIL` = the inbox that should get lead alerts (defaults to brewsterconstructionco@gmail.com; owner to confirm)
   - `SITE_URL` = `https://www.your-real-domain.com` (no trailing slash)
   - `TURNSTILE_SECRET` = only if you enable Cloudflare Turnstile
5. Back in the editor, choose the `setup` function in the toolbar dropdown and click **Run**. Approve the permissions prompt (Google warns because it's your own unverified script: **Advanced → Go to Brewster Lead Form (unsafe) → Allow**). This creates the header row.

## 3. Deploy as a web app

1. **Deploy → New deployment**.
2. Click the gear next to "Select type" → **Web app**.
3. Description: `v1`. **Execute as: Me**. **Who has access: Anyone**.
4. **Deploy**, then copy the **Web app URL** (ends in `/exec`).
5. Put it in the site's environment as `PUBLIC_FORM_ENDPOINT` (Cloudflare Pages: Settings → Environment variables; Netlify: Site configuration → Environment variables). Redeploy the site.

"Anyone" access is required so the public site can post to it. The URL is public by design; all validation, honeypot checks, rate limiting and formula-injection protection happen inside the script.

## 4. Test

```bash
curl -L -H "Content-Type: text/plain;charset=utf-8" \
  -d '{"name":"Test Lead","phone":"3365550123","town":"Pinnacle","project_type":"Deck/Porch","message":"curl test","timestamp_rendered":"0"}' \
  "https://script.google.com/macros/s/XXXX/exec"
```

Expected response: `{"ok":true}`, a new row in the sheet with Status `New`, and an email to `NOTIFY_EMAIL`. Then submit the real form on the live site from your phone and confirm you land on `/thank-you/`. Delete test rows afterwards.

## 5. After editing the script: redeploy

Saving is not enough. Go to **Deploy → Manage deployments → (pencil) Edit → Version: New version → Deploy**. Editing the existing deployment keeps the same `/exec` URL, so you don't need to change the site's env var.

## How it behaves

| Situation | Result |
|---|---|
| Honeypot `website` filled, or submitted < 3 s after load | Accepted silently, nothing stored |
| Missing name / bad phone | `{ok:false}`; site shows the phone + email fallback |
| Same phone/email within 10 minutes | Accepted, not duplicated |
| Email notification fails | Lead is still saved in the sheet |
| Visitor has JavaScript off | Form posts url-encoded; row saved with Notes "submitted without JavaScript"; visitor sees a simple thank-you page |

## Swapping to a CRM or Zapier later

The site sends one flat JSON object as `text/plain`:

```json
{ "name": "", "phone": "(336) 555-0123", "email": "", "town": "", "project_type": "", "timeline": "", "budget": "",
  "contact_method": "", "message": "", "address": "", "heard": "", "consent": "yes", "form_variant": "full",
  "page_url": "", "referrer": "", "utm_source": "", "utm_medium": "", "utm_campaign": "",
  "timestamp_rendered": "1733500000000", "website": "" }
```

Point `PUBLIC_FORM_ENDPOINT` at any webhook (Zapier Catch Hook, Make, HubSpot Forms API proxy) that accepts this body and returns HTTP 200. To keep the sheet as a backup, call the webhook from `doPost` with `UrlFetchApp.fetch(...)` after `appendRow`.
