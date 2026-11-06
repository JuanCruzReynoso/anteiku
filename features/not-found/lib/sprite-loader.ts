// ─── Sprite Loader ──────────────────────────────────────
// Async preloading, in-memory cache, frame slicing for sprite sheets.

export interface SpriteFrameRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export interface SpriteSheetConfig {
  frameCount: number;
  frameWidth: number;
  frameHeight: number;
}

export class SpriteLoader {
  private sprites: Record<string, string>;
  private sheets: Record<string, SpriteSheetConfig>;
  private cache: Map<string, HTMLImageElement | null> = new Map();
  private ready = false;

  constructor(
    sprites: Record<string, string>,
    sheets: Record<string, SpriteSheetConfig> = {},
  ) {
    this.sprites = sprites;
    this.sheets = sheets;
  }

  async preload(): Promise<void> {
    const entries = Object.entries(this.sprites);
    const promises = entries.map(([name, src]) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          this.cache.set(name, img);
          resolve();
        };
        img.onerror = () => {
          // Graceful failure: store null
          this.cache.set(name, null);
          resolve();
        };
        img.src = src;
      });
    });

    await Promise.all(promises);
    this.ready = true;
  }

  get(name: string): HTMLImageElement | null {
    return this.cache.get(name) ?? null;
  }

  getFrame(name: string, frameIndex: number): SpriteFrameRect | null {
    const sheet = this.sheets[name];
    if (!sheet) return null;

    const img = this.get(name);
    if (!img) return null;

    const { frameCount, frameWidth, frameHeight } = sheet;
    const safeIndex = frameIndex % frameCount;
    const sx = safeIndex * frameWidth;
    const sy = 0;

    return {
      sx,
      sy,
      sw: frameWidth,
      sh: frameHeight,
    };
  }

  isReady(): boolean {
    return this.ready;
  }
}