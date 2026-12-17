# MB Global Apparels — Company Website

A static company-profile website for MB Global Apparels, a Bangladesh-based
apparel sourcing house. Built with plain HTML/CSS/JS (no framework/build step)
and served via a minimal Express server for Railway deployment.

## Pages

- `index.html` — single landing page: hero, services, order process, quality &
  compliance, products, trade terms, FAQ, quote form
- `404.html` — not-found page

Old URLs (`/about`, `/services`, `/products`, `/clients`, `/gallery`,
`/contact`, with or without `.html`) 301-redirect to the matching section.

## Run locally

```bash
npm install
npm start
```

Then open http://localhost:3000

## Deploy on Railway

1. Push this repo to GitHub (already connected to the `origin` remote).
2. In Railway, create a new project from this GitHub repo.
3. Railway auto-detects Node via `package.json` and runs `npm start`.
4. No environment variables are required.

## Content notes

- The quote form posts to FormSubmit (https://formsubmit.co), which emails
  `info@mbglobalapparels.com` (set in `js/main.js`). The first submission sends
  a one-time activation email to that inbox: click it, or inquiries won't be
  delivered. If sending fails, the visitor is shown the email address instead.
- WhatsApp buttons link to +880 1315-849244.
- Trust content is deliberately limited to things the company can back up
  (process, inspection standard, documents, trade terms). Only add client
  names, testimonials, certifications or company stats once they are real
  and verifiable.
