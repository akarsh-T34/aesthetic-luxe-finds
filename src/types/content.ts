export type PublicationStatus = "published" | "draft" | "demo";

export type BudgetTierSlug =
  | "under-25"
  | "under-50"
  | "under-100"
  | "luxury-looks";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  featuredOrder: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  additionalImages: string[];
  imageAlt: string;
  imageNote: string;
  categorySlug: string;
  categoryName: string;
  subcategory: string;
  room: string;
  style: string;
  /** Only set when verified from an authorized Amazon API or verified manual entry */
  verifiedPrice: number | null;
  currency: "USD";
  /** Null for demonstration products; must be a real Amazon Special Link to enable outbound shopping */
  amazonAffiliateUrl: string | null;
  asin: string | null;
  features: string[];
  pros: string[];
  cons: string[];
  bestFor: string[];
  editorialLabel: string;
  featured: boolean;
  trending: boolean;
  editorsPick: boolean;
  status: PublicationStatus;
  lastUpdated: string;
  lastVerifiedDate: string | null;
}

export interface Collection {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  introduction: string;
  heroImage: string;
  heroImageAlt: string;
  pinterestHeadline: string;
  pinterestImage: string;
  productSlugs: string[];
  relatedCollectionSlugs: string[];
  relatedArticleSlugs: string[];
  featured: boolean;
  status: PublicationStatus;
  lastUpdated: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: string;
  featuredProductSlugs?: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  featuredImage: string;
  featuredImageAlt: string;
  pinterestImage: string;
  pinterestHeadline: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  seoTitle: string;
  metaDescription: string;
  sections: ArticleSection[];
  relatedProductSlugs: string[];
  relatedArticleSlugs: string[];
  status: PublicationStatus;
}

export interface RoomMakeover {
  id: string;
  title: string;
  slug: string;
  room: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  designConcept: string;
  styleDescription: string;
  colorPalette: { name: string; hex: string }[];
  productSlugs: string[];
  /** Computed only if all products in the makeover have verified prices */
  status: PublicationStatus;
  lastUpdated: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  announcementEnabled: boolean;
  announcementText: string;
  affiliateDisclosureShort: string;
  affiliateDisclosureFull: string;
  pinterestUrl: string | null;
  contactEmail: string | null;
  gaMeasurementId: string | null;
}

export type AnalyticsEventName =
  | "product_view"
  | "collection_view"
  | "affiliate_click"
  | "search"
  | "add_favorite"
  | "newsletter_signup";

export interface AnalyticsEventPayload {
  eventId?: string;
  event: AnalyticsEventName;
  productId?: string;
  collectionSource?: string;
  articleSource?: string;
  pageUrl: string;
  timestamp: string;
  referralSource?: string;
  deviceCategory?: "desktop" | "tablet" | "mobile";
  metadata?: Record<string, string>;
}
