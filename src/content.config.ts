import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const ratgeber = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ratgeber' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['regensburg', 'petit-bateau', 'baby', 'mama', 'pflege', 'erstausstattung', 'anlaesse', 'kleinkind']),
    kurz: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    image: z.string().default('/images/bb_h26_l25.jpg'),
    motif: z.string().default('body'),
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
  anlaesse: 'Feste und Anlässe',
  kleinkind: 'Kleinkind und Kita',
};

export const categoryIntro: Record<string, string> = {
  anlaesse: 'Taufe, Einschulung, Geburt und Weihnachten: Ideen für Outfits und Geschenke zu den großen Tagen.',
  baby: 'Größen, Schichten, Schnitte: wie Babys warm, bequem und gut angezogen durch das erste Jahr kommen.',
  erstausstattung: 'Was Sie vor der Geburt wirklich brauchen, wann Sie kaufen und was in die Kliniktasche gehört.',
  kleinkind: 'Erste Schuhe, Kita-Start, Kindergrößen und der tägliche Kampf um die Socken.',
  'petit-bateau': 'Geschichte, Größen und Pflege der französischen Marke, die wir seit Jahren führen.',
  mama: 'Wochenbett, Stillzeit, Nachtwäsche und Anlaufstellen für junge Mütter in Regensburg.',
  pflege: 'Waschen, Flecken, Aufbewahren: damit gute Kinderkleidung lange schön bleibt.',
  regensburg: 'Unterwegs mit Kindern in der Altstadt: Weihnachtsmärkte, Regentage, Einkaufen und die Dult.',
};

export const categoryOrder = ['anlaesse', 'baby', 'erstausstattung', 'kleinkind', 'regensburg', 'petit-bateau', 'mama', 'pflege'];
