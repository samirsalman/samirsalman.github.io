// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://samirsalman.github.io/web-site',
	base: '/web-site',
	// The old /about page now lives on the homepage.
	redirects: { '/about': '/' },
	integrations: [mdx(), sitemap()],
});
