import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type Post = CollectionEntry<'posts'>;

/** Posts in one language, newest first. Posts from the same day follow their home page order. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('posts', ({ id }) => id.startsWith(`${lang}/`));
  return posts.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() ||
      (a.data.featured ?? 0) - (b.data.featured ?? 0) ||
      a.id.localeCompare(b.id),
  );
}

export const slugOf = (post: Post) => post.id.split('/')[1]!;
export const postPath = (post: Post) => `${slugOf(post)}/`;
