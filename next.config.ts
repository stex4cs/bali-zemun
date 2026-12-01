import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // TEMPORARY placeholder photos (see src/lib/images.ts). Remove once real photos live in /public.
    remotePatterns: [{ protocol: "https", hostname: "assets.the-bristol.com", pathname: "/1920/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
