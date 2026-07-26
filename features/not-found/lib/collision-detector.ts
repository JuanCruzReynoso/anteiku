import type { Collectible, Entity } from "./types";

// ─── AABB Collision Detection ───────────────────────────

export class CollisionDetector {
  /**
   * Check axis-aligned bounding box collision between two entities.
   * A positive margin shrinks both hitboxes (more forgiving).
   */
  static checkAABB(a: Entity, b: Entity, margin = 0): boolean {
    return (
      a.x + margin < b.x + b.width - margin &&
      a.x + a.width - margin > b.x + margin &&
      a.y + margin < b.y + b.height - margin &&
      a.y + a.height - margin > b.y + margin
    );
  }

  /**
   * Find the first uncollected collectible overlapping with entity.
   * Returns null if nothing collected.
   */
  static checkCollection(
    entity: Entity,
    collectibles: readonly Collectible[],
    margin = 0,
  ): Collectible | null {
    for (const collectible of collectibles) {
      if (collectible.collected) continue;
      if (CollisionDetector.checkAABB(entity, collectible, margin)) {
        return collectible;
      }
    }
    return null;
  }
}
