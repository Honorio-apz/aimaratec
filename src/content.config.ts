import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    lang: z.enum(['es', 'en']),
    slugKey: z.string(),
    code: z.string(),
    title: z.string(),
    subtitle: z.string(),
    category: z.string(),
    date: z.string(),
    readingTime: z.string(),
    status: z.string(),
    authors: z.string(),
    tags: z.array(z.string()),
    keyFindings: z.array(z.string()),
    bibtex: z.string(),
  }),
});

export const collections = { research };
