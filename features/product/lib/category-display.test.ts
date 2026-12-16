import { describe, it, expect } from "vitest";
import { displayCategoryName } from "./category-display";

describe("displayCategoryName", () => {
  it("reads the coffee category as Café de especialidad", () => {
    expect(displayCategoryName({ slug: "cafe", name: "Café Especial" })).toBe(
      "Café de especialidad"
    );
  });

  it("reads the coffee category with a stale name the same way", () => {
    expect(displayCategoryName({ slug: "cafe", name: "CAFÉ ESPECIAL" })).toBe(
      "Café de especialidad"
    );
  });

  it("keeps any other category name untouched", () => {
    expect(displayCategoryName({ slug: "apparel", name: "Apparel" })).toBe(
      "Apparel"
    );
  });

  it("returns an empty label when the product has no category", () => {
    expect(displayCategoryName(null)).toBe("");
    expect(displayCategoryName(undefined)).toBe("");
  });
});
