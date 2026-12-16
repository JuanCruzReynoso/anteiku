import { displayCategoryName } from "@/features/product/lib/category-display";

export interface ShopCategory {
  id: string;
  slug: string;
  name: string;
}

export interface ShopProductLike {
  categoryId?: string | null;
}

export interface ShopView {
  activeCategory: string;
  tabs: { label: string; value: string }[];
}

export const ALL_CATEGORIES = "all";

/**
 * What the shop shows on arrival.
 *
 * The shop opens on the category configured first (coffee), not on a mixed
 * grid: coffee is what we sell, the merchandise is a teaser. Categories without
 * products on sale never render a dead tab. A search without an explicit
 * category covers everything, so a query is never silently scoped to the tab
 * the visitor happened to land on.
 */
export function resolveShopView(input: {
  catalog: ShopProductLike[];
  categories: ShopCategory[];
  requestedCategory?: string;
  searchQuery?: string;
}): ShopView {
  const { catalog, categories, requestedCategory, searchQuery } = input;

  const onSale = categories.filter((category) =>
    catalog.some((product) => product.categoryId === category.id)
  );

  const requested = onSale.find(
    (category) => category.slug === requestedCategory
  );
  const searching = (searchQuery ?? "").trim().length > 0;

  const activeCategory =
    requested?.slug ??
    (searching ? ALL_CATEGORIES : onSale[0]?.slug ?? ALL_CATEGORIES);

  return {
    activeCategory,
    tabs: onSale.map((category) => ({
      label: displayCategoryName(category),
      value: category.slug,
    })),
  };
}
