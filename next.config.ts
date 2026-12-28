import type { NextConfig } from "next";
import { permanentRedirects } from "./src/data/redirects";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  enablePrerenderSourceMaps: false,
  experimental: {
    serverMinification: true,
    serverSourceMaps: false,
  },
  async redirects() {
    return permanentRedirects.map(({ source, destination }) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        // Which commit this deployment was built from; scripts/seo-live-check.sh reads it.
        { key: "X-Site-Version", value: process.env.VERCEL_GIT_COMMIT_SHA || "unknown" },
      ],
    }];
  },
};

export default nextConfig;
