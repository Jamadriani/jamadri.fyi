import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['Tool', 'Game', 'Jam']),
    order: z.number(),
    year: z.string(),
    role: z.string(),
    summary: z.string(),
    // The background the project brings with it. Placeholders stay grey.
    color: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { projects };
