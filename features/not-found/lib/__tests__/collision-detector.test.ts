import { describe, it, expect } from "vitest";
import { CollisionDetector } from "../collision-detector";
import type { Collectible, Entity } from "../types";

// ─── Helpers ────────────────────────────────────────────

function entity(
  overrides: Partial<Entity> & { id: number } = { id: 1 },
): Entity {
  return {
    x: 0,
    y: 0,
    width: 40,
    height: 40,
    velocity: { x: 0, y: 0 },
    ...overrides,
  };
}

function collectible(
  overrides: Partial<Collectible> & { id: number } = { id: 10 },
): Collectible {
  return {
    x: 0,
    y: 0,
    width: 20,
    height: 20,
    velocity: { x: 0, y: 0 },
    type: "coffee-bean",
    collected: false,
    ...overrides,
  };
}

// ─── Tests ──────────────────────────────────────────────

describe("CollisionDetector", () => {
  describe("checkAABB", () => {
    it("detects overlapping entities", () => {
      const a = entity({ id: 1, x: 10, y: 10, width: 40, height: 40 });
      const b = entity({ id: 2, x: 30, y: 30, width: 40, height: 40 });

      expect(CollisionDetector.checkAABB(a, b)).toBe(true);
    });

    it("detects non-overlapping entities (horizontal gap)", () => {
      const a = entity({ id: 1, x: 0, y: 0, width: 40, height: 40 });
      const b = entity({ id: 2, x: 100, y: 0, width: 40, height: 40 });

      expect(CollisionDetector.checkAABB(a, b)).toBe(false);
    });

    it("detects non-overlapping entities (vertical gap)", () => {
      const a = entity({ id: 1, x: 0, y: 0, width: 40, height: 40 });
      const b = entity({ id: 2, x: 0, y: 100, width: 40, height: 40 });

      expect(CollisionDetector.checkAABB(a, b)).toBe(false);
    });

    it("does not collide when touching edges (no overlap)", () => {
      const a = entity({ id: 1, x: 0, y: 0, width: 40, height: 40 });
      const b = entity({ id: 2, x: 40, y: 0, width: 40, height: 40 });

      // Edges touch but do not overlap
      expect(CollisionDetector.checkAABB(a, b)).toBe(false);
    });

    it("detects containment (a inside b)", () => {
      const a = entity({ id: 1, x: 10, y: 10, width: 20, height: 20 });
      const b = entity({ id: 2, x: 0, y: 0, width: 40, height: 40 });

      expect(CollisionDetector.checkAABB(a, b)).toBe(true);
    });

    it("is symmetric — collision result same regardless of order", () => {
      const a = entity({ id: 1, x: 10, y: 10, width: 40, height: 40 });
      const b = entity({ id: 2, x: 30, y: 30, width: 40, height: 40 });

      expect(CollisionDetector.checkAABB(a, b)).toBe(
        CollisionDetector.checkAABB(b, a),
      );
    });
  });

  describe("checkAABB with margin", () => {
    it("positive margin shrinks hitboxes (more forgiving)", () => {
      // Slight overlap — would collide with margin=0
      const a = entity({ id: 1, x: 0, y: 0, width: 40, height: 40 });
      const b = entity({ id: 2, x: 35, y: 35, width: 40, height: 40 });

      expect(CollisionDetector.checkAABB(a, b, 0)).toBe(true);
      // Margin of 10 shrinks both boxes — no longer overlapping
      expect(CollisionDetector.checkAABB(a, b, 10)).toBe(false);
    });

    it("negative margin expands hitboxes (more strict)", () => {
      // Just barely not touching
      const a = entity({ id: 1, x: 0, y: 0, width: 40, height: 40 });
      const b = entity({ id: 2, x: 41, y: 0, width: 40, height: 40 });

      expect(CollisionDetector.checkAABB(a, b, 0)).toBe(false);
      // Negative margin expands both — now they overlap
      expect(CollisionDetector.checkAABB(a, b, -5)).toBe(true);
    });
  });

  describe("checkCollection", () => {
    it("returns first uncollected collectible that overlaps", () => {
      const damien = entity({ id: 0, x: 50, y: 50, width: 40, height: 40 });
      const items = [
        collectible({ id: 10, x: 100, y: 100, width: 20, height: 20 }), // far away
        collectible({ id: 11, x: 55, y: 55, width: 20, height: 20 }), // overlaps
      ];

      const result = CollisionDetector.checkCollection(damien, items);
      expect(result).not.toBeNull();
      expect(result!.id).toBe(11);
    });

    it("skips already-collected collectibles", () => {
      const damien = entity({ id: 0, x: 50, y: 50, width: 40, height: 40 });
      const items = [
        collectible({
          id: 10,
          x: 55,
          y: 55,
          width: 20,
          height: 20,
          collected: true,
        }),
        collectible({ id: 11, x: 100, y: 100, width: 20, height: 20 }), // far
      ];

      const result = CollisionDetector.checkCollection(damien, items);
      expect(result).toBeNull();
    });

    it("returns null when no collectibles overlap", () => {
      const damien = entity({ id: 0, x: 0, y: 0, width: 40, height: 40 });
      const items = [
        collectible({ id: 10, x: 200, y: 200, width: 20, height: 20 }),
      ];

      const result = CollisionDetector.checkCollection(damien, items);
      expect(result).toBeNull();
    });

    it("returns null for empty collectibles array", () => {
      const damien = entity({ id: 0 });
      const result = CollisionDetector.checkCollection(damien, []);
      expect(result).toBeNull();
    });

    it("respects margin parameter", () => {
      const damien = entity({ id: 0, x: 0, y: 0, width: 40, height: 40 });
      const items = [
        collectible({ id: 10, x: 38, y: 38, width: 20, height: 20 }),
      ];

      // With margin=0: slight overlap → collected
      expect(CollisionDetector.checkCollection(damien, items, 0)).not.toBeNull();

      // With margin=5: shrinks both — no longer overlapping
      expect(
        CollisionDetector.checkCollection(damien, items, 5),
      ).toBeNull();
    });
  });
});
