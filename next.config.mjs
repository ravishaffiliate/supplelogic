// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produce a self-contained server build (.next/standalone) so Node hosts
  // like Hostinger can run the app without the full node_modules tree.
  output: "standalone",

  // Tree-shake large icon and animation libraries down to the symbols
  // actually imported. Cuts client bundles meaningfully.
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },

  // Use Next.js image optimization for cloudinary + own domain.
  // `domains` is deprecated in favor of `remotePatterns`.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "supplelogic.com" },
      { protocol: "https", hostname: "www.supplelogic.com" },
    ],
  },

  // Trim source-map noise in production builds.
  productionBrowserSourceMaps: false,

  // Enforce a single canonical host. The sitemap, IndexNow and every page
  // canonical use https://www.supplelogic.com; without this 301 the bare
  // (non-www) host would serve the same pages, which Search Console reported as
  // duplicate / wrong-canonical pages.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "supplelogic.com" }],
        destination: "https://www.supplelogic.com/:path*",
        permanent: true,
      },
    ];
  },

  // Allow long-tail static assets to be cached aggressively at the edge.
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
