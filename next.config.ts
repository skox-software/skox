import type { NextConfig } from "next";

/**
 * The client portal is a separate Next app, served inside this site at
 * /portal so clients never leave skoxsoftware.com. It builds and deploys on
 * its own; only these rewrites tie the two together.
 *
 * Rewrites run before dynamic routes, so /portal reaches the portal rather
 * than app/[service].
 */
const PORTAL_ORIGIN = process.env.PORTAL_ORIGIN ?? "https://portal.skoxsoftware.com";
/** Office Chief, the Ireland & Associates Surveying demo: its own Next app, built with basePath /irelandsurveying. */
const IRELAND_ORIGIN = process.env.IRELAND_ORIGIN ?? "https://quote-desk-pi.vercel.app";

/** The host the site lives on since the UnBusy cutover. skoxsoftware.com 308s here forever. */
const HOST = "https://gounbusy.com";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  async headers() {
    /* Private client mockups: never in search results. See app/robots.ts. */
    const headers = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [{ source: "/concepts/:path*", headers }, { source: "/mccaughey/:path*", headers }];
  },
  async redirects() {
    const oldHost = [{ type: "host" as const, value: "(www\\.)?skoxsoftware\\.com" }];
    return [
      /*
       * Domain cutover (SITE-PLAN §5). Everything on skoxsoftware.com moves to
       * gounbusy.com except what prospects and clients already hold links to:
       * the portal, the Ireland demo, the preview concepts (previews.skoxsoftware.com
       * proxies to /concepts here, and must not bounce the visitor to another
       * domain) and the McCaughey short link. Those stay on the address they
       * were sent.
       */
      { source: "/", has: oldHost, destination: `${HOST}/`, permanent: true },
      /*
       * The portal moves too: pages on the old host go to gounbusy.com/portal
       * (a trusted sign-in domain since 29 Oct 2026). Unsubscribe links (/u/)
       * and the API (webhooks, auth, the preview beacon) stay where they were
       * sent and registered; assets (/_next/) stay for pages already open.
       */
      {
        source: "/portal/:path((?!api/|u/|_next/).*)",
        has: oldHost,
        destination: `${HOST}/portal/:path`,
        permanent: false,
      },
      { source: "/portal", has: oldHost, destination: `${HOST}/portal`, permanent: false },
      {
        source: "/:path((?!portal(?:/|$)|irelandsurveying(?:/|$)|concepts/|mccaughey(?:/|$)|api/|_next/).*)",
        has: oldHost,
        destination: `${HOST}/:path`,
        permanent: true,
      },
      { source: "/:path*", has: [{ type: "host", value: "www.gounbusy.com" }], destination: `${HOST}/:path*`, permanent: true },

      /* The SKOX pages, retired at cutover (SITE-PLAN §3). */
      { source: "/for/property-management", destination: "/examples#property-management", permanent: true },
      { source: "/for/surveying", destination: "/examples#surveying", permanent: true },
      { source: "/for/:trade", destination: "/", permanent: true },
      {
        source: "/:slug(web-apps|dashboards|websites|customer-portals|internal-tools|integrations|mvp-development|dashboard-examples|internal-tool-examples)",
        destination: "/",
        permanent: true,
      },
      { source: "/scorecard", destination: "/chat", permanent: true },
      { source: "/scorecard/:path*", destination: "/chat", permanent: true },
      { source: "/scope-received", destination: "/review/booked", permanent: true },

      /* The trade pages and the review form, folded into the December 2026 site. */
      {
        source: "/:slug(surveying|property-management|title-and-escrow|accounting|law-offices|insurance-agencies|contractors|freight|hvac-and-plumbing)",
        destination: "/examples#:slug",
        permanent: true,
      },
      { source: "/review", destination: "/chat", permanent: true },
      { source: "/services", destination: "/#services", permanent: false },
      { source: "/favicon.ico", destination: "/icon.png", permanent: false },
      { source: "/contact", destination: "/chat", permanent: true },
      { source: "/review/booked/confirmed", destination: "/review/booked", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/portal", destination: `${PORTAL_ORIGIN}/portal` },
      { source: "/portal/:path*", destination: `${PORTAL_ORIGIN}/portal/:path*` },
      { source: "/irelandsurveying", destination: `${IRELAND_ORIGIN}/irelandsurveying` },
      { source: "/irelandsurveying/:path*", destination: `${IRELAND_ORIGIN}/irelandsurveying/:path*` },
    ];
  },
};

export default nextConfig;
