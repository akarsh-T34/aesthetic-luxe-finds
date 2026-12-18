"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function CollectionTracker({
  collectionSlug,
}: {
  collectionSlug: string;
}) {
  useEffect(() => {
    trackEvent("collection_view", { collectionSource: collectionSlug });
  }, [collectionSlug]);

  return null;
}
