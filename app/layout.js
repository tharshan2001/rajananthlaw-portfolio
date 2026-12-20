import "./globals.css";
import "./fonts.css";

const SITE = "https://rajananthlaw.com/";
const OG_IMG =
  "https://images.unsplash.com/photo-1687289133469-b2a07a13b78b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200";

export const metadata = {
  title: "Law Office of Rajananth S | Immigration, Refugee & Criminal Lawyer — Scarborough, ON",
  description:
    "Law Office of Rajananth S — Toronto & Scarborough law firm specializing in Immigration, Refugee and Criminal defence. Led by Rajananth Srisachidanandam, licensed Ontario Barrister & Solicitor. Book a free consultation.",
  keywords:
    "immigration lawyer Toronto, refugee lawyer Scarborough, criminal defence lawyer Ontario, Law Office of Rajananth S, permanent residency, bail hearings, judicial review, PRRA",
  authors: [{ name: "Law Office of Rajananth S" }],
  alternates: { canonical: SITE },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: "Law Office of Rajananth S | Immigration, Refugee & Criminal Law — Ontario",
    description:
      "A fierce commitment to human rights and expanded access to justice. Immigration, Refugee & Criminal law in Scarborough, Ontario.",
    images: [OG_IMG],
    url: SITE,
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajananth Law | Immigration, Refugee & Criminal Law",
    description: "A fierce commitment to human rights and expanded access to justice.",
    images: [],
  },
};

export const viewport = { themeColor: "#0B192C", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Law Office of Rajananth S",
  description:
    "Immigration, Refugee and Criminal law firm in Scarborough, Ontario, led by Rajananth Srisachidanandam, licensed Ontario Barrister & Solicitor.",
  url: SITE,
  telephone: "+16479864500",
  email: "law@rajananthlaw.com",
  priceRange: "$$",
  areaServed: "Ontario, Canada",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2020 Brimley Rd",
    addressLocality: "Scarborough",
    addressRegion: "ON",
    postalCode: "M1S 4R7",
    addressCountry: "CA",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  founder: { "@type": "Person", name: "Rajananth Srisachidanandam", jobTitle: "Barrister & Solicitor" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" imageSrcSet="/img/hero-800.jpg 800w, /img/hero-1200.jpg 1200w, /img/hero-1800.jpg 1800w" imageSizes="(min-width: 768px) 54vw, 100vw" fetchPriority="high" />
        <link rel="preload" href="/fonts/CormorantGaramond-normal-300.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Manrope-normal-300.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/IBMPlexMono-normal-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
