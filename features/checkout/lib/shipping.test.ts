import { describe, it, expect } from "vitest";
import { shippingCostState } from "./shipping";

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
