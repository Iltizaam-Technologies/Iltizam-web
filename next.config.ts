import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces .next/standalone for cPanel / VPS deploy bundles
  output: "standalone",

  poweredByHeader: false,

  // The admin login cookie only works on the same domain as the server (iltizaamai.com.ng), so
  // the admin area cannot stay signed in on iltizaam.com.
  async redirects() {
    return [
      {
        source: "/admin/:path*",
        has: [{ type: "host", value: "(?:www\\.)?iltizaam\\.com" }],
        destination: "https://www.iltizaamai.com.ng/admin/:path*",
        permanent: false,
      },
    ];
  },

  turbopack: {
    root: process.cwd(),
  },

  images: {
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "true",
  },
};

export default nextConfig;
