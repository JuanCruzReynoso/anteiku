import { describe, it, expect } from "vitest";
import { isSoldOut, type ProductCardProduct } from "./product-card";

function product(overrides: Partial<ProductCardProduct> = {}): ProductCardProduct {
  return {
    id: "p-1",
    name: "Producto",
    slug: "producto",
    images: ["/products/producto.png"],
    variants: [{ price: 1000, stock: 0 }],
    ...overrides,
  };
}

describe("isSoldOut", () => {
  it("marks a product sold out when every variant is at zero stock", () => {
    expect(
      isSoldOut(
        product({
          variants: [
            { price: 1000, stock: 0 },
            { price: 2000, stock: 0 },
          ],
        })
      )
    ).toBe(true);
  });

  it("keeps a product available while any variant has stock", () => {
    expect(
      isSoldOut(
        product({
          variants: [
            { price: 1000, stock: 0 },
            { price: 2000, stock: 3 },
          ],
        })
      )
    ).toBe(false);
  });

  it("never marks made-to-order products as sold out", () => {
    expect(isSoldOut(product({ madeToOrder: true }))).toBe(false);
  });

  it("does not mark products without stock data", () => {
    expect(isSoldOut(product({ variants: [{ price: 1000 }] }))).toBe(false);
  });

  it("does not mark a product with no variants", () => {
    expect(isSoldOut(product({ variants: [] }))).toBe(false);
  });
});
