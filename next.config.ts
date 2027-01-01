import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images as-is (plain files / Cloudflare R2) instead of Vercel's
    // Image Optimization service, whose free Hobby allowance is used up.
    // Every image on the site is already rendered unoptimized or as a plain <img>.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pub-5b1b8645ad1d4a73b3f1ce9c53f6aa22.r2.dev',
      },
    ],
  },
  async headers() {
    // Files in public/ are served with "max-age=0, must-revalidate" by default,
    // so browsers re-check them on every visit. These photos rarely change, so
    // let browsers keep them for a day and reuse them in the background for a week.
    const cache = [
      { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
    ];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/trip-stats-images/:path*", headers: cache },
    ];
  },
};

export default nextConfig;
