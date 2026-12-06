# Online scheduling (Cal.com) setup

The `/schedule/` page shows a lightweight card and loads the booking calendar only when the visitor clicks "Show available times", so it never slows the page. Until `PUBLIC_CAL_URL` is set, the page shows "Call to schedule" plus the quick-estimate form instead.

## 1. Create the account
1. Go to **cal.com** → Sign up (free plan) with the business Google account.
2. Choose a username, e.g. `brewsterconstruction`.

## 2. Connect the calendar
**Settings → Calendars → Connect Google Calendar.** Choose the calendar to check for conflicts and the one new bookings are added to.

## 3. Create the event type
1. **Event Types → New**.
2. Title: **Free Consultation / Site Visit**. Duration: **30 min**. URL slug: `consultation`.
3. Location: **Phone call** (attendee phone number) and/or **In person (attendee address)** for site visits.
4. **Booking questions**: add required *Phone*, *Town* and *Project type*, plus an optional *Tell us about your project*.
5. **Limits**: buffer before/after of 15–30 min (driving time), minimum notice of 24 hours, and a daily maximum if needed.
6. **Availability**: set real working hours (these should match the hours published on the site once provided).

## 4. Notifications
- **Workflows → New**: an email reminder to the attendee 24 hours before; an SMS reminder if your plan allows.
- **Settings → General**: make sure organizer notifications go to the inbox the owner actually checks.
- The confirmation email Cal.com sends can be customized under the event type's **Advanced** tab.

## 5. Connect to the site
1. Copy the event link, e.g. `https://cal.com/brewsterconstruction/consultation`.
2. Set `PUBLIC_CAL_URL` to that link in Cloudflare Pages / Netlify env vars and redeploy.
3. "Book a consult" links then appear on service pages, the contact page and the thank-you page, and `/schedule/` shows the embed. Opening it fires the GA4 event `book_consult_open`.

Calendly works the same way: set `PUBLIC_CAL_URL` to the Calendly event link. The CSP in `public/_headers` already allows `cal.com`, `app.cal.com` and `calendly.com` frames.
