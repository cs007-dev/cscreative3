import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Shorter title for cards; falls back to title */
      cardTitle: z.string().optional(),
      category: z.string(),
      client: z.string(),
      summary: z.string(),
      disciplines: z.array(z.enum(['Marketing', 'Retail Media', 'Motion & Video', 'UX & Web'])),
      order: z.number(),
      featured: z.boolean().default(false),
      comingSoon: z.boolean().default(false),
      card: image(),
      hero: image().optional(),
      gallery: z
        .object({
          title: z.string(),
          items: z.array(z.object({ image: image(), caption: z.string() })),
        })
        .optional(),
      videos: z
        .object({
          title: z.string(),
          items: z.array(z.object({ vimeo: z.string(), title: z.string(), vertical: z.boolean().default(false) })),
        })
        .optional(),
    }),
});

export const collections = { work };
