import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const image = z.object({ src: z.string(), srcset: z.string().default(""), sizes: z.string().default(""), alt: z.string().default("") });

/** Services. One Markdown file per entry in src/content/services/ (the file name is the URL: /service/<file>). */
const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    /** Lower numbers come first in lists. */
    order: z.number(),
    /** Statement under the title; also the meta description. */
    summary: z.string().default(""),
    /** Background image of the page header. */
    hero: z.string().default(""),
    /** Text on the service cards. */
    excerpt: z.string().default(""),

    /** The image each list shows (lists use their own crops). */
    cards: z.record(z.string(), image.partial()).default({}),
    /** Entries listed at the bottom of the page: file names (empty = the next ones in order). */
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** News posts. One Markdown file per entry in src/content/posts/ (the file name is the URL: /post/<file>). */
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    /** Lower numbers come first in lists. */
    order: z.number(),
    date: z.string().default(""),
    /** Background image of the page header. */
    hero: z.string().default(""),
    excerpt: z.string().default(""),
    /** The image each list shows (lists use their own crops). */
    cards: z.record(z.string(), image.partial()).default({}),
    /** Entries listed at the bottom of the page: file names (empty = the next ones in order). */
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Packages (the shop products of the original; no checkout in this theme). One Markdown file per entry in src/content/products/ (the file name is the URL: /product/<file>). */
const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: z.object({
    title: z.string(),
    /** Lower numbers come first in lists. */
    order: z.number(),
    summary: z.string().default(""),
    /** Price shown on the card and the page. */
    price: z.string().default(""),
    /** The plan picker and buttons (HTML). */
    options: z.string().default(""),
    /** "What's included" list on the Packages cards (HTML). */
    features: z.string().default(""),
    /** Text on the Packages cards. */
    cardSummary: z.string().default(""),
    excerpt: z.string().default(""),
    /** The image each list shows (lists use their own crops). */
    cards: z.record(z.string(), image.partial()).default({}),
    /** Entries listed at the bottom of the page: file names (empty = the next ones in order). */
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { services, posts, products };
