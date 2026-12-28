import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { href, langPaths, ui, type Lang } from '../../i18n';
import { getPosts, postPath } from '../../lib/posts';

export const getStaticPaths = () => langPaths();

export async function GET({ props, site }: APIContext<{ lang: Lang }>) {
  const { lang } = props;
  const posts = await getPosts(lang);
  return rss({
    title: ui[lang].siteTitle,
    description: ui[lang].siteDescription,
    site: new URL(href(lang), site).href,
    customData: `<language>${ui[lang].htmlLang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: href(lang, postPath(post)),
    })),
  });
}
