-- ==============================================================================
-- AESTHETIC LUXE FINDS — PRODUCTION POSTGRESQL / SUPABASE SCHEMA & INDEXES
-- Designed to separate high-traffic public cached reads from protected writes.
-- ==============================================================================

-- 1. CATEGORIES
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  seo_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  image TEXT NOT NULL,
  image_alt TEXT NOT NULL,
  featured_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_featured_order
  ON public.categories (featured_order ASC);

-- 2. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  main_image TEXT NOT NULL,
  additional_images JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_alt TEXT NOT NULL,
  image_note TEXT NOT NULL,
  category_slug TEXT NOT NULL REFERENCES public.categories(slug) ON UPDATE CASCADE,
  subcategory TEXT NOT NULL,
  room TEXT NOT NULL,
  style TEXT NOT NULL,
  verified_price NUMERIC(10, 2),
  currency TEXT NOT NULL DEFAULT 'USD',
  amazon_affiliate_url TEXT,
  asin TEXT,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  pros JSONB NOT NULL DEFAULT '[]'::jsonb,
  cons JSONB NOT NULL DEFAULT '[]'::jsonb,
  best_for JSONB NOT NULL DEFAULT '[]'::jsonb,
  editorial_label TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  trending BOOLEAN NOT NULL DEFAULT FALSE,
  editors_pick BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL CHECK (status IN ('published', 'draft', 'demo')) DEFAULT 'demo',
  last_updated DATE NOT NULL DEFAULT CURRENT_DATE,
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for fast filtered & sorted catalog reads (used during ISR/cache regeneration)
CREATE INDEX IF NOT EXISTS idx_products_status_featured
  ON public.products (status, featured DESC, editors_pick DESC, trending DESC);

CREATE INDEX IF NOT EXISTS idx_products_category_status
  ON public.products (category_slug, status);

CREATE INDEX IF NOT EXISTS idx_products_room_style_status
  ON public.products (room, style, status);

CREATE INDEX IF NOT EXISTS idx_products_verified_price
  ON public.products (verified_price)
  WHERE verified_price IS NOT NULL AND status = 'published';

CREATE INDEX IF NOT EXISTS idx_products_search_tsv
  ON public.products USING GIN (
    to_tsvector('english', name || ' ' || short_description || ' ' || room || ' ' || style)
  );

-- 3. COLLECTIONS & JUNCTION TABLE
CREATE TABLE IF NOT EXISTS public.collections (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  subtitle TEXT NOT NULL,
  introduction TEXT NOT NULL,
  hero_image TEXT NOT NULL,
  hero_image_alt TEXT NOT NULL,
  pinterest_headline TEXT NOT NULL,
  pinterest_image TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL CHECK (status IN ('published', 'draft', 'demo')) DEFAULT 'published',
  last_updated DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS public.collection_products (
  collection_id TEXT NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  position INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (collection_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_collection_products_order
  ON public.collection_products (collection_id, position ASC);

-- 4. BLOG ARTICLES
CREATE TABLE IF NOT EXISTS public.articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  featured_image TEXT NOT NULL,
  featured_image_alt TEXT NOT NULL,
  pinterest_image TEXT NOT NULL,
  pinterest_headline TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  author TEXT NOT NULL,
  published_at DATE NOT NULL,
  updated_at DATE NOT NULL,
  read_time_minutes INTEGER NOT NULL DEFAULT 5,
  seo_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL CHECK (status IN ('published', 'draft', 'demo')) DEFAULT 'published'
);

CREATE INDEX IF NOT EXISTS idx_articles_status_published
  ON public.articles (status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_articles_category_status
  ON public.articles (category, status);

-- 5. ROOM MAKEOVERS
CREATE TABLE IF NOT EXISTS public.makeovers (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  room TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  hero_image TEXT NOT NULL,
  hero_image_alt TEXT NOT NULL,
  design_concept TEXT NOT NULL,
  style_description TEXT NOT NULL,
  color_palette JSONB NOT NULL DEFAULT '[]'::jsonb,
  product_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL CHECK (status IN ('published', 'draft', 'demo')) DEFAULT 'published',
  last_updated DATE NOT NULL DEFAULT CURRENT_DATE
);

-- 6. AFFILIATE CLICK EVENTS (Write-only from verified API with idempotent event_id)
CREATE TABLE IF NOT EXISTS public.affiliate_click_events (
  event_id UUID PRIMARY KEY,
  product_id TEXT NOT NULL,
  collection_source TEXT,
  article_source TEXT,
  page_url TEXT NOT NULL,
  device_category TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_click_events_product_created
  ON public.affiliate_click_events (product_id, created_at DESC);

-- 7. SITE SETTINGS
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'Aesthetic Luxe Finds',
  tagline TEXT NOT NULL DEFAULT 'Affordable Luxury for Everyday Living.',
  announcement_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  announcement_text TEXT NOT NULL DEFAULT 'Discover beautiful finds for everyday living.',
  pinterest_url TEXT,
  contact_email TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- ROW-LEVEL SECURITY (RLS)
-- Public anon reads are restricted to non-draft content; all mutations require
-- authenticated admin/service_role execution.
-- ==============================================================================
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collection_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.makeovers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_click_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read categories" ON public.categories
  FOR SELECT USING (TRUE);

CREATE POLICY "Public read published or demo products" ON public.products
  FOR SELECT USING (status IN ('published', 'demo'));

CREATE POLICY "Public read published collections" ON public.collections
  FOR SELECT USING (status = 'published');

CREATE POLICY "Public read collection products" ON public.collection_products
  FOR SELECT USING (TRUE);

CREATE POLICY "Public read published articles" ON public.articles
  FOR SELECT USING (status = 'published');

CREATE POLICY "Public read published makeovers" ON public.makeovers
  FOR SELECT USING (status = 'published');

CREATE POLICY "Public read site settings" ON public.site_settings
  FOR SELECT USING (TRUE);
