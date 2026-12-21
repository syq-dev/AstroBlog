import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional()
  }),
});

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional()
  }),
});

const link = z.object({ label: z.string(), href: z.string().url().optional() });

const videos = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    episode: z.number(),
    youtubeId: z.string(),
    duration: z.string(),
    thumb: z.string(), // file stem in /public/videos, e.g. ep1-thumb-B
    chapters: z.array(z.object({ t: z.number(), label: z.string() })),
    mentioned: z.array(link).default([]),
    sources: z.array(link).default([]),
    credits: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, projects, videos };
