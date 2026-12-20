import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isExport = process.env.NEXT_OUTPUT === "export";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  compress: true,
  ...(isExport
    ? { output: "export", basePath, images: { unoptimized: true }, trailingSlash: true }
    : {
        async headers() {
          return [
            {
              source: "/img/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ];
        },
      }),
};
export default nextConfig;
