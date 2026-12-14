import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Canonical domain comes from NEXT_PUBLIC_SITE_URL (same value lib/site.ts uses).
  // Until it is switched, the old domain stays canonical and nothing is redirected away from it.
  // Once it is https://rkcooltechservices.in: www and the old acservicevizag.in domain 301 to it, path preserved.
  async redirects() {
    const OLD = "acservicevizag.in";
    const host = new URL(process.env.NEXT_PUBLIC_SITE_URL || `https://${OLD}`).host;
    const rules = [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: `www.${host}` }],
        destination: `https://${host}/:path*`,
        permanent: true,
      },
    ];
    if (host !== OLD) {
      rules.push({
        source: "/:path*",
        has: [{ type: "host" as const, value: "(www\\.)?acservicevizag\\.in" }],
        destination: `https://${host}/:path*`,
        permanent: true,
      });
    }
    return rules;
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
