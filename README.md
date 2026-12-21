# Rajananth Law — Next.js

Next.js 15 (App Router) recreation of rajananthlaw.com.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

Structure:

    src/
      app/          routes: layout.js (metadata, JSON-LD), page.js, robots.js, sitemap.js
      components/   Site.jsx (all sections), icons.js
      lib/          content.js (practice areas, FAQs), site.js (SITE url, BASE path)
      styles/       globals.css (compiled Tailwind, used as-is for pixel parity), fonts.css
      assets/fonts/ self-hosted woff2 files
    public/         favicon.svg, img/ (responsive hero/city/office, lawyer.jpg)

`@/` resolves to `src/` (see jsconfig.json).

- Stack matches the original: framer-motion, react-fast-marquee, lenis, Radix accordion/dialog, lucide-react
- Analytics (PostHog / Emergent) from the original is intentionally not included.

## Repositories

The same code is kept in two GitHub repositories:

| Remote | Repository | Role |
|---|---|---|
| `origin` | `tharshan2001/rajananthlaw-portfolio` | Primary. Pushes to `main` deploy to the VPS and the GitHub Pages demo. |
| `client` | `rajananth1law/portfolio-rajananth-` | Mirror. Holds the same code; deploy workflows only run if their secrets are configured there. |

Push to both:

    git push origin main
    git push client main

## Deployment

Production is https://rajananthlaw.com, a static export (`NEXT_OUTPUT=export`) copied to the VPS by `.github/workflows/deploy-vps.yml`.
It needs the repository secrets `VPS_HOST`, `VPS_USER` and `VPS_SSH_KEY`. A manual alternative is `deploy/deploy.sh user@host`.
The GitHub Pages copy (`.github/workflows/pages.yml`) is a noindex demo. A full handover (DNS, server, secrets, open items) is in the handover PDF.
