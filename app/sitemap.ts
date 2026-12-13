import type { MetadataRoute } from "next";
import { getAllProducts, getAllCategories } from "@/features/product/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://anteiku.com";

  // If the database is unreachable (e.g. CI has no database, or an outage),
  // still emit the static routes instead of failing the route/build.
  let products: Awaited<ReturnType<typeof getAllProducts>> = [];
  let categories: Awaited<ReturnType<typeof getAllCategories>> = [];
  try {
    [products, categories] = await Promise.all([
      getAllProducts(),
      getAllCategories(),
    ]);
  } catch (error) {
    console.error("Failed to build sitemap from the database", error);
  }

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${base}/shop?category=${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${base}/product/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
