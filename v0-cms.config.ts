import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    "selected-work": defineCollection({
      label: "Selected Work & Credits",
      titleField: "shortTitle",
      sortBy: "order",
      schema: z.object({
        title: z.string().min(1),
        shortTitle: z.string().min(1),
        kind: z.enum(["featured-series", "featured-score", "imdb-credit"]),
        artworkUrl: fields.url().optional(),
        seriwaveUrl: fields.url().optional(),
        format: z.string().optional(),
        year: z.string().optional(),
        role: z.string().optional(),
        videoId: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
        videoUrl: fields.url().optional(),
        imdbUrl: fields.url().optional(),
        order: z.number().default(0),
        status: z.enum(["draft", "published"]).default("draft"),
      }),
    }),
    about: defineCollection({
      label: "About",
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        status: z.enum(["draft", "published"]).default("draft"),
      }),
    }),
  },
})
