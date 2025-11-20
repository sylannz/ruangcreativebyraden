import { z, defineCollection } from "astro:content";

const portfolioCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    // Image akan berupa string path (misal: /images/uploads/foto.jpg)
    image: z.string(),
    category: z.string(),
    description: z.string().optional(),
    // Tambahkan date agar cocok dengan CMS
    date: z.date().optional(),
  }),
});

export const collections = {
  portfolio: portfolioCollection,
};
