import { describe, it, expect } from "vitest";
import { sortForStorefront } from "./storefront-order";

const coffee = (name: string, createdAt: string, featured = true) => ({
  name,
  featured,
  createdAt,
  category: { sortOrder: 0 },
});

const apparel = (name: string, createdAt: string, featured = false) => ({
  name,
  featured,
  createdAt,
  category: { sortOrder: 1 },
});

describe("sortForStorefront", () => {
  it("puts coffee before apparel even when the merch is newer", () => {
    const sorted = sortForStorefront([
      apparel("Remera", "2026-12-01T00:00:00Z"),
      coffee("Bourbon", "2026-01-01T00:00:00Z"),
    ]);

    expect(sorted.map((p) => p.name)).toEqual(["Bourbon", "Remera"]);
  });

  it("orders featured before non-featured inside the same category", () => {
    const sorted = sortForStorefront([
      coffee("Nuevo", "2026-12-01T00:00:00Z", false),
      coffee("Destacado", "2026-01-01T00:00:00Z", true),
    ]);

    expect(sorted.map((p) => p.name)).toEqual(["Destacado", "Nuevo"]);
  });

  it("orders newest first when category and featured match", () => {
    const sorted = sortForStorefront([
      coffee("Viejo", "2026-01-01T00:00:00Z"),
      coffee("Nuevo", "2026-12-01T00:00:00Z"),
    ]);

    expect(sorted.map((p) => p.name)).toEqual(["Nuevo", "Viejo"]);
  });

  it("leaves rows without a category at the end", () => {
    const sorted = sortForStorefront([
      { name: "Sin categoria", featured: true, createdAt: "2026-12-01T00:00:00Z" },
      apparel("Remera", "2026-01-01T00:00:00Z"),
    ]);

    expect(sorted.map((p) => p.name)).toEqual(["Remera", "Sin categoria"]);
  });

  it("does not mutate the input", () => {
    const rows = [apparel("Remera", "2026-12-01T00:00:00Z"), coffee("Bourbon", "2026-01-01T00:00:00Z")];
    sortForStorefront(rows);

    expect(rows[0].name).toBe("Remera");
  });
});
