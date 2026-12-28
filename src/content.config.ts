import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const ideas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ideas' }),
  schema: z.object({
    titolo: z.string(),
    descrizione: z.string(),
    stato: z.enum(['to-be', 'parcheggiata', 'in-sviluppo', 'live', 'completata', 'abbandonata']),
    categoria: z.string(),
    data: z.coerce.date(),
    rilevanza: z.number().optional().default(100),
    tag: z.array(z.string()).optional().default([]),
    demo: z.string().optional(),
    commenti: z.boolean().optional().default(false),
  }),
});

// Traduzione inglese: solo testo. Stato, data, rilevanza, demo, commenti restano nel file italiano con lo stesso nome.
const ideasEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ideas-en' }),
  schema: z.object({
    titolo: z.string(),
    descrizione: z.string(),
    categoria: z.string(),
    tag: z.array(z.string()).optional(),
  }),
});

export const collections = { ideas, ideasEn };
