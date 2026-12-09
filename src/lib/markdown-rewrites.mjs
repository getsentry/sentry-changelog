// Public URLs of the Markdown copies (see markdown-urls.ts) to the routes in
// src/app/api/. sentry.io's nginx sends only /changelog/ to this app.
// Plain JS so next.config.mjs can import it.
export const MARKDOWN_REWRITES = [
  { source: "/changelog/markdown", destination: "/api/changelog/markdown" },
  {
    source: "/changelog/:slug/markdown",
    destination: "/api/changelog/:slug/markdown",
  },
];
