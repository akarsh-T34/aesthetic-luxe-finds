import { cacheLife, cacheTag } from "next/cache";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { ROOM_MAKEOVERS, getMakeoverBySlug } from "@/data/makeovers";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/articles";

/**
 * Cached public content accessors.
 * Decouples high-traffic public reads from origin database queries by caching at
 * Next.js/Vercel ISR layers with granular cache tags for targeted invalidation.
 */

export async function getCachedCategories() {
  "use cache";
  cacheLife("max");
  cacheTag("categories");
  return CATEGORIES;
}

export async function getCachedCategory(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("categories", `category-${slug}`);
  return getCategoryBySlug(slug);
}

export async function getCachedProducts() {
  "use cache";
  cacheLife("max");
  cacheTag("products");
  return PRODUCTS;
}

export async function getCachedProduct(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("products", `product-${slug}`);
  return getProductBySlug(slug);
}

export async function getCachedCollections() {
  "use cache";
  cacheLife("max");
  cacheTag("collections");
  return COLLECTIONS;
}

export async function getCachedCollection(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("collections", `collection-${slug}`);
  return getCollectionBySlug(slug);
}

export async function getCachedMakeovers() {
  "use cache";
  cacheLife("max");
  cacheTag("makeovers");
  return ROOM_MAKEOVERS;
}

export async function getCachedMakeover(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("makeovers", `makeover-${slug}`);
  return getMakeoverBySlug(slug);
}

export async function getCachedArticles() {
  "use cache";
  cacheLife("max");
  cacheTag("articles");
  return BLOG_ARTICLES;
}

export async function getCachedArticle(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("articles", `article-${slug}`);
  return getArticleBySlug(slug);
}
