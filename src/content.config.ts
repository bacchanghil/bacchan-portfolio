import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const art = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/art' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      series: z.string().optional(),
      medium: z.string().optional(),
      notes: z.string().optional(),
      image: image(),
      alt: z.string().optional(),
    }),
});

export const collections = { art };
