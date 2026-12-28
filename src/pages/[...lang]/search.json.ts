import type { APIContext } from 'astro';
import { href, langPaths, tagLabel, ui, type Lang } from '../../i18n';
import { getPosts, postPath } from '../../lib/posts';

export const getStaticPaths = () => langPaths();

/** Reduce MDX to searchable words. */
const plain = (body = '') =>
  body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*`\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export async function GET({ props }: APIContext<{ lang: Lang }>) {
  const { lang } = props;
  const posts = await getPosts(lang);
  return Response.json(
    posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      url: href(lang, postPath(post)),
      category: ui[lang].categories[post.data.category],
      tags: post.data.tags.flatMap((tag) => [tag, tagLabel(lang, tag)]).join(' '),
      text: plain(post.body),
    })),
  );
}
