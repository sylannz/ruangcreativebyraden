import { z, defineCollection } from "astro:content";

// 1. Definisikan isi Portofolio itu harus punya apa aja
const portfolioCollection = defineCollection({
  type: "content", // Tipe konten (artikel/postingan)
  schema: z.object({
    title: z.string(), // Harus punya Judul (teks)
    image: z.string(), // Harus punya Gambar (path)
    category: z.string(), // Harus punya Kategori (teks)
    description: z.string().optional(), // Deskripsi (boleh ada boleh enggak)
  }),
});

// 2. Export biar bisa dibaca Astro
export const collections = {
  portfolio: portfolioCollection,
};
