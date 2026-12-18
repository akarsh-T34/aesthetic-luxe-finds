"use client";

import { useSearchParams } from "next/navigation";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import type { BudgetTierSlug, Product } from "@/types/content";

export function TheFindsClient({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const initialLabel = searchParams.get("label") ?? "";
  const initialCategory = searchParams.get("category") ?? "";
  const initialQuery = searchParams.get("q") ?? "";
  const initialBudget = (searchParams.get("budget") as BudgetTierSlug | "") ?? "";

  return (
    <CatalogExplorer
      products={products}
      initialLabel={initialLabel}
      initialCategory={initialCategory}
      initialQuery={initialQuery}
      initialBudget={initialBudget}
    />
  );
}
