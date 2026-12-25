# ADWebTechSolutions frontend

React + Vite agency site. Node 22 recommended. Run `npm install`, copy `.env.example` to `.env`, then `npm run dev`. Build with `npm run build`. Set `VITE_API_URL` to the backend origin (no `/api`). Optionally set `VITE_WHATSAPP_NUMBER` to an approved business number, digits only; contact link stays hidden otherwise. Redeploy after changing Vite variables.

Phase 2 includes responsive branding, hash-based page navigation, services, indicative pricing, six illustrative demo pages, quotation form, consent and a basic privacy notice. Metro is a concept, not an official client website. No real contact details are invented. Before launch, review the privacy notice, pricing, business contacts and demo content. Hash routes are not independently indexable; migrate to crawlable routes and add canonical URLs/sitemap when the domain is settled.

Phase 3 adds real project links (owner supplied), CSS ambient background and `/#/admin`. The admin JWT stays in React memory; reloading signs out. Configure credentials on Railway only, never as VITE variables. Project monograms are illustrative, not screenshots.

### Project homepage screenshots
Place the supplied cropped WebP screenshots in `public/projects/` as `ownmymedicine.webp`, `owntag.webp`, and `portfoliocv.webp`. They appear in both homepage and portfolio cards. If an asset is unavailable, the card displays a local reconstructed homepage illustration. The screenshots should contain only website content, without browser or desktop chrome.

Phase 4.1: dedicated owner workspace at `/#/admin`, real overview statistics, server-side search, status filtering, private notes and follow-up dates. Requires the corresponding backend PR. Merge backend first. No new environment variables.


## Project showcase categories
The initial catalogue contains three Business Websites (owntag.in, ownmymedicine.in, portfoliocv.in) and three Personal Branding & Portfolios websites (vajrabilash.in, revathiyeduri.in, teamjayadeepika.com). Both homepage and portfolio use the same grouped cards. The owner can change categories in Website content → Portfolio projects. Legacy entries are categorized by known domain; unknown entries appear under Other Websites until classified. Published CMS snapshots continue to take precedence over the initial catalogue, including intentional removals; add the new websites in the CMS if using a previously published snapshot. Personal projects use simple link previews until real screenshots are supplied. Deploy the compatible backend content validation change before the frontend. No database schema or environment changes.

## Phase 4.3: Website content management
Sign in to the owner workspace and open Website content. Edit portfolio projects, demo pages, services, pricing and genuine testimonials. Draft edits live in the current browser view until Publish changes is confirmed; navigating away discards unsaved drafts. Existing hardcoded content is the initial template. Upload PNG/JPEG/WebP screenshots (browser compresses to WebP), or enter an HTTPS image URL. The published site fetches the CMS snapshot on page navigation or reload, with a visible stale-content notice on failure. Requires the corresponding backend release. No additional environment variables.

## Phase 4.4 billing
Owner workspace adds Quotations, Invoices, Payments and live billing summary. Create a client first, then create a quotation or invoice and optionally link a project. Save draft, review, issue, and mark a quotation accepted to create a draft invoice. Use Print / Save as PDF in the document view, then share the saved PDF manually via WhatsApp or email. Record only payments actually received; no payment gateway or automatic sending. Browser totals are estimates; saved server values are authoritative. This is not a GST tax invoice generator. Merge and deploy backend first; browser print testing is required. No additional environment variables.

## Phase 4.5 analytics
The private Analytics sidebar module shows 3-, 6- or 12-month invoice and payment charts, data tables, aggregate CSV export, all-time closed-lead win rate and an action centre for overdue invoices, lead follow-ups and project deadlines. Amounts come from the backend; no fake data or profit estimates. Alerts are on-screen only, not automatic notifications. Requires corresponding backend release first; no new environment variables.

## Phase 5: Customer portal
The public footer links to #/customer. In the admin Customer portal section, choose an existing client, verify their email and generate an activation code. Share the code privately; the customer chooses a password and signs in. Customers can read their own project progress, published updates and HTTPS preview links, issued quotations/invoices with browser PDF printing, and recorded payments. No self-registration, direct online payment or customer quote acceptance yet. The owner retains control of billing. Login sessions are kept in memory. Requires corresponding backend release first. No new variables.

## Phase 6.1: AI Studio
The owner sidebar includes seven drafting tools for requirements, quotations, website copy, SEO, outreach, project plans and support replies. Choose English, Telugu or bilingual, supply verified non-sensitive business facts, confirm external AI processing, and review/edit/copy the result. Backend configuration is required for live generation. AI output never automatically publishes or issues a quotation. No new frontend environment variables.

## Phase 6.2: Public website assistant
The floating assistant is available on public pages, not admin/customer workspaces. Visitors can ask about services, packages, portfolio and quotations, with published-information results and source links. Optional AI generation requires backend enablement and visitor consent. The UI holds recent messages in memory and does not automatically submit enquiries. The privacy notice explains external processing. No new frontend variables. Deploy the corresponding backend first.

## Phase 7.1–7.2: Industry packages and live concepts
Homepage and portfolio display dedicated industry packages and live concept links; prices are editable via Website content. Existing CMS snapshots receive defaults for missing arrays only. Publish empty arrays to hide a section. The initial branded demo links are proposal concepts, not completed client engagements; confirm permission before public promotion. Final order-management integrations, hosting, maintenance, payment and delivery scope are agreed separately. Upload optional screenshots in the CMS. No new environment variables. Deploy backend before frontend.

## Phase 7.3: Search visibility
The production build now generates static HTML for the main public pages, three industry/local landing pages, private login shells, a 404 page, sitemap.xml and robots.txt. Vercel cleanUrls serves the HTML at normal paths. The React app replaces the static HTML on startup and fetches current published CMS content; at production build time a best-effort public CMS snapshot is used for initial HTML. Static snapshots are refreshed on the next build, not automatically on CMS publication. Existing hash links work, including old admin/customer links and smooth homepage section navigation. Individual CMS-driven service and demo detail pages still use legacy hash links; the sitemap contains stable marketing routes only. Login/portal and privacy pages use noindex and are omitted from the sitemap; backend authentication is unchanged. No credentials or private data are pre-rendered.
Default canonical origin: https://adwebtechsolutions-frontend.vercel.app. If a custom domain is configured, set VITE_SITE_ORIGIN to that HTTPS origin (without trailing slash) and rebuild. Optional GOOGLE_SITE_VERIFICATION accepts only the Search Console HTML meta verification token, not the full tag. After production deployment, add the canonical URL-prefix property in Google Search Console, verify ownership, submit sitemap.xml and request indexing for the main pages. No ranking or indexing guarantee. Build and browser navigation checks must pass before release.

## Phase 7.4: Browser hardening and performance
Vercel headers restrict scripts to the same origin, disallow framing and plugins, set HTTPS transport and referrer policy, and disable unnecessary browser permissions. Existing inline styles and HTTPS/data/blob images remain permitted. CSP connect-src allows the current production Railway backend and same origin; update vercel.json if the backend origin changes. Admin/customer login pages use no-store and noindex. Private dashboards are lazy-loaded, and assistant availability is requested only after opening the chat. Production browser smoke tests are required after merge; no measured performance gain or complete security certification is claimed. No required variables.

## Phase 8: Commercial launch preparation
New /maintenance and /service-policy pages describe optional care plans and the project process. Proposed starting prices are INR 499/month and INR 999/month, with custom application care and annual quotes by agreement. Owner should approve scope and rates before merge. The service process is not a substitute for reviewed legal terms or an accepted project agreement. No auto-billing is implemented. 

### Release validation
- Frontend CI builds static pages and runs Chromium browser scenarios against mocked API responses. No customer or production data is written. The browser tests cover marketing routes, legacy admin navigation, customer activation UI, enquiry submission, public assistant and mobile scrolling.
- After deployment, GitHub Actions > Production read-only smoke checks > Run workflow (main) checks actual production URLs, headers, SEO files, health, CORS, and anonymous access restrictions. It does not sign in, send enquiries or use paid AI.
- Before accepting real customer orders: manually test owner login, enquiry-to-client workflow, project updates, quotations, invoices, recorded payments, PDF exports, two separate test customer accounts (cross-client isolation), and AI configuration if enabled. Back up PostgreSQL and verify restore procedures. Use test records with permission and avoid issuing real invoices during testing.
- Review permissions for all branded demos and confirm ownership of product images and published content.
- Obtain owner approval of commercial terms, privacy and refund arrangements and any applicable legal/tax obligations. Confirm hosting and renewal costs, support limits and real delivery/payment integration scope in writing.
- Connect a custom domain only after choosing and owning it. Update VITE_SITE_ORIGIN, backend FRONTEND_ORIGIN, and relevant security configuration as needed; verify links and Google Search Console ownership and submit the sitemap.
- Confirm production capacity and billing before commercial launch. Monitor uptime and error rates. Paid public AI remains disabled unless separate spending and abuse protections have been configured.

No new backend release or required environment variables for this PR. Browser tests are a regression baseline, not an independent security assessment or complete production certification.

## Phase 9.1: Lead-to-client handoff
Open an enquiry in the owner dashboard and click Review client link. Review matching clients by exact email and explicitly select a link, or explicitly create a new linked client when there are no matches. Lead stage, private notes and follow-up date are unchanged; no project, invitation, payment or external message is created. A linked client is shown in the enquiry and can be managed in the existing client directory. Deploy the corresponding backend first. Tests use mocked APIs; authenticated preview/production checks remain necessary.
