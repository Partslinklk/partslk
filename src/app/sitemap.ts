import type { MetadataRoute } from "next";
import { readCollection } from "@/lib/db";
import type { ShopProduct } from "@/lib/products-catalog";
import { SITE_URL } from "@/lib/site-info";

// Product list comes from the database, so build it per request rather than at build time.
export const dynamic = "force-dynamic";

const PAGES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "daily" },
  { path: "/products", priority: 0.9, changeFrequency: "daily" },
  { path: "/categories", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.5, changeFrequency: "monthly" },
  { path: "/faqs", priority: 0.5, changeFrequency: "monthly" },
  { path: "/track-order", priority: 0.4, changeFrequency: "yearly" },
  { path: "/shipping-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/return-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages = PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority }));

  let products: MetadataRoute.Sitemap = [];
  try {
    const list = await readCollection<ShopProduct>("products");
    products = list
      .filter((p) => p.published !== false)
      .map((p) => ({ url: `${SITE_URL}/products/${encodeURIComponent(p.id)}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 }));
  } catch {
    // Database unreachable: still serve the static pages rather than a 500.
  }
  return [...pages, ...products];
}
