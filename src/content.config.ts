import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	// Every .md / .mdx file in src/content/blog/ is a post.
	// Files starting with "_" (like _template.md) are ignored.
	loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		// Drafts show up in `npm run dev` but are never published.
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };

