# Star Eleven Hospitality website

A responsive multi-page website for **Star Eleven Hospitality Private Limited**, a manpower and hospitality staffing consultancy based in Greater Noida. The site includes employer and candidate journeys, services, industries, accessible FAQs, legal starter pages, and validated forms with an honest demo mode.

## Technology

- React and JavaScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. Production checks:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
public/images/       Brand and sharing assets
src/components/      Reusable layout, form, FAQ and motion components
src/data/            Central business content
src/pages/           Route-level pages
src/sections/        Reusable page sections
src/App.jsx          Route definitions
src/index.css        Tailwind layers and small shared utilities
```

## Update business content

All verified company details, contact placeholders, navigation, services, industries, process steps, benefits and FAQs are centralized in `src/data/companyData.js`. Replace these values before launch:

- `[ADD BUSINESS PHONE]`
- `[ADD BUSINESS EMAIL]`
- `[ADD BUSINESS HOURS]`
- `[ADD WEBSITE URL]`

Update the canonical URL and Open Graph URLs in `index.html` after the domain is known. Confirm the draft Privacy Policy and Terms with qualified counsel, then add an effective date.

## Brand assets and images

The supplied logo is stored at `public/images/Logo.png` and rendered directly by `src/components/Logo.jsx`. Preserve its transparent background, filename and aspect ratio when replacing it. For better social sharing previews, a separate approved 1200×630 image can be added later.

## Forms and a production backend

Forms intentionally operate in demo mode while `VITE_FORMS_API_URL` is empty. They validate entries but explicitly do **not** transmit or store personal data. Copy `.env.example` to `.env.local` and set `VITE_FORMS_API_URL` to a secure HTTPS endpoint to enable real `multipart/form-data` POST submissions.

The production endpoint should:

1. Validate, normalize and sanitize all fields server-side.
2. Enforce file type and size limits using content inspection, not only extensions.
3. Scan resume files for malware and store them in private encrypted object storage.
4. Use short-lived signed URLs and strict role-based access for resume retrieval.
5. Add rate limiting, CSRF/origin checks, spam filtering and audit logging.
6. Encrypt data in transit and at rest, define retention/deletion periods, and obtain appropriate consent.
7. Return a successful 2xx response only after the submission is safely accepted.

Never place API secrets in a `VITE_` environment variable because those values are bundled into browser code. Keep secrets on the server.

## Add a real map

Confirm the official map listing and replace the map placeholder in `src/pages/Contact.jsx`. Prefer a privacy-conscious click-to-load embed or a linked static map. Restrict any provider API key by domain and API scope.

## Deployment and route refreshes

Run `npm run build` and deploy the generated `dist/` directory to a static host such as Netlify, Cloudflare Pages, Vercel static hosting, or an equivalent service. Configure the host to rewrite unknown application paths to `/index.html`; this is required so React Router routes such as `/services` and `/employers` work on refresh.

Example Netlify rule: `/* /index.html 200`. Equivalent fallback/rewrite settings are available on other hosts.

## Still required before launch

- Business phone, email and hours
- Final public website/domain URL
- Secure forms API and data-handling process
- Resume retention, access and deletion policy
- Approved map/listing
- Final legal review and policy effective dates
