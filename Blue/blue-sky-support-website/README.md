# Blue Sky Support website

Production-oriented multi-page React website for Blue Sky Support Manpower India Private Limited. Copy carefully separates verified company information from configurable service positioning.

## Stack

Vite, React, TypeScript, Tailwind CSS v4, React Router, Lucide React, React Hook Form, and Zod.

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Structure

- `src/components` — reusable UI, layout, FAQ, and forms
- `src/pages` — route pages
- `src/data/company.ts` — company details, navigation, services, and industries
- `src/lib/forms.ts` — form submission adapter
- `public/brand` — approved brand assets (replace placeholder favicon here)
- `public/images` — add approved optimized photography here

## Updating content

Edit `src/data/company.ts`. Blank phone, WhatsApp, email, social, and office-hours values stay hidden. Services and industries are data-driven arrays in the same file.

## Forms

Forms are intentionally in demonstration mode while `company.formEndpoint` is empty. They validate locally but never claim or simulate a successful send, and no personal information is stored in localStorage.

To connect Formspree, Web3Forms, EmailJS, or a custom API, configure a secure endpoint and adapt `src/lib/forms.ts` to its required headers/payload. Never commit secret keys. For production, prefer a same-origin serverless endpoint with rate limiting, spam protection, allowed-origin checks, retention controls, and server-side validation. After connecting, test success, failure, duplicate submission, consent, and file-handling paths. Resume upload remains disabled until secure multipart handling is implemented.

## Images and logo

No external stock imagery is used; visual sections use lightweight CSS compositions. The approved original logo is used unchanged from `public/Logo.png`. Replace the fallback favicon only with an approved brand crop. Add approved photos under `public/images/`, use WebP/AVIF where possible, and provide dimensions and meaningful alt text.

## SEO deployment checklist

- Confirm the production domain and SPA rewrite/fallback rules.
- Replace the placeholder favicon with approved brand assets and add a reviewed social-share image.
- Verify canonical URLs, sitemap, robots.txt, and JSON-LD after deployment.
- Submit the sitemap in Google Search Console.
- Confirm all contact and legal content, then run Lighthouse on representative routes.
- Do not add review schema unless the underlying reviews can be directly verified and markup remains policy-compliant.

Recommended hosts include Cloudflare Pages, Netlify, Vercel, or any static host supporting SPA history fallback to `index.html`.

## Assumptions awaiting confirmation

See `CONTENT-TODO.md`. The service process is explicitly described as representative; scope, availability, commercial terms, and statutory responsibilities remain subject to consultation.
