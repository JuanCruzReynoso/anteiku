export type ProductAvailability = "available" | "coming-soon" | "sold-out";

export interface ProductAvailabilityInput {
  comingSoon?: boolean;
  madeToOrder?: boolean;
  variants: { price?: number; stock?: number }[];
}

/**
 * How a product presents itself on the storefront.
 *
 * "Coming soon" is a product intent flag, not a stock signal: the design exists
 * and is shown, it just cannot be bought yet. It wins over every other state so
 * an unreleased drop is never labelled as sold out.
 *
 * Made-to-order products are always available because stock is not the gate.
 * Everything else is sold out only when every variant is known to be at zero;
 * products without stock data stay available so legacy callers keep rendering.
 */
export function getProductAvailability(
  product: ProductAvailabilityInput
): ProductAvailability {
  if (product.comingSoon) return "coming-soon";
  if (product.madeToOrder) return "available";
  if (product.variants.length === 0) return "available";

  const stockKnown = product.variants.every(
    (v) => typeof v.stock === "number"
  );
  if (stockKnown && product.variants.every((v) => (v.stock as number) <= 0)) {
    return "sold-out";
  }

  return "available";
}

export function isSoldOut(product: ProductAvailabilityInput): boolean {
  return getProductAvailability(product) === "sold-out";
}
