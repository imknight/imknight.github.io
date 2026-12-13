import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { PRODUCT_STATUSES } from "./consts";

const logs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/logs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/products" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    link: z.url(),
    status: z.enum(PRODUCT_STATUSES),
    platform: z.string().optional(),
    pricing: z.enum(["Free", "Paid"]).optional(),
    openSource: z.boolean().default(false),
    featured: z.number().int().positive().optional(),
    draft: z.boolean().optional(),
    date: z.coerce.date(),
  }),
});

export const collections = { logs, products };
