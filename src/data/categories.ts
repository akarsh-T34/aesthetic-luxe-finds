import type { Category } from "@/types/content";

export const CATEGORIES: Category[] = [
  {
    id: "cat-living-room",
    name: "Living Room",
    slug: "living-room",
    description:
      "Tactile throws, sculptural ceramics, travertine accents, and understated seating details that bring warmth and calm to gathering spaces.",
    seoTitle: "Luxury Living Room Decor Finds | Aesthetic Luxe Finds",
    metaDescription:
      "Explore neutral living room decor finds, boucle accents, travertine trays, and warm minimalist upgrades curated for everyday luxury.",
    image: "/images/cat-living-room.jpg",
    imageAlt:
      "Bright neutral living room corner with curved boucle armchair, oak side table, and ceramic vase",
    featuredOrder: 1,
  },
  {
    id: "cat-bedroom",
    name: "Bedroom",
    slug: "bedroom",
    description:
      "Hotel-inspired washed linen bedding, bedside carafes, and soft textures designed for restful, uncluttered retreats.",
    seoTitle: "Cozy Luxury Bedroom Decor & Bedding | Aesthetic Luxe Finds",
    metaDescription:
      "Discover minimalist bedroom essentials, oatmeal linen duvet covers, and warm bedside accents for a serene retreat.",
    image: "/images/cat-bedroom.jpg",
    imageAlt:
      "Serene neutral bedroom with layered ivory and oatmeal linen bedding and soft bedside glow",
    featuredOrder: 2,
  },
  {
    id: "cat-kitchen",
    name: "Kitchen",
    slug: "kitchen",
    description:
      "Refined countertop vessels, glass oil dispensers, stoneware crocks, and warm wood prep pieces that elevate daily rituals.",
    seoTitle: "Aesthetic Kitchen Upgrades & Countertop Finds | Aesthetic Luxe Finds",
    metaDescription:
      "Shop curated kitchen decor upgrades including glass oil dispensers, ceramic utensil crocks, and warm oak accents.",
    image: "/images/cat-organization.jpg",
    imageAlt:
      "Minimalist kitchen countertop with marble backsplash, ceramic utensil crock, and glass oil bottles",
    featuredOrder: 3,
  },
  {
    id: "cat-bathroom",
    name: "Bathroom",
    slug: "bathroom",
    description:
      "Spa-inspired waffle towels, amber glass pump sets, and stone vanity trays that turn everyday routines into quiet rituals.",
    seoTitle: "Spa-Like Bathroom Decor & Vanity Finds | Aesthetic Luxe Finds",
    metaDescription:
      "Transform your bathroom with amber glass soap dispensers, travertine vanity trays, and hotel-style waffle bath linens.",
    image: "/images/cat-bathroom.jpg",
    imageAlt:
      "Spa-like neutral bathroom vanity with travertine counter, rolled waffle towels, and amber dispensers",
    featuredOrder: 4,
  },
  {
    id: "cat-lighting",
    name: "Lighting",
    slug: "lighting",
    description:
      "Warm ambient table lamps, brushed brass sconces, and pleated fabric shades that soften shadows and define room mood.",
    seoTitle: "Modern Ambient Lighting & Lamps | Aesthetic Luxe Finds",
    metaDescription:
      "Curated minimalist ceramic lamps, brass wall sconces, and cordless ambient lighting to bring warm luxury to any room.",
    image: "/images/cat-lighting.jpg",
    imageAlt:
      "Warm minimalist ceramic table lamp with linen shade glowing on a pale oak console table",
    featuredOrder: 5,
  },
  {
    id: "cat-home-office",
    name: "Home Office",
    slug: "home-office",
    description:
      "Clean-lined desk organizers, warm task lighting, and tactile leather or stone desk mats that support calm, focused work.",
    seoTitle: "Elegant Home Office Decor & Desk Upgrades | Aesthetic Luxe Finds",
    metaDescription:
      "Curated home office finds including brass task lamps, walnut desk trays, and minimalist ergonomic accents.",
    image: "/images/cat-home-office.jpg",
    imageAlt:
      "Calm minimalist home office with oak desk, brushed brass task lamp, and linen chair",
    featuredOrder: 6,
  },
  {
    id: "cat-wall-decor",
    name: "Wall Decor",
    slug: "wall-decor",
    description:
      "Arched champagne-brass mirrors, textured plaster reliefs, and timeless neutral prints that add architectural depth.",
    seoTitle: "Minimalist Wall Decor, Mirrors & Prints | Aesthetic Luxe Finds",
    metaDescription:
      "Elevate blank walls with arched brass mirrors, neutral textured canvas art, and gallery-inspired wall frames.",
    image: "/images/prod-brass-sconce.jpg",
    imageAlt:
      "Minimalist neutral plaster wall art framed above a warm oak console with ceramic bowl",
    featuredOrder: 7,
  },
  {
    id: "cat-organization",
    name: "Organization",
    slug: "organization",
    description:
      "Handwoven seagrass baskets, fluted glass pantry canisters, and modular drawer dividers that bring serene order to every shelf.",
    seoTitle: "Aesthetic Home Organization & Storage Finds | Aesthetic Luxe Finds",
    metaDescription:
      "Discover beautiful home organization solutions from woven storage baskets to airtight glass pantry jars.",
    image: "/images/cat-organization.jpg",
    imageAlt:
      "Organized neutral shelf with woven seagrass baskets, glass pantry jars, and folded ivory linens",
    featuredOrder: 8,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
