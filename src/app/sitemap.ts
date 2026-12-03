import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { categories, products } from "@/data/products";
import { publishedPosts } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const pages = ["", "/market", "/market/planner", "/chill-spot", "/wines", "/digital-solutions", "/journal", "/club", "/about", "/contact", "/policies/delivery", "/policies/privacy", "/policies/terms", "/areas/ruaka", "/areas/kiambu-road", "/areas/utawala"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: `${base}/market/category/${c.id}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...products.map((p) => ({ url: `${base}/market/product/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...publishedPosts().map((p) => ({ url: `${base}/journal/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
