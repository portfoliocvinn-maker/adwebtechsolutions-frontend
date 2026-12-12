# ADWebTechSolutions frontend

React + Vite agency site. Node 22 recommended. Run `npm install`, copy `.env.example` to `.env`, then `npm run dev`. Build with `npm run build`. Set `VITE_API_URL` to the backend origin (no `/api`). Optionally set `VITE_WHATSAPP_NUMBER` to an approved business number, digits only; contact link stays hidden otherwise. Redeploy after changing Vite variables.

Phase 2 includes responsive branding, hash-based page navigation, services, indicative pricing, six illustrative demo pages, quotation form, consent and a basic privacy notice. Metro is a concept, not an official client website. No real contact details are invented. Before launch, review the privacy notice, pricing, business contacts and demo content. Hash routes are not independently indexable; migrate to crawlable routes and add canonical URLs/sitemap when the domain is settled.

Phase 3 adds real project links (owner supplied), CSS ambient background and `/#/admin`. The admin JWT stays in React memory; reloading signs out. Configure credentials on Railway only, never as VITE variables. Project monograms are illustrative, not screenshots.
