import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './i18n';

const posts = defineCollection({
  loader: glob({
    base: './src/content/posts',
    pattern: '{en,zh}/*.{md,mdx}',
    // Keep the original letter case: file names are the public URLs.
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(CATEGORIES),
    tags: z.array(z.string()),
    // Position on the home page, within case studies or university projects.
    featured: z.number().optional(),
    result: z.string().optional(),
    // Summary at the top of a case study, for readers who only have a minute.
    caseStudy: z.object({ role: z.string(), stack: z.string(), outcome: z.string() }).optional(),
    // Adds the post to the experience timeline on the home page.
    experience: z.object({ org: z.string(), role: z.string(), period: z.string() }).optional(),
  }),
});

export const collections = { posts };
