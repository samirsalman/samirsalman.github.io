// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Served from the root of a GitHub user site (repo: samirsalman.github.io).
	site: 'https://samirsalman.github.io',
	// The old /about page now lives on the homepage.
	redirects: { '/about': '/' },
	integrations: [mdx(), sitemap()],
});
