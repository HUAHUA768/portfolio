import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().optional().default('未分类'),
    original: z.string().url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    year: z.string(),
    stack: z.array(z.string()),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    status: z.string().optional(),
    order: z.number().default(99),
  }),
});

const shares = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/shares' }),
  schema: z.object({
    name: z.string(),
    url: z.string().url(),
    logo: z.string().optional(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    stars: z.number().min(0).max(5).default(0),
    order: z.number().default(99),
  }),
});

export const collections = { projects, posts, shares };
