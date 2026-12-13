import { describe, it, expect } from "vitest";
import {
  getProductAvailability,
  isSoldOut,
  type ProductAvailabilityInput,
} from "./availability";

function product(
  overrides: Partial<ProductAvailabilityInput> = {}
): ProductAvailabilityInput {
  return {
    variants: [{ price: 1000, stock: 0 }],
    ...overrides,
  };
}

describe("getProductAvailability", () => {
  it("marks a product coming soon when flagged, whatever the stock says", () => {
    expect(
      getProductAvailability(
        product({ comingSoon: true, variants: [{ price: 1000, stock: 8 }] })
      )
    ).toBe("coming-soon");
  });

  it("lets coming soon win over sold out", () => {
    expect(getProductAvailability(product({ comingSoon: true }))).toBe(
      "coming-soon"
    );
  });

  it("keeps made-to-order products available even at zero stock", () => {
    expect(getProductAvailability(product({ madeToOrder: true }))).toBe(
      "available"
    );
  });

  it("marks sold out when every variant is at zero stock", () => {
    expect(
      getProductAvailability(
        product({
          variants: [
            { price: 1000, stock: 0 },
            { price: 2000, stock: 0 },
          ],
        })
      )
    ).toBe("sold-out");
  });

  it("keeps a product available while any variant has stock", () => {
    expect(
      getProductAvailability(
        product({
          variants: [
            { price: 1000, stock: 0 },
            { price: 2000, stock: 3 },
          ],
        })
      )
    ).toBe("available");
  });

  it("does not mark products without stock data", () => {
    expect(
      getProductAvailability(product({ variants: [{ price: 1000 }] }))
    ).toBe("available");
  });

  it("does not mark a product with no variants", () => {
    expect(getProductAvailability(product({ variants: [] }))).toBe("available");
  });
});

describe("isSoldOut", () => {
  it("is true only for the sold-out state", () => {
    expect(isSoldOut(product())).toBe(true);
    expect(isSoldOut(product({ comingSoon: true }))).toBe(false);
    expect(isSoldOut(product({ madeToOrder: true }))).toBe(false);
  });
});
