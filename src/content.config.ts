import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pageFields = {
  lang: z.enum(['en', 'id']),
  translationKey: z.string(),
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  seoTitle: z.string(),
  seoDescription: z.string(),
  publishDate: z.coerce.date(),
  draft: z.boolean().default(false),
};

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    ...pageFields,
    topic: z.string(),
    youtubeUrl: z.string().url().optional(),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    ...pageFields,
    client: z.string(),
    industry: z.string(),
    resultHeadline: z.string(),
    challenge: z.string(),
    learned: z.string(),
    earlyStage: z.boolean().default(true),
    metrics: z.array(z.object({
      label: z.string(),
      before: z.string(),
      after: z.string(),
      note: z.string().optional(),
    })),
  }),
});

export const collections = { blog, caseStudies };
