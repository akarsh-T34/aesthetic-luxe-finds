import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ROOM_MAKEOVERS } from "@/data/makeovers";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

export const metadata: Metadata = {
  title: "Room Makeovers & Complete Space Guides | Aesthetic Luxe Finds",
  description:
    "Explore complete room makeover concepts with color palettes, styling concepts, and curated shopping lists.",
  alternates: { canonical: "/room-makeovers" },
};

export default function RoomMakeoversPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Room Makeovers" }]}
      />

      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Complete Room Concepts
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Room Makeovers
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed">
          Step inside complete room transformations featuring curated color
          palettes, design notes, and shoppable piece-by-piece lists.
        </p>
      </div>

      <div className="space-y-10">
        {ROOM_MAKEOVERS.map((makeover) => (
          <article
            key={makeover.slug}
            className="bg-[#FFFFFF] border border-[#E9E1D5] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
          >
            <div className="lg:col-span-6 relative min-h-[280px] bg-[#F4F4F4]">
              <Image
                src={makeover.heroImage}
                alt={makeover.heroImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A96A]">
                  {makeover.room} · {makeover.styleDescription}
                </p>
                <h2 className="font-editorial text-3xl text-[#222222]">
                  {makeover.title}
                </h2>
                <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
                  {makeover.designConcept}
                </p>

                {/* Color Palette Swatches */}
                <div className="pt-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#77716A] mb-2">
                    Color Palette
                  </p>
                  <div className="flex items-center flex-wrap gap-3">
                    {makeover.colorPalette.map((swatch) => (
                      <div key={swatch.name} className="flex items-center gap-1.5">
                        <span
                          className="w-5 h-5 rounded-full border border-[#E9E1D5]"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <span className="text-xs text-[#222222]">{swatch.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F4F4F4] flex items-center justify-between">
                <span className="text-xs text-[#77716A]">
                  {makeover.productSlugs.length} Recommended Finds
                </span>
                <Link
                  href={`/room-makeovers/${makeover.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.15em] hover:bg-[#C8A96A] transition-colors"
                >
                  <span>View Makeover &amp; List</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
