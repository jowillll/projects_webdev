# Day Night Wash @ REVV — conversion website concept

A polished static website concept for Driveline's Day Night Wash @ REVV, Taman Jurong.

## Included
- `index.html` — conversion-focused landing page
- `booking.html` — functional visit-planning / booking-request flow
- `styles.css` — responsive design system
- `script.js` — navigation + scroll animation
- `booking.js` — date/time selector, booking summary, localStorage, clipboard, WhatsApp handoff

## How the booking flow works
The site intentionally does **not** pretend to have access to Driveline's live bay inventory. A visitor chooses a preferred arrival window and enters vehicle details. On submission, the page generates a booking reference and opens an editable WhatsApp message to the Driveline contact so the business can confirm or respond. Walk-ins are still clearly shown as welcome.

This makes the prototype genuinely usable without a backend. For a production reservation system, replace the WhatsApp handoff with a server/API that checks live capacity, stores reservations, sends confirmations, and optionally takes payment.

## Production notes
- Hero imagery currently references publicly available Driveline / Day Night Wash imagery by remote URL. Replace with company-owned production assets before deployment if required.
- Membership CTA currently points to Driveline's public checkout page found on the official 2026 membership site.
- Booking WhatsApp is configured to the contact used on Driveline's public wash guide; the phone CTA uses the Google-business number supplied in the brief.
- Consider connecting Google Analytics / Meta Pixel and tracking: hero CTA click, membership checkout click, booking-start, booking-submit, directions click, call click.

## Run locally
Open `index.html` directly in a browser, or serve the folder with any static web server.
