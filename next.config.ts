import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true (set by .github/workflows/pages.yml) builds a static
 * export under a sub-path. Without it (local dev, Vercel) nothing changes.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  ...(isPages ? { output: "export", basePath, trailingSlash: true } : {}),
  images: { formats: ["image/avif", "image/webp"], unoptimized: isPages },
};

export default nextConfig;
