# Allen's blog

Personal portfolio and blog in English and Simplified Chinese, built with [Astro](https://astro.build).

Live site: https://haozixin.github.io/allenBlog/

## Run locally

```bash
nvm use        # Node 24, from .nvmrc
npm install    # first time only
npm run dev    # http://localhost:4321/allenBlog/
```

`npm run build` type-checks the project and writes the site to `dist/`.

## Structure

```
public/              files served as they are (CV, PDFs, favicon)
src/
  assets/            images that are optimised at build time
  components/        directory, search, PDF viewer, illustrations
  content/
    about/           about page: en.md, zh.md
    posts/en, zh/    posts
  layouts/           page frame: header, directory, footer
  lib/               post queries, canvas animation
  pages/             routes
  styles/            global styles
  content.config.ts  fields every post must have
  i18n.ts            interface text, categories and tag names
```

## Add a post

1. Create `src/content/posts/en/My_Post.mdx`. The file name becomes the URL.
2. Create the translation under the same file name in `src/content/posts/zh/`.
3. Fill in the front matter:

```yaml
---
title: "Title"
description: "One sentence, shown in lists and search."
date: 2026-01-31
category: work          # case | work | research | paper | competition | program
tags: [Python, API]     # English names; Chinese labels live in src/i18n.ts
featured: 1             # optional: position on the home page
result: "Kaggle bronze medal"   # shown next to a featured post
---
```

Both languages need every post: the language switch links to the same file name.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`.
The repository setting Pages > Source must be "GitHub Actions".
