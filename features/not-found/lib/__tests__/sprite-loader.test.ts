import { describe, it, expect, vi, beforeEach } from "vitest";
import { SpriteLoader } from "../sprite-loader";

// Mock Image constructor
class MockImage {
  src = "";
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;

  constructor() {
    // Simulate async load
    setTimeout(() => {
      if (this.src.includes("fail")) {
        this.onerror?.();
      } else {
        this.onload?.();
      }
    }, 0);
  }
}

// Replace global Image
vi.stubGlobal("Image", MockImage);

describe("SpriteLoader", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("preload", () => {
    it("resolves and sets isReady to true after loading", async () => {
      const loader = new SpriteLoader({ run: "/run.png" });
      expect(loader.isReady()).toBe(false);

      await loader.preload();

      expect(loader.isReady()).toBe(true);
    });

    it("loads images and returns them via get()", async () => {
      const loader = new SpriteLoader({ jump: "/jump.png" });
      await loader.preload();

      const img = loader.get("jump");
      expect(img).toBeInstanceOf(MockImage);
      expect(img?.src).toBe("/jump.png");
    });

    it("returns null for missing sprite name", async () => {
      const loader = new SpriteLoader({ run: "/run.png" });
      await loader.preload();

      expect(loader.get("nonexistent")).toBeNull();
    });

    it("handles load failure gracefully", async () => {
      const loader = new SpriteLoader({ fail: "/fail.png" });
      await loader.preload();

      expect(loader.isReady()).toBe(true);
      expect(loader.get("fail")).toBeNull();
    });

    it("caches same reference on duplicate get()", async () => {
      const loader = new SpriteLoader({ duck: "/duck.png" });
      await loader.preload();

      const img1 = loader.get("duck");
      const img2 = loader.get("duck");
      expect(img1).toBe(img2);
    });
  });

  describe("getFrame", () => {
    it("returns correct frame rect for run sheet", async () => {
      const sheets = {
        run: { frameCount: 4, frameWidth: 64, frameHeight: 64 },
      };
      const loader = new SpriteLoader({ run: "/run-sheet.png" }, sheets);
      await loader.preload();

      const frame = loader.getFrame("run", 2);
      expect(frame).toEqual({
        sx: 128, // 2 * 64
        sy: 0,
        sw: 64,
        sh: 64,
      });
    });

    it("wraps frame index via modulo", async () => {
      const sheets = {
        run: { frameCount: 4, frameWidth: 64, frameHeight: 64 },
      };
      const loader = new SpriteLoader({ run: "/run-sheet.png" }, sheets);
      await loader.preload();

      const frame = loader.getFrame("run", 5); // 5 % 4 = 1
      expect(frame).toEqual({
        sx: 64,
        sy: 0,
        sw: 64,
        sh: 64,
      });
    });

    it("returns null if sprite not loaded", async () => {
      const sheets = {
        run: { frameCount: 4, frameWidth: 64, frameHeight: 64 },
      };
      const loader = new SpriteLoader({}, sheets); // no sprites
      await loader.preload();

      expect(loader.getFrame("run", 0)).toBeNull();
    });

    it("returns null if sheet config missing", async () => {
      const loader = new SpriteLoader({ run: "/run-sheet.png" });
      await loader.preload();

      expect(loader.getFrame("run", 0)).toBeNull();
    });
  });
});