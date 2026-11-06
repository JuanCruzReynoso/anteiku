import type { Cat, GameConfig, GameState } from "./types";
import { DEFAULT_CONFIG, SCORE_VALUES } from "./types";
import { EntityManager } from "./entity-manager";
import { CollisionDetector } from "./collision-detector";
import type { SpriteLoader } from "./sprite-loader";

// ─── Callbacks ──────────────────────────────────────────

export interface GameEngineCallbacks {
  onStateChange?: (state: GameState) => void;
  onScoreChange?: (score: number) => void;
  onGameOver?: (finalScore: number) => void;
}

// ─── Injectable Dependencies ────────────────────────────

export interface GameEngineDeps {
  requestFrame?: (cb: (time: number) => void) => number;
  cancelFrame?: (id: number) => void;
  spriteLoader?: SpriteLoader;
}

// ─── GameEngine ─────────────────────────────────────────

export class GameEngine {
  private config: GameConfig;
  private callbacks: GameEngineCallbacks;
  private entityManager: EntityManager;
  private state: GameState = "idle";
  private score = 0;
  private lastTime = 0;
  private animationFrameId = 0;
  private running = false;

  // FPS capping: 60fps target
  private readonly FRAME_DURATION = 1000 / 60;

  // Injectable animation frame functions (for testing without rAF)
  private raf: (cb: (time: number) => void) => number;
  private caf: (id: number) => void;

  // Bound handler for cleanup
  private boundVisibilityHandler: () => void;
  private spriteLoader?: SpriteLoader;

  constructor(
    config: Partial<GameConfig> = {},
    callbacks: GameEngineCallbacks = {},
    deps: GameEngineDeps = {},
  ) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.callbacks = callbacks;
    this.entityManager = new EntityManager(this.config);

    // Default to setTimeout fallback when rAF is unavailable (Node.js tests)
    this.raf =
      deps.requestFrame ??
      ((cb) => setTimeout(() => cb(Date.now()), 0) as unknown as number);
    this.caf = deps.cancelFrame ?? ((id) => clearTimeout(id));
    this.spriteLoader = deps.spriteLoader;

    this.boundVisibilityHandler = this.handleVisibilityChange.bind(this);

    if (typeof document !== "undefined") {
      document.addEventListener(
        "visibilitychange",
        this.boundVisibilityHandler,
      );
    }
  }

  setSpriteLoader(loader: SpriteLoader): void {
    this.spriteLoader = loader;
  }

  // ─── State Machine ─────────────────────────────────

  private setState(newState: GameState): void {
    if (this.state === newState) return;
    this.state = newState;
    this.callbacks.onStateChange?.(newState);
  }

  start(): void {
    if (this.state === "playing") return;

    this.setState("playing");

    if (!this.running) {
      this.running = true;
      this.lastTime = Date.now();
      this.animationFrameId = this.raf(this.loop);
    }
  }

  stop(): void {
    this.running = false;
    if (this.animationFrameId) {
      this.caf(this.animationFrameId);
      this.animationFrameId = 0;
    }
  }

  reset(): void {
    this.stop();
    this.score = 0;
    this.entityManager.reset();
    this.setState("idle");
  }

  // ─── Game Loop ─────────────────────────────────────

  private loop = (timestamp: number): void => {
    if (!this.running) return;

    const dt = timestamp - this.lastTime;

    if (dt >= this.FRAME_DURATION) {
      this.lastTime = timestamp - (dt % this.FRAME_DURATION);
      this.update();
    }

    this.animationFrameId = this.raf(this.loop);
  };

  // ─── Core Update (public for testing) ──────────────

  update(): void {
    if (this.state !== "playing") return;

    // Step 1: Move entities, spawn, apply physics
    this.entityManager.update();

    // Step 2: Distance score — +1 per frame
    this.score += SCORE_VALUES.DISTANCE_PER_FRAME;
    this.callbacks.onScoreChange?.(this.score);

    // Step 3: Collectible detection
    const damien = this.entityManager.getDamien();
    const collected = CollisionDetector.checkCollection(
      damien,
      this.entityManager.getActiveCollectibles(),
      5, // forgiving margin
    );

    if (collected) {
      collected.collected = true;
      const scoreValue =
        collected.type === "coffee-bag"
          ? SCORE_VALUES.COFFEE_BAG
          : SCORE_VALUES.COFFEE_BEAN;
      this.score += scoreValue;
      this.callbacks.onScoreChange?.(this.score);
    }

    // Step 4: Obstacle collision → game over
    for (const obstacle of this.entityManager.getActiveObstacles()) {
      if (CollisionDetector.checkAABB(damien, obstacle, 5)) {
        this.stop();
        this.setState("game-over");
        this.callbacks.onGameOver?.(this.score);
        return;
      }
    }
  }

  // ─── Input Delegation ──────────────────────────────

  jump(): void {
    if (this.state !== "playing") return;
    this.entityManager.jump();
  }

  duck(): void {
    if (this.state !== "playing") return;
    this.entityManager.duck();
  }

  release(): void {
    this.entityManager.release();
  }

  // ─── Visibility (pause on tab blur) ────────────────

  private handleVisibilityChange(): void {
    if (typeof document === "undefined") return;

    if (document.hidden && this.state === "playing") {
      this.stop();
      this.setState("paused");
    } else if (!document.hidden && this.state === "paused") {
      this.start();
    }
  }

  // ─── Rendering ─────────────────────────────────────

  render(ctx: CanvasRenderingContext2D): void {
    const { CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_Y } = this.config;

    // Background — fill with #0a0a0a
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Ground line — thin line at GROUND_Y + 40
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y + 40);
    ctx.lineTo(CANVAS_WIDTH, GROUND_Y + 40);
    ctx.stroke();

    // Subtle dotted pattern on ground
    ctx.fillStyle = "#222";
    for (let x = 0; x < CANVAS_WIDTH; x += 16) {
      ctx.fillRect(x, GROUND_Y + 44, 2, 2);
    }

    // Damien (black cat)
    const damien = this.entityManager.getDamien();
    // Try sprite rendering based on state
    let spriteDrawn = false;
    if (this.spriteLoader) {
      // Dead state handling
      if (this.state === "game-over") {
        const deadImg = this.spriteLoader.get("dead");
        if (deadImg) {
          ctx.drawImage(deadImg, damien.x, damien.y, damien.width, damien.height);
          // Overlay white X eyes
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2;
          // Left eye X
          ctx.beginPath();
          ctx.moveTo(damien.x + 8, damien.y + 10);
          ctx.lineTo(damien.x + 14, damien.y + 16);
          ctx.moveTo(damien.x + 14, damien.y + 10);
          ctx.lineTo(damien.x + 8, damien.y + 16);
          ctx.stroke();
          // Right eye X
          ctx.beginPath();
          ctx.moveTo(damien.x + 24, damien.y + 10);
          ctx.lineTo(damien.x + 30, damien.y + 16);
          ctx.moveTo(damien.x + 30, damien.y + 10);
          ctx.lineTo(damien.x + 24, damien.y + 16);
          ctx.stroke();
          spriteDrawn = true;
        }
      } else {
        const state = damien.state;
        const spriteName =
          state === "running" ? "run" : state === "jumping" ? "jump" : "duck";
        const img = this.spriteLoader.get(spriteName);
        if (img) {
          if (spriteName === "run") {
            const frameRect = this.spriteLoader.getFrame("run", damien.frame);
            if (frameRect) {
              ctx.drawImage(
                img,
                frameRect.sx,
                frameRect.sy,
                frameRect.sw,
                frameRect.sh,
                damien.x,
                damien.y,
                damien.width,
                damien.height,
              );
              spriteDrawn = true;
            }
          } else {
            ctx.drawImage(img, damien.x, damien.y, damien.width, damien.height);
            spriteDrawn = true;
          }
        }
      }
    }
    // Procedural fallback if sprite not drawn
    if (!spriteDrawn) {
      // Body
      ctx.fillStyle = "#1a1a1a";
      ctx.fillRect(damien.x, damien.y, damien.width, damien.height);
      // Left eye — yellow
      ctx.fillStyle = "#fbbf24";
      ctx.fillRect(damien.x + 8, damien.y + 10, 6, 6);
      // Right eye — cyan
      ctx.fillStyle = "#22d3ee";
      ctx.fillRect(damien.x + 24, damien.y + 10, 6, 6);
      // Ear triangles
      ctx.fillStyle = "#1a1a1a";
      ctx.beginPath();
      ctx.moveTo(damien.x + 4, damien.y);
      ctx.lineTo(damien.x + 12, damien.y - 8);
      ctx.lineTo(damien.x + 16, damien.y);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(damien.x + 24, damien.y);
      ctx.lineTo(damien.x + 28, damien.y - 8);
      ctx.lineTo(damien.x + 36, damien.y);
      ctx.fill();
    }

    // Obstacles
    for (const obstacle of this.entityManager.getActiveObstacles()) {
      // Try sprite rendering
      let obstacleSpriteDrawn = false;
      if (this.spriteLoader) {
        const img = this.spriteLoader.get(obstacle.type);
        if (img) {
          ctx.drawImage(img, obstacle.x, obstacle.y, obstacle.width, obstacle.height);
          obstacleSpriteDrawn = true;
        }
      }
      if (!obstacleSpriteDrawn) {
        // Merch box — gray with cross pattern
        ctx.fillStyle = "#6b7280";
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        // Cross pattern
        ctx.strokeStyle = "#4b5563";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(obstacle.x, obstacle.y);
        ctx.lineTo(
          obstacle.x + obstacle.width,
          obstacle.y + obstacle.height,
        );
        ctx.moveTo(obstacle.x + obstacle.width, obstacle.y);
        ctx.lineTo(obstacle.x, obstacle.y + obstacle.height);
        ctx.stroke();
      }
    }

    // Collectibles — coffee beans and coffee bags
    for (const collectible of this.entityManager.getActiveCollectibles()) {
      if (collectible.collected) continue;
      // Try sprite rendering
      let collectibleSpriteDrawn = false;
      if (this.spriteLoader) {
        const img = this.spriteLoader.get(collectible.type);
        if (img) {
          ctx.drawImage(img, collectible.x, collectible.y, collectible.width, collectible.height);
          collectibleSpriteDrawn = true;
        }
      }
      if (!collectibleSpriteDrawn) {
        if (collectible.type === "coffee-bag") {
          // Coffee bag — brown rectangle with label
          ctx.fillStyle = "#292524";
          ctx.fillRect(collectible.x, collectible.y, collectible.width, collectible.height);
          ctx.fillStyle = "#b91c1c";
          ctx.fillRect(collectible.x, collectible.y, collectible.width, 4);
          ctx.fillStyle = "#44403c";
          ctx.fillRect(collectible.x + 3, collectible.y + 10, collectible.width - 6, 2);
        } else {
          // Coffee bean — ellipse with center line
          ctx.fillStyle = "#92400e";
          ctx.beginPath();
          ctx.ellipse(
            collectible.x + 10,
            collectible.y + 10,
            8,
            6,
            0,
            0,
            Math.PI * 2,
          );
          ctx.fill();
          // Center line (coffee bean crease)
          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(collectible.x + 10, collectible.y + 4);
          ctx.lineTo(collectible.x + 10, collectible.y + 16);
          ctx.stroke();
        }
      }
    }
  }

  // ─── Getters ───────────────────────────────────────

  getState(): GameState {
    return this.state;
  }

  getScore(): number {
    return this.score;
  }

  getDamien(): Cat {
    return this.entityManager.getDamien();
  }

  getEntityManager(): EntityManager {
    return this.entityManager;
  }

  getConfig(): GameConfig {
    return this.config;
  }

  // ─── Cleanup ───────────────────────────────────────

  destroy(): void {
    this.stop();
    if (typeof document !== "undefined") {
      document.removeEventListener(
        "visibilitychange",
        this.boundVisibilityHandler,
      );
    }
  }
}
