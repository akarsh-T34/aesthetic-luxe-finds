import type { SiteSettings, BudgetTierSlug } from "@/types/content";

export const AMAZON_ASSOCIATES_DISCLOSURE =
  "As an Amazon Associate I earn from qualifying purchases.";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  const prodUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodUrl) {
    return `https://${prodUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return "";
}

export function getIntegrationStatus() {
  return {
    siteUrlConfigured: Boolean(
      process.env.NEXT_PUBLIC_SITE_URL ||
        process.env.VERCEL_PROJECT_PRODUCTION_URL ||
        process.env.VERCEL_URL
    ),
    analyticsConfigured: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()),
    pinterestConfigured: Boolean(process.env.NEXT_PUBLIC_PINTEREST_URL?.trim()),
    amazonTagConfigured: Boolean(process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG?.trim()),
    newsletterConfigured: Boolean(
      process.env.NEWSLETTER_PROVIDER?.trim() && process.env.NEWSLETTER_API_KEY?.trim()
    ),
    cmsBackendConfigured: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
    ),
    rateLimitingConfigured: Boolean(
      process.env.UPSTASH_REDIS_REST_URL?.trim() &&
        process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
    ),
    revalidationSecretConfigured: Boolean(
      process.env.REVALIDATE_SECRET?.trim()
    ),
    serverAnalyticsEnabled:
      process.env.NEXT_PUBLIC_ENABLE_SERVER_ANALYTICS === "true" &&
      Boolean(process.env.ANALYTICS_WEBHOOK_URL?.trim()),
  };
}

export const SITE_SETTINGS: SiteSettings = {
  brandName: "Aesthetic Luxe Finds",
  tagline: "Affordable Luxury for Everyday Living.",
  announcementEnabled: true,
  announcementText: "Discover beautiful finds for everyday living.",
  affiliateDisclosureShort: AMAZON_ASSOCIATES_DISCLOSURE,
  affiliateDisclosureFull:
    "Aesthetic Luxe Finds participates in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate I earn from qualifying purchases. Clicking an active affiliate link and making a qualifying purchase may earn us a small commission at no additional cost to you.",
  pinterestUrl: process.env.NEXT_PUBLIC_PINTEREST_URL?.trim() || null,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || null,
};

export const BUDGET_TIERS: {
  slug: BudgetTierSlug;
  label: string;
  description: string;
  min: number;
  max: number | null;
}[] = [
  {
    slug: "under-25",
    label: "Under $25",
    description:
      "Elevated everyday accents, glassware, and organizing details verified under $25.",
    min: 0,
    max: 25,
  },
  {
    slug: "under-50",
    label: "Under $50",
    description:
      "Tactile throws, ceramic vases, and countertop upgrades verified under $50.",
    min: 0,
    max: 50,
  },
  {
    slug: "under-100",
    label: "Under $100",
    description:
      "Sculptural lighting, bedding staples, and mirrors verified under $100.",
    min: 0,
    max: 100,
  },
  {
    slug: "luxury-looks",
    label: "Luxury Looks",
    description:
      "Statement investment pieces and designer-inspired silhouettes verified at $100 and above.",
    min: 100,
    max: null,
  },
];

export function getBudgetTierForPrice(price: number | null): BudgetTierSlug | null {
  if (price === null || Number.isNaN(price)) return null;
  if (price < 25) return "under-25";
  if (price < 50) return "under-50";
  if (price < 100) return "under-100";
  return "luxury-looks";
}

export function matchesBudgetTier(
  price: number | null,
  tier: BudgetTierSlug
): boolean {
  if (price === null || Number.isNaN(price)) return false;
  switch (tier) {
    case "under-25":
      return price < 25;
    case "under-50":
      return price < 50;
    case "under-100":
      return price < 100;
    case "luxury-looks":
      return price >= 100;
  }
}
