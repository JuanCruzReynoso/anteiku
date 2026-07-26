import { describe, it, expect, beforeEach, vi } from "vitest";
import { EntityManager } from "../entity-manager";
import { DEFAULT_CONFIG } from "../types";
import type { GameConfig } from "../types";

// ─── Test Config (smaller values for faster tests) ──────

const TEST_CONFIG: GameConfig = {
  ...DEFAULT_CONFIG,
  OBSTACLE_INTERVAL: 10,
  COLLECTIBLE_INTERVAL: 20,
  MAX_OBSTACLES: 3,
  MAX_COLLECTIBLES: 2,
  GAME_SPEED: 5,
};

// ─── Helpers ────────────────────────────────────────────

function createEntityManager(config?: Partial<GameConfig>): EntityManager {
  return new EntityManager({ ...TEST_CONFIG, ...config });
}

// ─── Tests ──────────────────────────────────────────────

describe("EntityManager", () => {
  let em: EntityManager;

  beforeEach(() => {
    em = createEntityManager();
  });

  describe("Damien initialization", () => {
    it("creates Damien at ground level", () => {
      const damien = em.getDamien();
      expect(damien.y).toBe(TEST_CONFIG.GROUND_Y);
      expect(damien.state).toBe("running");
      expect(damien.id).toBe(0);
    });

    it("Damien has correct dimensions", () => {
      const damien = em.getDamien();
      expect(damien.width).toBe(40);
      expect(damien.height).toBe(40);
    });
  });

  describe("jump", () => {
    it("sets state to jumping with upward velocity", () => {
      em.jump();
      const damien = em.getDamien();
      expect(damien.state).toBe("jumping");
      expect(damien.velocity.y).toBe(TEST_CONFIG.JUMP_FORCE);
    });

    it("ignores jump while already jumping", () => {
      em.jump();
      const firstVelocity = em.getDamien().velocity.y;
      em.jump();
      expect(em.getDamien().velocity.y).toBe(firstVelocity);
    });

    it("applies gravity and lands after jump", () => {
      em.jump();

      // Simulate frames until landing
      for (let i = 0; i < 100; i++) {
        em.update();
        if (em.getDamien().state === "running") break;
      }

      expect(em.getDamien().state).toBe("running");
      expect(em.getDamien().y).toBe(TEST_CONFIG.GROUND_Y);
    });
  });

  describe("duck", () => {
    it("sets state to ducking with reduced height", () => {
      em.duck();
      const damien = em.getDamien();
      expect(damien.state).toBe("ducking");
      expect(damien.height).toBe(20);
    });

    it("ignores duck while jumping", () => {
      em.jump();
      em.duck();
      expect(em.getDamien().state).toBe("jumping");
    });

    it("release restores running state", () => {
      em.duck();
      em.release();
      const damien = em.getDamien();
      expect(damien.state).toBe("running");
      expect(damien.height).toBe(40);
    });

    it("release is no-op when not ducking", () => {
      em.release();
      expect(em.getDamien().state).toBe("running");
    });
  });

  describe("obstacle spawning", () => {
    it("spawns obstacles at configured intervals", () => {
      // Run enough frames to trigger spawning (min floor is 15)
      for (let i = 0; i < 20; i++) {
        em.update();
      }

      expect(em.getActiveObstacles().length).toBeGreaterThan(0);
    });

    it("obstacles start off-screen right", () => {
      for (let i = 0; i <= TEST_CONFIG.OBSTACLE_INTERVAL; i++) {
        em.update();
      }

      const obstacles = em.getActiveObstacles();
      for (const obs of obstacles) {
        expect(obs.x).toBeGreaterThanOrEqual(0);
      }
    });

    it("obstacles move leftward each frame", () => {
      for (let i = 0; i <= TEST_CONFIG.OBSTACLE_INTERVAL; i++) {
        em.update();
      }

      const obstacles = em.getActiveObstacles();
      if (obstacles.length > 0) {
        const xBefore = obstacles[0].x;
        em.update();
        expect(obstacles[0].x).toBeLessThan(xBefore);
      }
    });
  });

  describe("collectible spawning", () => {
    it("spawns collectibles at configured intervals", () => {
      // Run enough frames to trigger spawning (min floor is 30)
      for (let i = 0; i < 35; i++) {
        em.update();
      }

      expect(em.getActiveCollectibles().length).toBeGreaterThan(0);
    });

    it("collectibles start off-screen right", () => {
      for (let i = 0; i <= TEST_CONFIG.COLLECTIBLE_INTERVAL; i++) {
        em.update();
      }

      const collectibles = em.getActiveCollectibles();
      for (const c of collectibles) {
        expect(c.x).toBeGreaterThanOrEqual(0);
        expect(c.collected).toBe(false);
      }
    });
  });

  describe("object pooling", () => {
    it("does not exceed MAX_OBSTACLES", () => {
      // Run many frames to try to spawn more than max
      for (let i = 0; i < 500; i++) {
        em.update();
      }

      expect(em.getActiveObstacles().length).toBeLessThanOrEqual(
        TEST_CONFIG.MAX_OBSTACLES,
      );
    });

    it("does not exceed MAX_COLLECTIBLES", () => {
      for (let i = 0; i < 500; i++) {
        em.update();
      }

      expect(em.getActiveCollectibles().length).toBeLessThanOrEqual(
        TEST_CONFIG.MAX_COLLECTIBLES,
      );
    });

    it("recycles off-screen entities", () => {
      // Spawn and let entities go off-screen
      for (let i = 0; i < 500; i++) {
        em.update();
      }

      // All active obstacles should be within canvas bounds or recently spawned
      for (const obs of em.getActiveObstacles()) {
        expect(obs.x).toBeGreaterThan(-100);
      }
    });
  });

  describe("difficulty progression", () => {
    it("increases difficulty level over time", () => {
      expect(em.getDifficultyLevel()).toBe(0);

      // Run enough frames for difficulty to increase
      for (let i = 0; i < 601; i++) {
        em.update();
      }

      expect(em.getDifficultyLevel()).toBe(1);
    });
  });

  describe("reset", () => {
    it("resets all state to initial values", () => {
      // Generate some state
      em.jump();
      for (let i = 0; i < 50; i++) em.update();

      em.reset();

      expect(em.getDamien().state).toBe("running");
      expect(em.getDamien().y).toBe(TEST_CONFIG.GROUND_Y);
      expect(em.getActiveObstacles().length).toBe(0);
      expect(em.getActiveCollectibles().length).toBe(0);
      expect(em.getFrameCount()).toBe(0);
      expect(em.getDifficultyLevel()).toBe(0);
    });
  });

  describe("frame count", () => {
    it("increments frame count on each update", () => {
      expect(em.getFrameCount()).toBe(0);
      em.update();
      expect(em.getFrameCount()).toBe(1);
      em.update();
      expect(em.getFrameCount()).toBe(2);
    });
  });
});
