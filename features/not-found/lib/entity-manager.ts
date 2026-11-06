import type { Cat, Collectible, GameConfig, Obstacle } from "./types";

// ─── Object Pool ────────────────────────────────────────

class EntityPool<T extends { id: number }> {
  private available: T[] = [];
  private active: T[] = [];

  constructor(
    private factory: () => T,
    private maxSize: number,
  ) {}

  acquire(): T | null {
    if (this.active.length >= this.maxSize) return null;

    const entity = this.available.pop() ?? this.factory();
    this.active.push(entity);
    return entity;
  }

  release(entity: T): void {
    const idx = this.active.indexOf(entity);
    if (idx === -1) return;
    this.active.splice(idx, 1);
    this.available.push(entity);
  }

  getActive(): readonly T[] {
    return this.active;
  }

  reset(): void {
    this.available.push(...this.active);
    this.active = [];
  }
}

// ─── EntityManager ──────────────────────────────────────

export class EntityManager {
  private damien: Cat;
  private obstaclePool: EntityPool<Obstacle>;
  private collectiblePool: EntityPool<Collectible>;
  private obstacleTimer = 0;
  private collectibleTimer = 0;
  private frameCount = 0;
  private nextId = 1;

  // Difficulty progression
  private difficultyLevel = 0;
  private readonly DIFFICULTY_INTERVAL = 600;

  constructor(private config: GameConfig) {
    this.damien = this.createDamien();
    this.obstaclePool = new EntityPool(
      () => this.createObstacle(),
      config.MAX_OBSTACLES,
    );
    this.collectiblePool = new EntityPool(
      () => this.createCollectible(),
      config.MAX_COLLECTIBLES,
    );
  }

  // ─── Factory Methods ────────────────────────────────

  private createDamien(): Cat {
    return {
      id: 0,
      x: 80,
      y: this.config.GROUND_Y,
      width: 40,
      height: 40,
      velocity: { x: 0, y: 0 },
      state: "running",
      frame: 0,
      jumpCount: 0,
    };
  }

  private createObstacle(): Obstacle {
    return {
      id: this.nextId++,
      x: this.config.CANVAS_WIDTH + 50,
      y: this.config.GROUND_Y,
      width: 30,
      height: 40,
      velocity: { x: -this.getCurrentSpeed(), y: 0 },
      type: "merch-box",
    };
  }

  private createCollectible(): Collectible {
    const isBag = Math.random() < 0.25; // 25% chance coffee-bag
    return {
      id: this.nextId++,
      x: this.config.CANVAS_WIDTH + 50,
      y: this.config.GROUND_Y - 40 + Math.random() * 20,
      width: isBag ? 30 : 20,
      height: isBag ? 30 : 20,
      velocity: { x: -this.getCurrentSpeed(), y: 0 },
      type: isBag ? "coffee-bag" : "coffee-bean",
      collected: false,
    };
  }

  // ─── Difficulty Helpers ─────────────────────────────

  private getCurrentSpeed(): number {
    return this.config.GAME_SPEED * (1 + this.difficultyLevel * 0.05);
  }

  private getObstacleInterval(): number {
    return Math.max(
      15,
      Math.floor(
        this.config.OBSTACLE_INTERVAL / (1 + this.difficultyLevel * 0.1),
      ),
    );
  }

  private getCollectibleInterval(): number {
    return Math.max(
      30,
      Math.floor(
        this.config.COLLECTIBLE_INTERVAL / (1 + this.difficultyLevel * 0.05),
      ),
    );
  }

  private updateDifficulty(): void {
    if (
      this.frameCount > 0 &&
      this.frameCount % this.DIFFICULTY_INTERVAL === 0
    ) {
      this.difficultyLevel++;
    }
  }

  // ─── Damien Physics ─────────────────────────────────

  jump(): void {
    if (this.damien.jumpCount >= 2) return;
    this.damien.velocity.y = this.config.JUMP_FORCE;
    this.damien.state = "jumping";
    this.damien.jumpCount++;
  }

  duck(): void {
    if (this.damien.state === "jumping") return;
    this.damien.state = "ducking";
    this.damien.height = 20;
    this.damien.y = this.config.GROUND_Y;
  }

  release(): void {
    if (this.damien.state === "ducking") {
      this.damien.state = "running";
      this.damien.height = 40;
      this.damien.y = this.config.GROUND_Y;
    }
  }

  private updateDamienPhysics(): void {
    if (this.damien.state === "jumping") {
      this.damien.velocity.y += this.config.GRAVITY;
      this.damien.y += this.damien.velocity.y;

      if (this.damien.y >= this.config.GROUND_Y) {
        this.damien.y = this.config.GROUND_Y;
        this.damien.velocity.y = 0;
        this.damien.state = "running";
        this.damien.jumpCount = 0;
      }
    }

    if (this.damien.state === "running") {
      this.damien.frame = (this.damien.frame + 1) % 8;
    }
  }

  // ─── Spawning ───────────────────────────────────────

  private spawnObstacle(): void {
    this.obstacleTimer++;
    if (this.obstacleTimer >= this.getObstacleInterval()) {
      this.obstacleTimer = 0;
      const entity = this.obstaclePool.acquire();
      if (entity) {
        entity.x = this.config.CANVAS_WIDTH + 50;
        entity.y = this.config.GROUND_Y;
        entity.velocity.x = -this.getCurrentSpeed();
        entity.width = 30;
        entity.height = 40;
      }
    }
  }

  private spawnCollectible(): void {
    this.collectibleTimer++;
    if (this.collectibleTimer >= this.getCollectibleInterval()) {
      this.collectibleTimer = 0;
      const entity = this.collectiblePool.acquire();
      if (entity) {
        // Check spacing: don't spawn too close to any active obstacle
        const SPAWN_X = this.config.CANVAS_WIDTH + 50;
        const MIN_GAP = 180; // minimum px between obstacle and collectible
        const tooClose = this.obstaclePool.getActive().some(
          (obs) => obs.x < SPAWN_X && (SPAWN_X - obs.x) < MIN_GAP,
        );
        if (tooClose) {
          this.collectiblePool.release(entity);
          return;
        }

        const isBag = entity.type === "coffee-bag";
        entity.x = SPAWN_X;
        entity.y = this.config.GROUND_Y - 40 + Math.random() * 20;
        entity.velocity.x = -this.getCurrentSpeed();
        entity.width = isBag ? 30 : 20;
        entity.height = isBag ? 30 : 20;
        entity.collected = false;
      }
    }
  }

  // ─── Update ─────────────────────────────────────────

  update(): void {
    this.frameCount++;
    this.updateDifficulty();
    this.updateDamienPhysics();

    // Spawn new entities
    this.spawnObstacle();
    this.spawnCollectible();

    // Move obstacles leftward
    for (const obstacle of this.obstaclePool.getActive()) {
      obstacle.x += obstacle.velocity.x;
    }

    // Move collectibles leftward
    for (const collectible of this.collectiblePool.getActive()) {
      collectible.x += collectible.velocity.x;
    }

    // Recycle off-screen obstacles
    for (const obstacle of [...this.obstaclePool.getActive()]) {
      if (obstacle.x + obstacle.width < -50) {
        this.obstaclePool.release(obstacle);
      }
    }

    // Recycle off-screen collectibles
    for (const collectible of [...this.collectiblePool.getActive()]) {
      if (collectible.x + collectible.width < -50) {
        this.collectiblePool.release(collectible);
      }
    }
  }

  // ─── Getters ────────────────────────────────────────

  getDamien(): Cat {
    return this.damien;
  }

  getActiveObstacles(): readonly Obstacle[] {
    return this.obstaclePool.getActive();
  }

  getActiveCollectibles(): readonly Collectible[] {
    return this.collectiblePool.getActive();
  }

  getDifficultyLevel(): number {
    return this.difficultyLevel;
  }

  getFrameCount(): number {
    return this.frameCount;
  }

  // ─── Reset ──────────────────────────────────────────

  reset(): void {
    this.obstaclePool.reset();
    this.collectiblePool.reset();
    this.obstacleTimer = 0;
    this.collectibleTimer = 0;
    this.frameCount = 0;
    this.difficultyLevel = 0;
    this.damien = this.createDamien();
  }
}
