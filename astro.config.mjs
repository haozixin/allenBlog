import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://haozixin.github.io',
  base: '/allenBlog',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'zh'] },
  integrations: [mdx()],
});
