import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { UserLibraryProvider } from "@/components/providers/UserLibraryProvider";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { getSiteUrl, SITE_SETTINGS } from "@/lib/config";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: `${SITE_SETTINGS.brandName} | ${SITE_SETTINGS.tagline}`,
    template: `%s`,
  },
  description:
    "Discover affordable luxury home decor, neutral interior inspiration, room makeovers, and carefully curated Amazon finds for everyday living.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_SETTINGS.brandName,
    title: `${SITE_SETTINGS.brandName} | ${SITE_SETTINGS.tagline}`,
    description:
      "Discover beautiful home decor, practical upgrades, and carefully selected finds that make everyday spaces feel luxurious.",
    images: [
      {
        url: "/images/hero-living-room.jpg",
        width: 1200,
        height: 675,
        alt: "Sunlit neutral luxury living room curated by Aesthetic Luxe Finds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_SETTINGS.brandName} | ${SITE_SETTINGS.tagline}`,
    description:
      "Curated affordable luxury home decor and room makeover guides.",
    images: ["/images/hero-living-room.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_SETTINGS.brandName,
    description: SITE_SETTINGS.tagline,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(SITE_SETTINGS.pinterestUrl
      ? { sameAs: [SITE_SETTINGS.pinterestUrl] }
      : {}),
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_SETTINGS.brandName,
    description: SITE_SETTINGS.tagline,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(siteUrl
      ? {
          potentialAction: {
            "@type": "SearchAction",
            target: `${siteUrl}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }
      : {}),
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F6F2] text-[#222222] selection:bg-[#E9E1D5] selection:text-[#222222]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <UserLibraryProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CookieConsent gaMeasurementId={SITE_SETTINGS.gaMeasurementId} />
        </UserLibraryProvider>
      </body>
    </html>
  );
}
