import type { Metadata } from "next";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { BLOG_ARTICLES } from "@/data/articles";
import { ROOM_MAKEOVERS } from "@/data/makeovers";
import { getIntegrationStatus } from "@/lib/config";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "CMS Architecture & Site Status | Aesthetic Luxe Finds",
  description:
    "Content inventory overview, integration configuration checks, and CMS setup status.",
  robots: { index: false, follow: false },
};

export default function AdminStatusPage() {
  const status = getIntegrationStatus();

  const publishedProducts = PRODUCTS.filter((p) => p.status === "published").length;
  const demoProducts = PRODUCTS.filter((p) => p.status === "demo").length;
  const draftProducts = PRODUCTS.filter((p) => p.status === "draft").length;

  const integrations = [
    {
      label: "Supabase Auth & CMS Database",
      configured: status.cmsBackendConfigured,
      detail:
        "Requires NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY before multi-user admin login and database mutations are enabled.",
    },
    {
      label: "Amazon Associates Tag",
      configured: status.amazonTagConfigured,
      detail:
        "Configure NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG and replace demonstration product links with real Amazon Special Links.",
    },
    {
      label: "Google Analytics 4",
      configured: status.analyticsConfigured,
      detail:
        "Set NEXT_PUBLIC_GA_MEASUREMENT_ID to activate GA4 event forwarding after user consent.",
    },
    {
      label: "Newsletter Email Provider",
      configured: status.newsletterConfigured,
      detail:
        "Set NEWSLETTER_PROVIDER (e.g. resend), NEWSLETTER_API_KEY, and NEWSLETTER_AUDIENCE_ID to enable real email signups.",
    },
    {
      label: "Pinterest Profile Link",
      configured: status.pinterestConfigured,
      detail:
        "Set NEXT_PUBLIC_PINTEREST_URL to display your live Pinterest profile link in the footer.",
    },
    {
      label: "Distributed Rate Limiting (Upstash Redis)",
      configured: status.rateLimitingConfigured,
      detail:
        "Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN to enforce shared rate limits across serverless instances during traffic spikes.",
    },
    {
      label: "On-Demand Cache Tag Revalidation",
      configured: status.revalidationSecretConfigured,
      detail:
        "Set REVALIDATE_SECRET to authorize POST /api/revalidate for granular stale-while-revalidate tag updates.",
    },
    {
      label: "Canonical Public Site URL",
      configured: status.siteUrlConfigured,
      detail:
        "Automatically derived on Vercel via VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL, or set NEXT_PUBLIC_SITE_URL explicitly.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "CMS Status" }]}
      />

      <div className="max-w-3xl space-y-3">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Administration &amp; Architecture Overview
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Content &amp; Integration Status
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed">
          Transparent overview of catalog inventory, connected services, and
          remaining backend configuration needed for authenticated CMS
          publishing.
        </p>
      </div>

      {/* Inventory Metrics */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#77716A]">
            Total Products
          </p>
          <p className="font-editorial text-3xl text-[#222222] mt-1">
            {PRODUCTS.length}
          </p>
        </div>
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#77716A]">
            Published Affiliate
          </p>
          <p className="font-editorial text-3xl text-[#222222] mt-1">
            {publishedProducts}
          </p>
        </div>
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#77716A]">
            Demo / Pending ({draftProducts} Draft)
          </p>
          <p className="font-editorial text-3xl text-[#C8A96A] mt-1">
            {demoProducts}
          </p>
        </div>
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#77716A]">
            Collections
          </p>
          <p className="font-editorial text-3xl text-[#222222] mt-1">
            {COLLECTIONS.length}
          </p>
        </div>
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#77716A]">
            Blog Articles
          </p>
          <p className="font-editorial text-3xl text-[#222222] mt-1">
            {BLOG_ARTICLES.length}
          </p>
        </div>
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#77716A]">
            Categories / Makeovers
          </p>
          <p className="font-editorial text-3xl text-[#222222] mt-1">
            {CATEGORIES.length} / {ROOM_MAKEOVERS.length}
          </p>
        </div>
      </section>

      {/* External Service Configuration Checklist */}
      <section className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 sm:p-8 space-y-5">
        <h2 className="font-editorial text-2xl text-[#222222]">
          External Services &amp; Environment Readiness
        </h2>
        <div className="divide-y divide-[#F4F4F4]">
          {integrations.map((item) => (
            <div
              key={item.label}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 max-w-2xl">
                <p className="font-medium text-sm text-[#222222]">
                  {item.label}
                </p>
                <p className="text-xs text-[#77716A] leading-relaxed">
                  {item.detail}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] border shrink-0 self-start sm:self-center ${
                  item.configured
                    ? "bg-[#F8F6F2] border-[#C8A96A] text-[#222222]"
                    : "bg-[#F4F4F4] border-[#E9E1D5] text-[#77716A]"
                }`}
              >
                {item.configured ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A96A]" />
                    <span>Configured</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5 text-[#77716A]" />
                    <span>Not Configured</span>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>

      <AdminDashboardClient products={PRODUCTS} />
    </div>
  );
}
