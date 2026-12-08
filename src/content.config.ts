import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const ratgeber = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ratgeber' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['regensburg', 'petit-bateau', 'baby', 'mama', 'pflege', 'erstausstattung']),
    kurz: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    image: z.string().default('/images/bb_h26_l25.jpg'),
    minutes: z.number().default(5),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    featured: z.boolean().default(false),
  }),
});

export const collections = { ratgeber };

export const categories: Record<string, string> = {
  regensburg: 'Regensburg',
  'petit-bateau': 'Petit Bateau',
  baby: 'Baby',
  mama: 'Junge Mütter',
  pflege: 'Waschen und Pflege',
  erstausstattung: 'Erstausstattung',
};
