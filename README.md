# Aronno Travels

A responsive travel & tourism agency website built with **HTML, CSS, JavaScript and Bootstrap 5**. No backend.

## Features
- Hero, services, about (animated counters), location slider, why-choose-us, filterable tours, blog, testimonials, newsletter, footer
- Booking form with **email verification**: format check, disposable-domain block, typo suggestions (e.g. `gmial.com` → `gmail.com`), 6-digit code with expiry, attempt limit and resend cooldown
- Trip details unlock only after the email is verified; bookings and newsletter sign-ups are stored in `localStorage`

> Because there is no backend, the verification code is shown on screen ("demo mode") instead of being emailed. Hook `sendCode()` in `js/main.js` up to a service such as EmailJS to send real emails.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 5500
```

Photos: [Unsplash](https://unsplash.com).
