# Trust Group Foundation — Official Website (Option 2 Architecture)

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, following the Option 2 institutional scope:

- **Independent Social Identity:** 8 primary navigation sections (`About Us`, `Our Initiatives`, `Events & Activities`, `Our Impact`, `Insight`, `Press / Media`, `Governance & Disclosures`, `Contact Us`) with zero commercial fintech links.
- **7 Dedicated Initiative Pages:** Dynamic route `/initiatives/[slug]` structured for social issue, objectives, programme details, geographical coverage, measurable outcomes, supporting media, related publications, and FAQs.
- **SEO & GEO Ready:** Canonical URLs, semantic HTML, auto-generated `sitemap.xml`, AI-crawler-friendly `robots.txt`, and JSON-LD structured data (`NGO`, `Article`, `Event`, `FAQPage`).
- **CMS-Ready Data Layer:** All content lives in `src/data/foundation.ts` so it can be swapped cleanly with Sanity, Strapi, or any headless CMS.

## Run Locally

```bash
cd trust-group-foundation
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run lint
npm run build
npm run start
```
