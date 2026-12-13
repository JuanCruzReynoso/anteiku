export interface StorefrontSortable {
  featured: boolean;
  createdAt?: Date | string | null;
  category?: { sortOrder?: number | null } | null;
}

const LAST = Number.MAX_SAFE_INTEGER;

/**
 * Storefront order. The category configured first leads (coffee before merch),
 * then featured products, then newest. Coffee is the protagonist of the shop,
 * so no newer merchandise row can push it down by being created later.
 */
export function sortForStorefront<T extends StorefrontSortable>(rows: T[]): T[] {
  return [...rows].sort((a, b) => {
    const byCategory =
      (a.category?.sortOrder ?? LAST) - (b.category?.sortOrder ?? LAST);
    if (byCategory !== 0) return byCategory;

    if (a.featured !== b.featured) return a.featured ? -1 : 1;

    return new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime();
  });
}
