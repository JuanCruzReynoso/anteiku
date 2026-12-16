import { describe, it, expect } from "vitest";
import { shippingCostState, shippingScheduleNote } from "./shipping";

describe("shippingCostState", () => {
  it("shows a real price when the method has a cost", () => {
    expect(shippingCostState({ cost: 2500, estimatedDays: 3 })).toBe("fixed");
  });

  it("treats a free method with no delivery time as pickup", () => {
    expect(shippingCostState({ cost: 0, estimatedDays: 0 })).toBe("free");
  });

  it("never calls a delivery with unpublished cost free", () => {
    expect(shippingCostState({ cost: 0, estimatedDays: 3 })).toBe("quoted");
  });
});

describe("shippingScheduleNote", () => {
  it("coordinates day and cost for a delivery without a published price", () => {
    expect(shippingScheduleNote({ cost: 0, estimatedDays: 3 })).toBe(
      "Coordinamos día y costo según tanda y zona."
    );
  });

  it("coordinates pickup day and time for a free method", () => {
    expect(shippingScheduleNote({ cost: 0, estimatedDays: 0 })).toBe(
      "Coordinamos día y horario de retiro cuando la tanda esté lista."
    );
  });

  it("coordinates the delivery day for a priced method", () => {
    expect(shippingScheduleNote({ cost: 2500, estimatedDays: 3 })).toBe(
      "Coordinamos día de entrega cuando la tanda esté lista."
    );
  });
});
