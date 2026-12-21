import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per project and per language:
 *   src/content/projects/fr/<slug>.md  ->  /projets/<slug>/
 *   src/content/projects/en/<slug>.md  ->  /en/projects/<slug>/
 * The same <slug> in both folders links the two translations (hreflang, language switch).
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** <meta name="description"> and social cards: aim for 120-160 characters. */
      description: z.string().min(50).max(170),
      /** One line shown on the project card. */
      summary: z.string(),
      category: z.enum(['freelance', 'startup', 'work', 'school']),
      client: z.string(),
      /** Used to sort projects (most recent first) and for structured data. */
      date: z.coerce.date(),
      /** Human-readable period shown on the page, e.g. "Juin – octobre 2024". */
      period: z.string(),
      stack: z.array(z.string()).min(1),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      /** Mark the project as featured: it is listed first. */
      featured: z.boolean().default(false),
    }),
});

export const collections = { projects };
