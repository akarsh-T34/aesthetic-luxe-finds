"use client";

import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";

const FAVORITES_KEY = "alf_favorites_v1";
const RECENTLY_VIEWED_KEY = "alf_recently_viewed_v1";
const MAX_RECENTLY_VIEWED = 10;

interface UserLibraryContextValue {
  favorites: string[];
  recentlyViewed: string[];
  hydrated: boolean;
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string, productId?: string) => void;
  removeFavorite: (slug: string) => void;
  recordView: (slug: string) => void;
  clearRecentlyViewed: () => void;
}

const UserLibraryContext = createContext<UserLibraryContextValue | null>(null);

const listeners = new Set<() => void>();
const EMPTY_ARRAY: string[] = [];
let cachedFavRaw: string | null = null;
let cachedFavParsed: string[] = EMPTY_ARRAY;
let cachedRecentRaw: string | null = null;
let cachedRecentParsed: string[] = EMPTY_ARRAY;

function notifyListeners() {
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === FAVORITES_KEY || e.key === RECENTLY_VIEWED_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getFavoritesSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (raw === cachedFavRaw) return cachedFavParsed;
    cachedFavRaw = raw;
    if (!raw) {
      cachedFavParsed = EMPTY_ARRAY;
      return cachedFavParsed;
    }
    const parsed = JSON.parse(raw);
    cachedFavParsed = Array.isArray(parsed) ? parsed : EMPTY_ARRAY;
    return cachedFavParsed;
  } catch {
    return EMPTY_ARRAY;
  }
}

function getRecentSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
    if (raw === cachedRecentRaw) return cachedRecentParsed;
    cachedRecentRaw = raw;
    if (!raw) {
      cachedRecentParsed = EMPTY_ARRAY;
      return cachedRecentParsed;
    }
    const parsed = JSON.parse(raw);
    cachedRecentParsed = Array.isArray(parsed) ? parsed : EMPTY_ARRAY;
    return cachedRecentParsed;
  } catch {
    return EMPTY_ARRAY;
  }
}

const emptySubscribe = () => () => {};

export function UserLibraryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const favorites = useSyncExternalStore(
    subscribe,
    getFavoritesSnapshot,
    () => EMPTY_ARRAY
  );
  const recentlyViewed = useSyncExternalStore(
    subscribe,
    getRecentSnapshot,
    () => EMPTY_ARRAY
  );

  const persistFavorites = useCallback((next: string[]) => {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(FAVORITES_KEY, serialized);
      cachedFavRaw = serialized;
      cachedFavParsed = next;
      notifyListeners();
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistRecent = useCallback((next: string[]) => {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, serialized);
      cachedRecentRaw = serialized;
      cachedRecentParsed = next;
      notifyListeners();
    } catch {
      // Ignore storage errors
    }
  }, []);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (slug: string, productId?: string) => {
      const current = getFavoritesSnapshot();
      if (current.includes(slug)) {
        persistFavorites(current.filter((item) => item !== slug));
      } else {
        persistFavorites([slug, ...current]);
        trackEvent("add_favorite", {
          productId: productId ?? slug,
        });
      }
    },
    [persistFavorites]
  );

  const removeFavorite = useCallback(
    (slug: string) => {
      const current = getFavoritesSnapshot();
      persistFavorites(current.filter((item) => item !== slug));
    },
    [persistFavorites]
  );

  const recordView = useCallback(
    (slug: string) => {
      const current = getRecentSnapshot();
      if (current[0] === slug) return;
      const next = [slug, ...current.filter((item) => item !== slug)].slice(
        0,
        MAX_RECENTLY_VIEWED
      );
      persistRecent(next);
    },
    [persistRecent]
  );

  const clearRecentlyViewed = useCallback(() => {
    persistRecent([]);
  }, [persistRecent]);

  return (
    <UserLibraryContext.Provider
      value={{
        favorites,
        recentlyViewed,
        hydrated,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        recordView,
        clearRecentlyViewed,
      }}
    >
      {children}
    </UserLibraryContext.Provider>
  );
}

export function useUserLibrary() {
  const ctx = useContext(UserLibraryContext);
  if (!ctx) {
    throw new Error("useUserLibrary must be used within UserLibraryProvider");
  }
  return ctx;
}
