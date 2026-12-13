import { describe, it, expect } from "vitest";
import { resolveShopView, ALL_CATEGORIES } from "./shop-view";

const categories = [
  { id: "c-cafe", slug: "cafe", name: "Café Especial" },
  { id: "c-apparel", slug: "apparel", name: "Apparel" },
  { id: "c-notebooks", slug: "notebooks", name: "Notebooks" },
];

const catalog = [
  { categoryId: "c-cafe" },
  { categoryId: "c-cafe" },
  { categoryId: "c-apparel" },
];

describe("resolveShopView", () => {
  it("opens on the leading category instead of a mixed grid", () => {
    expect(
      resolveShopView({ catalog, categories }).activeCategory
    ).toBe("cafe");
  });

  it("only offers a tab for categories with products on sale", () => {
    expect(
      resolveShopView({ catalog, categories }).tabs.map((t) => t.value)
    ).toEqual(["cafe", "apparel"]);
  });

  it("honours an explicit category", () => {
    expect(
      resolveShopView({ catalog, categories, requestedCategory: "apparel" })
        .activeCategory
    ).toBe("apparel");
  });

  it("falls back to the leading category when the requested one is empty", () => {
    expect(
      resolveShopView({ catalog, categories, requestedCategory: "notebooks" })
        .activeCategory
    ).toBe("cafe");
  });

  it("covers every category when searching without an explicit category", () => {
    expect(
      resolveShopView({ catalog, categories, searchQuery: "remera" })
        .activeCategory
    ).toBe(ALL_CATEGORIES);
  });

  it("keeps the explicit category while searching", () => {
    expect(
      resolveShopView({
        catalog,
        categories,
        requestedCategory: "apparel",
        searchQuery: "remera",
      }).activeCategory
    ).toBe("apparel");
  });

  it("ignores a whitespace-only search", () => {
    expect(
      resolveShopView({ catalog, categories, searchQuery: "   " }).activeCategory
    ).toBe("cafe");
  });
});
