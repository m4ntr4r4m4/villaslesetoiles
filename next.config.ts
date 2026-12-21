import type { NextConfig } from "next";

/** Old Squarespace paths → new localised routes, so existing links keep working. */
const LEGACY: Record<string, string> = {
  "/accueil": "/fr",
  "/villa-etoile-des-sables-marrakech": "/fr/domaine-etoile-des-sables-marrakech",
  "/villa-etoile-des-sables-marrakesh": "/en/domaine-etoile-des-sables-marrakech",
  "/chalet-etoile-des-neiges-megeve": "/fr/chalet-etoile-des-neiges-megeve",
  "/chalet-etoile-des-neiges-megeve1": "/en/chalet-etoile-des-neiges-megeve",
  "/villa-hatari-bali": "/fr/villa-hatari-bali",
  "/villa-hatari-bali-1": "/en/villa-hatari-bali",
  "/villa-tarita-bali": "/fr/villa-tarita-bali",
  "/villa-tarita-bali-1": "/en/villa-tarita-bali",
  "/contact": "/fr/contact",
  "/contact-form": "/en/contact",
  "/avis": "/fr/avis",
  "/reviews": "/en/reviews",
};

/**
 * The single "Villa Étoile des Sables" page became the estate, which now
 * presents Perle, Casa and Cocon des Sables. Keep links from the previous
 * build working in every language.
 */
const RENAMED = [
  { source: "/:locale(fr|en|es)/villa-etoile-des-sables-marrakech", destination: "/:locale/domaine-etoile-des-sables-marrakech" },
];

const ONLY = process.env.NEXT_PUBLIC_SITE_ONLY;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next.js upgrade reminders follow the security policy (`next upgrade --agent`).
  experimental: { agentUpgrade: "security" },
  // Lets several dev servers (e.g. single-listing previews) run side by side.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Extra hosts allowed to load dev assets, e.g. a LAN IP: DEV_ORIGINS=192.168.1.53
  allowedDevOrigins: process.env.DEV_ORIGINS?.split(",") ?? [],
  reactStrictMode: true,

  // Self-contained server bundle for the local systemd deployment. Vercel builds
  // Next natively and does not want a standalone bundle, so skip it there.
  output: process.env.VERCEL ? undefined : "standalone",
  // Without this, tracing walks up to the home directory looking for a lockfile.
  outputFileTracingRoot: process.cwd(),

  images: {
    // AVIF first: these are large photographs and the saving is worth the encode.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [400, 640, 828, 1080, 1200, 1600, 1920, 2400],
    imageSizes: [256, 384],
    minimumCacheTTL: 31536000,
    qualities: [60, 75],
  },

  async redirects() {
    return [
      // Single-listing site (NEXT_PUBLIC_SITE_ONLY): its page is the home page.
      ...(ONLY
        ? [
            { source: "/", destination: `/fr/${ONLY}`, permanent: false },
            { source: "/:locale(fr|en|es)", destination: `/:locale/${ONLY}`, permanent: false },
          ]
        : [{ source: "/", destination: "/fr", permanent: false }]),
      ...Object.entries(LEGACY).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      ...RENAMED.map((r) => ({ ...r, permanent: true })),
    ];
  },

  async headers() {
    return [
      {
        source: "/photos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
