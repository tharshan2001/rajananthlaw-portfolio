import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function robots() {
  // The GitHub Pages demo is a copy: keep it out of search engines.
  if (process.env.NEXT_PUBLIC_DEMO) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}sitemap.xml` };
}
