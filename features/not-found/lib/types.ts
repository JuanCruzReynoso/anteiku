import type { SpriteLoader } from "./sprite-loader";

// ─── Game State ────────────────────────────────────────

export type GameState = "idle" | "playing" | "paused" | "game-over";

// ─── Geometry ──────────────────────────────────────────

export interface Vec2 {
  x: number;
  y: number;
}

// ─── Entities ──────────────────────────────────────────

export interface Entity {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  velocity: Vec2;
}

export interface Cat extends Entity {
  state: "running" | "jumping" | "ducking";
  frame: number;
  jumpCount: number;
}

export interface Obstacle extends Entity {
  type: "merch-box";
}

export interface Collectible extends Entity {
  type: "coffee-bean" | "coffee-bag";
  collected: boolean;
}

// ─── Config ────────────────────────────────────────────

export interface GameConfig {
  CANVAS_WIDTH: number;
  CANVAS_HEIGHT: number;
  GROUND_Y: number;
  GRAVITY: number;
  JUMP_FORCE: number;
  GAME_SPEED: number;
  OBSTACLE_INTERVAL: number;
  COLLECTIBLE_INTERVAL: number;
  MAX_OBSTACLES: number;
  MAX_COLLECTIBLES: number;
}

export const DEFAULT_CONFIG: GameConfig = {
  CANVAS_WIDTH: 960,
  CANVAS_HEIGHT: 360,
  GROUND_Y: 290,
  GRAVITY: 0.6,
  JUMP_FORCE: -12,
  GAME_SPEED: 5,
  OBSTACLE_INTERVAL: 90, // frames between obstacles
  COLLECTIBLE_INTERVAL: 150, // frames between collectibles
  MAX_OBSTACLES: 3,
  MAX_COLLECTIBLES: 3,
};

// ─── Score Values ──────────────────────────────────────

export const SCORE_VALUES = {
  COFFEE_BEAN: 10,
  COFFEE_BAG: 25,
  DISTANCE_PER_FRAME: 1,
} as const;
