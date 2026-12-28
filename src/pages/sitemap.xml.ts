import type { APIContext } from 'astro';
import { href, LANGS, ui, type Lang } from '../i18n';
import { getPosts, postPath } from '../lib/posts';

export async function GET({ site }: APIContext) {
  const posts = await getPosts('en');
  const paths = ['', 'archive/', 'tags/', 'about/', ...posts.map(postPath)];
  const url = (lang: Lang, path: string) => new URL(href(lang, path), site).href;
  const alternates = (path: string) =>
    LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${ui[l].htmlLang}" href="${url(l, path)}"/>`).join('');
  const entries = paths.flatMap((path) =>
    LANGS.map((lang) => `<url><loc>${url(lang, path)}</loc>${alternates(path)}</url>`),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
