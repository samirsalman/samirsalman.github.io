# samirsalman.github.io/web-site

Personal site and blog, built with [Astro](https://astro.build). Deployed to GitHub Pages on every push to `master`.

```bash
npm install
npm run dev      # http://localhost:4321/web-site/
npm run build
```

## Writing a post

1. Copy `src/content/blog/_template.md` to `src/content/blog/<slug>.md` (or `.mdx`).
2. Fill in the frontmatter. Leave `draft: true` while writing; drafts appear in `npm run dev` only.
3. Set `draft: false`, commit, push. The post appears on the homepage, `/blog/` and in `rss.xml`.

## Where things live

- `src/consts.ts`: name, description, email, social links
- `src/pages/index.astro`: homepage (intro, work, projects, papers)
- `src/layouts/BlogPost.astro`: post layout
- `src/styles/global.css`: all colors and type (light/dark)
- `public/resume-samir-salman.pdf`: resume linked from the homepage
