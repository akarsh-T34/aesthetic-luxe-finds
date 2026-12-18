import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { ROOM_MAKEOVERS } from "@/data/makeovers";
import { BLOG_ARTICLES } from "@/data/articles";
import { getSiteUrl } from "@/lib/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const base = getSiteUrl();
  const prefix = base || "";
  const staticModified = "2026-12-18";

  const staticRoutes = [
    "",
    "/shop",
    "/the-finds",
    "/budget-finds",
    "/collections",
    "/room-makeovers",
    "/inspiration",
    "/about",
    "/contact",
    "/privacy-policy",
    "/affiliate-disclosure",
    "/terms",
  ].map((path) => ({
    url: `${prefix}${path || "/"}`,
    lastModified: staticModified,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${prefix}/shop/${c.slug}`,
    lastModified: staticModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${prefix}/products/${p.slug}`,
    lastModified: p.lastUpdated,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const collectionRoutes = COLLECTIONS.map((c) => ({
    url: `${prefix}/collections/${c.slug}`,
    lastModified: c.lastUpdated,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const makeoverRoutes = ROOM_MAKEOVERS.map((m) => ({
    url: `${prefix}/room-makeovers/${m.slug}`,
    lastModified: m.lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const articleRoutes = BLOG_ARTICLES.map((a) => ({
    url: `${prefix}/inspiration/${a.slug}`,
    lastModified: a.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...collectionRoutes,
    ...makeoverRoutes,
    ...articleRoutes,
  ];
}
