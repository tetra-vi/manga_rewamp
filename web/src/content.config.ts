import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Farm', 'Company', 'Community', 'Announcements']),
    cover: z.string(), // name of an image in src/assets/photos (without extension)
    summary: z.string(),
    author: z.string().default('Mankatha team'),
  }),
});

export const collections = { updates };
