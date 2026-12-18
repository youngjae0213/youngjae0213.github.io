import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { existsSync } from 'node:fs';

const text = z.string().trim().min(1);
const optionalText = z.string().trim().nullish();
const asset = z.string().regex(/^\/uploads\/[\w%./-]+$/).refine((path) => !path.includes('..'));
const figure = z.object({
  image: asset,
  alt: text,
  caption: optionalText,
  credit: optionalText,
  source: optionalText,
  layout: z.enum(['centered', 'diagram']).nullish(),
});
const link = z.object({ label: text, url: text });
const project = z.object({
  title: text,
  shortTitle: optionalText,
  subtitle: optionalText,
  summary: text,
  status: optionalText,
  duration: optionalText,
  released: optionalText,
  institution: optionalText,
  team: z.array(text).nullish(),
  role: optionalText,
  categories: z.array(text).min(1),
  tags: z.array(text).default([]),
  featured: z.boolean().default(false),
  order: z.number().int().default(100),
  published: z.boolean().default(false),
  cover: figure.nullish(),
  cardImage: figure.pick({ image: true, alt: true, credit: true }).extend({
    contain: z.boolean().default(false),
  }).nullish(),
  demoVideo: asset.refine((path) => /\.mp4$/i.test(path)).nullish(),
  gallery: z.array(figure).nullish(),
  figures: z.array(figure).nullish(),
  videos: z.array(link).nullish(),
  documents: z.array(z.object({ label: text, file: asset })).nullish(),
  github: optionalText,
  references: z.array(link).nullish(),
  links: z.array(link).nullish(),
});

const reviewing = import.meta.env.MODE === 'review';
const reviewBase = './review-content/projects';
const reviewLoader = reviewing && existsSync(reviewBase)
  ? glob({ base: reviewBase, pattern: '*.md' })
  : async () => [];
export const collections = {
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '*.md' }),
    schema: project,
  }),
  reviewProjects: defineCollection({ loader: reviewLoader, schema: project }),
};
