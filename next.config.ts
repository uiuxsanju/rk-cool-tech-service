import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Canonical domain: https://rkcooltechservices.in
  // www and the old acservicevizag.in domain both 301 to the canonical domain, path preserved.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.rkcooltechservices.in" }],
        destination: "https://rkcooltechservices.in/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(www\\.)?acservicevizag\\.in" }],
        destination: "https://rkcooltechservices.in/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
