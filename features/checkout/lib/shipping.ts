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

/**
 * Delivery timing shown under a method.
 *
 * Coffee ships by fresh batch, so no method promises a fixed number of
 * business days: the day (and, when the price is not published, the cost) is
 * settled with the owner once the batch is closed.
 */
export function shippingScheduleNote(method: ShippingMethodLike): string {
  const state = shippingCostState(method);
  if (state === "free") {
    return "Coordinamos día y horario de retiro cuando la tanda esté lista.";
  }
  if (state === "fixed") {
    return "Coordinamos día de entrega cuando la tanda esté lista.";
  }
  return "Coordinamos día y costo según tanda y zona.";
}
