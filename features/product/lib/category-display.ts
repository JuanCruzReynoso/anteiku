export interface CategoryLike {
  slug: string;
  name: string;
}

/**
 * Storefront display names for shop categories.
 *
 * The category name is stored in the database, which still holds the older
 * "Café Especial" label. Mapping it here fixes the copy the customer reads
 * without mutating production data.
 */
const DISPLAY_NAMES: Record<string, string> = {
  cafe: "Café de especialidad",
};

/** Customer-facing category name — never the raw stored label. */
export function displayCategoryName(
  category: CategoryLike | null | undefined
): string {
  if (!category) return "";
  return DISPLAY_NAMES[category.slug] ?? category.name;
}
