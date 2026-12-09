// Public URLs of the Markdown copies, for the View and Copy as Markdown
// buttons. sentry.io's nginx sends only /changelog/ to this app, so these live
// under it; next.config.mjs rewrites them to the routes in src/app/api/.
export function markdownViewUrl(slug?: string): string {
  return slug ? `/changelog/${slug}/markdown/` : "/changelog/markdown/";
}
