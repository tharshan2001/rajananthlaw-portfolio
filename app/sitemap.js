export const dynamic = "force-static";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://rajananthlaw.com").replace(/\/?$/, "/");

export default function sitemap() {
  return [{ url: SITE, changeFrequency: "monthly", priority: 1 }];
}
