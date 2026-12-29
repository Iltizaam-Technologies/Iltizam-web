import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces .next/standalone for cPanel / VPS deploy bundles
  output: "standalone",

  poweredByHeader: false,

  // On iltizaam.com the admin pages reach the server through the website itself (see
  // needsSameSite in src/lib/admin-api.ts), so the browser keeps the login cookie.
  async rewrites() {
    const api = process.env.NEXT_PUBLIC_API_URL || "https://api.iltizaamai.com.ng";
    return ["/api/admin/:path*", "/api/community/posts/:path*"].map((source) => ({
      source,
      destination: `${api}${source}`,
    }));
  },

  turbopack: {
    root: process.cwd(),
  },

  images: {
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "true",
  },
};

export default nextConfig;
