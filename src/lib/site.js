/** Canonical site URL (trailing slash) and deploy base path, shared across app files. */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://rajananthlaw.com").replace(/\/?$/, "/");
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
