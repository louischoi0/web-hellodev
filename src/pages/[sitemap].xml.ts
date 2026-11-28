// Emits /sitemap.xml only when site.url is set; a sitemap needs absolute URLs.
// Every page is listed once per language, each with links to its translations.
import { site } from '../site';
import { defaultLocale, dicts, localePath, locales } from '../i18n';
import { getProjects } from '../i18n/projects';

export function getStaticPaths() {
  return site.url ? [{ params: { sitemap: 'sitemap' } }] : [];
}

export async function GET() {
  const projects = (await getProjects(defaultLocale)).filter((p) => p.entry.data.caseStudy);
  const paths = ['/', '/services/', '/kdbs/', '/all-about-database/', '/tools/', '/about/', '/projects/', ...projects.map((p) => `/projects/${p.slug}/`)];
  const urls = paths
    .flatMap((path) =>
      locales.map((locale) => {
        const links = locales
          .map((l) => `    <xhtml:link rel="alternate" hreflang="${dicts[l].htmlLang}" href="${site.url}${localePath(l, path)}"/>`)
          .join('\n');
        return `  <url>\n    <loc>${site.url}${localePath(locale, path)}</loc>\n${links}\n  </url>`;
      }),
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  );
}
