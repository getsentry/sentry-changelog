import { withSentryConfig } from "@sentry/nextjs/config";
import { HTML_LIMITED_BOT_UA_RE_STRING } from "next/dist/shared/lib/router/utils/is-bot.js";
import { MARKDOWN_REWRITES } from "./src/lib/markdown-rewrites.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  trailingSlash: true,
  // sentry.io proxies /changelog/ to this app, so load the JS and CSS chunks
  // from /changelog/_next/. Next.js adds the rewrite to /_next/ itself.
  assetPrefix: "/changelog",
  // The index's title and canonical depend on ?page=, so Next.js streams them
  // after the page. These bots get them in <head> instead. Next.js leaves out
  // Googlebot because it runs JavaScript, but it shouldn't have to here.
  htmlLimitedBots: new RegExp(`Googlebot|${HTML_LIMITED_BOT_UA_RE_STRING}`),
  transpilePackages: ["next-mdx-remote"],
  outputFileTracingIncludes: {
    "/changelog": ["./content/changelog/**/*"],
    "/changelog/**": ["./content/changelog/**/*"],
    "/api/changelog/**": ["./content/changelog/**/*"],
    "/api/changelogs": ["./content/changelog/**/*"],
    "/api/changelogs/**": ["./content/changelog/**/*"],
  },
  images: {
    // assetPrefix does not apply to the image optimizer.
    path: "/changelog/_next/image",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
  // sentry.io only proxies /changelog/ to this app, so entry images in
  // public/img need a path under it. See src/server/rehype-changelog-asset-paths.ts.
  // The same applies to the menu icons in public/nav-icons.
  async rewrites() {
    return [
      { source: "/changelog/img/:path*", destination: "/img/:path*" },
      {
        source: "/changelog/nav-icons/:path*",
        destination: "/nav-icons/:path*",
      },
      ...MARKDOWN_REWRITES,
    ];
  },
  async redirects() {
    return [
      // sentry.io/changelog/ is the canonical URL, so send pages on
      // changelog.sentry.dev there. sentry.io proxies to this app through
      // sentry-changelog.sentry.dev, which keeps serving pages. The API and
      // static files stay on changelog.sentry.dev: getsentry and sentry.io
      // pages load them from there.
      {
        source: "/",
        has: [{ type: "host", value: "changelog.sentry.dev" }],
        destination: "https://sentry.io/changelog/",
        permanent: true,
      },
      {
        source: "/changelog/:path(.*)",
        has: [{ type: "host", value: "changelog.sentry.dev" }],
        destination: "https://sentry.io/changelog/:path",
        permanent: true,
      },
      {
        source: "/",
        destination: "/changelog",
        permanent: true,
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  org: "sentry",
  project: "changelog",

  // Suppresses source map uploading logs during build
  silent: !process.env.CI,

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route Sentry events through the server to avoid ad blockers. The path must
  // be under /changelog/, the only prefix sentry.io proxies to this app.
  tunnelRoute: "/changelog/sentry-tunnel",

  // Marks first-party code for `thirdPartyErrorFilterIntegration`
  applicationKey: "sentry-changelog",

  _experimental: {
    thirdPartyOriginStackFrames: true,
    turbopackReactComponentAnnotation: {
      enabled: true,
    },
  },
});
