# Rajananth Law — Next.js

Next.js 15 (App Router) recreation of rajananthlaw.com.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- `components/Site.jsx` — all sections (hero, marquee, practice, about, approach, FAQ, contact, footer, booking dialog)
- `app/globals.css` — the site's compiled Tailwind stylesheet, used as-is for pixel parity
- `app/layout.js` — metadata, Open Graph, JSON-LD, Google Fonts
- Stack matches the original: framer-motion, react-fast-marquee, lenis, Radix accordion/dialog, lucide-react
- Analytics (PostHog / Emergent) from the original is intentionally not included.
