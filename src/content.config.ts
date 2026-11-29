import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "content/blog", pattern: "*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date_published: z.coerce.date(),
    date_modified: z.coerce.date().optional(),
  }),
});

export const collections = { blog };
