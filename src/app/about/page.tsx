import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { AMAZON_ASSOCIATES_DISCLOSURE, SITE_SETTINGS } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us | Aesthetic Luxe Finds",
  description:
    "Learn about Aesthetic Luxe Finds—an editorial home decor and affordable luxury curation guide designed for calm, elevated everyday living.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <header className="space-y-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Our Philosophy
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          {SITE_SETTINGS.tagline}
        </h1>
        <p className="text-lg text-[#77716A] leading-relaxed max-w-3xl">
          Aesthetic Luxe Finds was created to bridge the gap between inspiring
          interior editorial boards and practical, everyday shopping—helping
          readers elevate their homes thoughtfully without designer markups.
        </p>
      </header>

      <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E9E1D5] bg-[#F4F4F4]">
        <Image
          src="/images/hero-living-room.jpg"
          alt="Calm sunlit neutral living room curated by Aesthetic Luxe Finds"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#FFFFFF] border border-[#E9E1D5] p-8 sm:p-10">
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl text-[#222222]">
            Curated Over Crowded
          </h2>
          <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
            Instead of overwhelming you with thousands of unrelated listings, we
            edit our catalog around cohesive neutral textures—matte ceramics,
            travertine, washed linen, warm oak, and brushed champagne brass—so
            every find works harmoniously across rooms.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl text-[#222222]">
            Transparency First
          </h2>
          <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
            We never publish fabricated customer reviews, artificial star
            ratings, or estimated prices. {AMAZON_ASSOCIATES_DISCLOSURE} You can
            read our full{" "}
            <Link
              href="/affiliate-disclosure"
              className="underline text-[#222222]"
            >
              Affiliate Disclosure
            </Link>{" "}
            at any time.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.15em] hover:bg-[#C8A96A] transition-colors"
        >
          <span>Explore Collections</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 border border-[#E9E1D5] bg-[#FFFFFF] text-[#222222] text-xs uppercase tracking-[0.15em] hover:border-[#C8A96A] transition-colors"
        >
          <span>Contact Us</span>
        </Link>
      </div>
    </div>
  );
}
