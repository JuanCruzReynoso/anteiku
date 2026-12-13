export interface ShippingMethodLike {
  cost: number;
  estimatedDays: number;
}

export type ShippingCostState = "free" | "quoted" | "fixed";

/**
 * How a shipping method presents its price.
 *
 * There is no online payment: the order is an intake and the cost is settled
 * with the owner. A method with a real cost shows it. A free method with no
 * delivery time is pickup, so "Gratis" is true. A zero-cost method that still
 * takes days to arrive has no published price yet, so it reads "A coordinar"
 * instead of promising something free that is not.
 */
export function shippingCostState(
  method: ShippingMethodLike
): ShippingCostState {
  if (method.cost > 0) return "fixed";
  return method.estimatedDays === 0 ? "free" : "quoted";
}
