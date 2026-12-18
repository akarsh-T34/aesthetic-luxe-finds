import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { BLOG_ARTICLES } from "@/data/articles";
import { matchesBudgetTier } from "@/lib/config";
import type {
  BudgetTierSlug,
  BlogArticle,
  Category,
  Collection,
  Product,
} from "@/types/content";

export type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "alphabetical";

export interface ProductFilterOptions {
  query?: string;
  category?: string;
  room?: string;
  style?: string;
  budget?: BudgetTierSlug | "";
  label?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  sort?: SortOption;
}

export function filterProducts(
  items: Product[],
  options: ProductFilterOptions
): Product[] {
  const q = options.query?.trim().toLowerCase() ?? "";

  const filtered = items.filter((product) => {
    if (q) {
      const searchable = [
        product.name,
        product.shortDescription,
        product.fullDescription,
        product.categoryName,
        product.subcategory,
        product.room,
        product.style,
        product.editorialLabel,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }

    if (options.category && product.categorySlug !== options.category) {
      return false;
    }
    if (options.room && product.room !== options.room) {
      return false;
    }
    if (options.style && product.style !== options.style) {
      return false;
    }
    if (options.label && product.editorialLabel !== options.label) {
      return false;
    }
    if (options.budget) {
      if (!matchesBudgetTier(product.verifiedPrice, options.budget)) {
        return false;
      }
    }
    if (options.minPrice !== undefined && options.minPrice !== null) {
      if (
        product.verifiedPrice === null ||
        product.verifiedPrice < options.minPrice
      ) {
        return false;
      }
    }
    if (options.maxPrice !== undefined && options.maxPrice !== null) {
      if (
        product.verifiedPrice === null ||
        product.verifiedPrice > options.maxPrice
      ) {
        return false;
      }
    }
    return true;
  });

  const sort = options.sort ?? "featured";
  return [...filtered].sort((a, b) => {
    switch (sort) {
      case "alphabetical":
        return a.name.localeCompare(b.name);
      case "newest":
        return b.lastUpdated.localeCompare(a.lastUpdated);
      case "price-asc": {
        if (a.verifiedPrice === null && b.verifiedPrice === null) {
          return a.name.localeCompare(b.name);
        }
        if (a.verifiedPrice === null) return 1;
        if (b.verifiedPrice === null) return -1;
        return a.verifiedPrice - b.verifiedPrice;
      }
      case "price-desc": {
        if (a.verifiedPrice === null && b.verifiedPrice === null) {
          return a.name.localeCompare(b.name);
        }
        if (a.verifiedPrice === null) return 1;
        if (b.verifiedPrice === null) return -1;
        return b.verifiedPrice - a.verifiedPrice;
      }
      case "featured":
      default: {
        const scoreA = (a.featured ? 4 : 0) + (a.editorsPick ? 2 : 0) + (a.trending ? 1 : 0);
        const scoreB = (b.featured ? 4 : 0) + (b.editorsPick ? 2 : 0) + (b.trending ? 1 : 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return a.name.localeCompare(b.name);
      }
    }
  });
}

export interface SiteSearchResults {
  products: Product[];
  categories: Category[];
  collections: Collection[];
  articles: BlogArticle[];
}

export function searchAllContent(query: string): SiteSearchResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      products: [],
      categories: [],
      collections: [],
      articles: [],
    };
  }

  return {
    products: filterProducts(PRODUCTS, { query: q }),
    categories: CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    ),
    collections: COLLECTIONS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.introduction.toLowerCase().includes(q)
    ),
    articles: BLOG_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    ),
  };
}

export function getFilterMetadata() {
  const rooms = Array.from(new Set(PRODUCTS.map((p) => p.room))).sort();
  const styles = Array.from(new Set(PRODUCTS.map((p) => p.style))).sort();
  const labels = Array.from(
    new Set(PRODUCTS.map((p) => p.editorialLabel))
  ).sort();
  return { rooms, styles, labels };
}
