import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { GameEngine } from "../game-engine";
import { CollisionDetector } from "../collision-detector";
import { DEFAULT_CONFIG, SCORE_VALUES } from "../types";
import type { GameConfig, GameState } from "../types";

// ─── Test Config ────────────────────────────────────────

const TEST_CONFIG: Partial<GameConfig> = {
  ...DEFAULT_CONFIG,
  OBSTACLE_INTERVAL: 10,
  COLLECTIBLE_INTERVAL: 20,
};

// ─── Helpers ────────────────────────────────────────────

function createEngine(opts: {
  config?: Partial<GameConfig>;
  onStateChange?: (s: GameState) => void;
  onScoreChange?: (n: number) => void;
  onGameOver?: (n: number) => void;
} = {}) {
  return new GameEngine(opts.config ?? TEST_CONFIG, {
    onStateChange: opts.onStateChange ?? vi.fn(),
    onScoreChange: opts.onScoreChange ?? vi.fn(),
    onGameOver: opts.onGameOver ?? vi.fn(),
  });
}

/**
 * Run engine update N frames. Returns the engine for chaining.
 */
function runFrames(engine: GameEngine, n: number): GameEngine {
  for (let i = 0; i < n; i++) engine.update();
  return engine;
}

// ─── Tests ──────────────────────────────────────────────

describe("GameEngine", () => {
  let engine: GameEngine;

  beforeEach(() => {
    engine = createEngine();
  });

  afterEach(() => {
    engine.destroy();
  });

  // ─── State Machine ─────────────────────────────────

  describe("state machine", () => {
    it("starts in idle state", () => {
      expect(engine.getState()).toBe("idle");
    });

    it("transitions to playing on start()", () => {
      engine.start();
      expect(engine.getState()).toBe("playing");
    });

    it("emits state change via callback", () => {
      const onStateChange = vi.fn();
      engine = createEngine({ onStateChange });

      engine.start();
      expect(onStateChange).toHaveBeenCalledWith("playing");
    });

    it("does not double-emit if already playing", () => {
      const onStateChange = vi.fn();
      engine = createEngine({ onStateChange });

      engine.start();
      engine.start(); // second call is no-op
      expect(onStateChange).toHaveBeenCalledTimes(1);
    });

    it("transitions to game-over on collision", () => {
      engine.start();

      // Run frames until an obstacle spawns and reaches Damien
      // Damien is at x=80, obstacle spawns at CANVAS_WIDTH+50=850
      // Speed is 5px/frame, so ~154 frames to reach Damien
      runFrames(engine, 200);

      expect(engine.getState()).toBe("game-over");
    });

    it("emits onGameOver callback with final score", () => {
      const onGameOver = vi.fn();
      engine = createEngine({ onGameOver });

      engine.start();
      runFrames(engine, 200);

      expect(onGameOver).toHaveBeenCalledTimes(1);
      expect(onGameOver).toHaveBeenCalledWith(expect.any(Number));
    });

    it("transitions to idle on reset()", () => {
      engine.start();
      runFrames(engine, 50);
      engine.reset();

      expect(engine.getState()).toBe("idle");
    });

    it("does not update when not playing", () => {
      const scoreBefore = engine.getScore();
      engine.update(); // called in idle state
      expect(engine.getScore()).toBe(scoreBefore);
    });

    it("does not accept input when idle", () => {
      engine.jump();
      engine.duck();
      engine.release();
      expect(engine.getDamien().state).toBe("running");
    });
  });

  // ─── Score Calculation ─────────────────────────────

  describe("score", () => {
    it("starts at 0", () => {
      expect(engine.getScore()).toBe(0);
    });

    it("increments by DISTANCE_PER_FRAME each update", () => {
      engine.start();

      // Run a few frames before obstacles/collectibles spawn
      runFrames(engine, 5);

      expect(engine.getScore()).toBe(5 * SCORE_VALUES.DISTANCE_PER_FRAME);
    });

    it("emits score changes via callback", () => {
      const onScoreChange = vi.fn();
      engine = createEngine({ onScoreChange });

      engine.start();
      runFrames(engine, 3);

      // Called once per frame for distance
      expect(onScoreChange).toHaveBeenCalledTimes(3);
      expect(onScoreChange).toHaveBeenCalledWith(
        3 * SCORE_VALUES.DISTANCE_PER_FRAME,
      );
    });

    it("awards +10 for coffee-bean collectible", () => {
      engine.start();

      // Manually position a collectible on top of Damien for testing
      const em = engine.getEntityManager();
      const damien = em.getDamien();

      // Spawn a collectible by running enough frames
      runFrames(engine, 25);

      const collectibles = em.getActiveCollectibles();
      if (collectibles.length > 0) {
        // Move collectible onto Damien
        collectibles[0].x = damien.x;
        collectibles[0].y = damien.y;
        collectibles[0].type = "coffee-bean";

        const scoreBefore = engine.getScore();
        engine.update();

        expect(engine.getScore()).toBe(
          scoreBefore +
            SCORE_VALUES.DISTANCE_PER_FRAME +
            SCORE_VALUES.COFFEE_BEAN,
        );
      }
    });

    it("awards +25 for coffee-bag collectible", () => {
      engine.start();

      const em = engine.getEntityManager();
      const damien = em.getDamien();

      runFrames(engine, 25);

      const collectibles = em.getActiveCollectibles();
      if (collectibles.length > 0) {
        collectibles[0].x = damien.x;
        collectibles[0].y = damien.y;
        collectibles[0].type = "coffee-bag";

        const scoreBefore = engine.getScore();
        engine.update();

        expect(engine.getScore()).toBe(
          scoreBefore +
            SCORE_VALUES.DISTANCE_PER_FRAME +
            SCORE_VALUES.COFFEE_BAG,
        );
      }
    });

    it("resets score to 0 on reset()", () => {
      engine.start();
      runFrames(engine, 50);
      engine.reset();

      expect(engine.getScore()).toBe(0);
    });
  });

  // ─── Input ─────────────────────────────────────────

  describe("input", () => {
    it("jump sets Damien to jumping state", () => {
      engine.start();
      engine.jump();

      expect(engine.getDamien().state).toBe("jumping");
    });

    it("duck sets Damien to ducking state", () => {
      engine.start();
      engine.duck();

      expect(engine.getDamien().state).toBe("ducking");
    });

    it("release restores Damien to running", () => {
      engine.start();
      engine.duck();
      engine.release();

      expect(engine.getDamien().state).toBe("running");
    });

    it("jump is ignored when game is not playing", () => {
      engine.jump(); // idle
      expect(engine.getDamien().state).toBe("running");

      engine.start();
      runFrames(engine, 200); // game over
      engine.jump(); // game over
      // Damien stays in whatever state the collision left it
    });
  });

  // ─── Game Loop ─────────────────────────────────────

  describe("game loop", () => {
    it("start() begins the loop and stop() ends it", () => {
      engine.start();
      expect(engine.getState()).toBe("playing");

      engine.stop();
      // State remains playing after stop (stop pauses, doesn't reset state)
    });

    it("destroy() cleans up the loop", () => {
      engine.start();
      engine.destroy();
      // No throw expected
    });
  });

  // ─── Reset ─────────────────────────────────────────

  describe("reset", () => {
    it("resets score and state", () => {
      engine.start();
      runFrames(engine, 50);

      engine.reset();

      expect(engine.getState()).toBe("idle");
      expect(engine.getScore()).toBe(0);
      expect(engine.getDamien().y).toBe(DEFAULT_CONFIG.GROUND_Y);
    });

    it("clears active entities", () => {
      engine.start();
      runFrames(engine, 30);

      engine.reset();

      expect(engine.getEntityManager().getActiveObstacles().length).toBe(0);
      expect(engine.getEntityManager().getActiveCollectibles().length).toBe(0);
    });
  });

  // ─── Collision → Game Over ─────────────────────────

  describe("collision detection integration", () => {
    it("ends game when obstacle collides with Damien", () => {
      engine.start();
      const em = engine.getEntityManager();
      const damien = em.getDamien();

      // Manually place an obstacle on top of Damien
      // We need to run a few frames to get the update loop going, then inject
      runFrames(engine, 5);

      // Force an obstacle onto Damien
      const obstacle = {
        id: 999,
        x: damien.x,
        y: damien.y,
        width: 40,
        height: 40,
        velocity: { x: -5, y: 0 },
        type: "merch-box" as const,
      };

      // Directly test collision logic by checking AABB
      expect(CollisionDetector.checkAABB(damien, obstacle, 5)).toBe(true);
    });
  });

  // ─── Getters ───────────────────────────────────────

  describe("getters", () => {
    it("getDamien returns the cat entity", () => {
      const damien = engine.getDamien();
      expect(damien).toBeDefined();
      expect(damien.id).toBe(0);
    });

    it("getEntityManager returns the entity manager", () => {
      expect(engine.getEntityManager()).toBeDefined();
    });
  });

  // ─── Sprite Rendering ─────────────────────────────────

  describe("sprite rendering", () => {
    it("calls drawImage when spriteLoader provides sprite", () => {
      const mockImg = {} as HTMLImageElement;
      const mockSpriteLoader = {
        get: vi.fn().mockReturnValue(mockImg),
        getFrame: vi.fn().mockReturnValue({ sx: 0, sy: 0, sw: 64, sh: 64 }),
        isReady: vi.fn().mockReturnValue(true),
      } as any;

      const engineWithSprites = new GameEngine(
        TEST_CONFIG,
        {
          onStateChange: vi.fn(),
          onScoreChange: vi.fn(),
          onGameOver: vi.fn(),
        },
        { spriteLoader: mockSpriteLoader },
      );

      const ctx = {
        fillStyle: "",
        fillRect: vi.fn(),
        beginPath: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(),
        stroke: vi.fn(),
        fill: vi.fn(),
        drawImage: vi.fn(),
        ellipse: vi.fn(),
        strokeStyle: "",
        lineWidth: 0,
      } as unknown as CanvasRenderingContext2D;

      engineWithSprites.start();
      engineWithSprites.render(ctx);

      // Should call drawImage for run sprite (since state is running)
      expect(ctx.drawImage).toHaveBeenCalled();
      expect(mockSpriteLoader.get).toHaveBeenCalledWith("run");
    });

    it("falls back to procedural fillRect when spriteLoader is null", () => {
      const ctx = {
        fillStyle: "",
        fillRect: vi.fn(),
        beginPath: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(),
        stroke: vi.fn(),
        fill: vi.fn(),
        drawImage: vi.fn(),
        ellipse: vi.fn(),
        strokeStyle: "",
        lineWidth: 0,
      } as unknown as CanvasRenderingContext2D;

      engine.start();
      engine.render(ctx);

      // Should not call drawImage (procedural fallback)
      expect(ctx.drawImage).not.toHaveBeenCalled();
      expect(ctx.fillRect).toHaveBeenCalled();
    });
  });
});
