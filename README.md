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
