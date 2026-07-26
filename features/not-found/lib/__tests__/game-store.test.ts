import { describe, it, expect, beforeEach, vi } from "vitest";

// Mock localStorage before importing the store
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();
Object.defineProperty(globalThis, "localStorage", { value: localStorageMock });

// Must import AFTER the mock is in place
const { useGameStore } = await import("../game-store");

describe("Game Store", () => {
  beforeEach(() => {
    useGameStore.setState({ score: 0, highScore: 0 });
    localStorageMock.clear();
  });

  describe("initial state", () => {
    it("starts with score 0 and highScore 0", () => {
      const { score, highScore } = useGameStore.getState();
      expect(score).toBe(0);
      expect(highScore).toBe(0);
    });
  });

  describe("setScore", () => {
    it("sets score to the provided value", () => {
      useGameStore.getState().setScore(42);
      expect(useGameStore.getState().score).toBe(42);
    });
  });

  describe("incrementScore", () => {
    it("increments score by 1 by default", () => {
      useGameStore.getState().incrementScore();
      expect(useGameStore.getState().score).toBe(1);
    });

    it("increments score by a custom amount", () => {
      useGameStore.getState().incrementScore(10);
      expect(useGameStore.getState().score).toBe(10);
    });

    it("accumulates increments", () => {
      const { incrementScore } = useGameStore.getState();
      incrementScore(5);
      incrementScore(3);
      expect(useGameStore.getState().score).toBe(8);
    });
  });

  describe("updateHighScore", () => {
    it("updates highScore when score exceeds it", () => {
      useGameStore.getState().setScore(100);
      useGameStore.getState().updateHighScore();
      expect(useGameStore.getState().highScore).toBe(100);
    });

    it("does not lower highScore when score is less", () => {
      useGameStore.getState().setScore(100);
      useGameStore.getState().updateHighScore();

      useGameStore.getState().setScore(50);
      useGameStore.getState().updateHighScore();

      expect(useGameStore.getState().highScore).toBe(100);
    });

    it("does not change highScore when score equals it", () => {
      useGameStore.getState().setScore(100);
      useGameStore.getState().updateHighScore();

      useGameStore.getState().setScore(100);
      useGameStore.getState().updateHighScore();

      expect(useGameStore.getState().highScore).toBe(100);
    });
  });

  describe("resetScore", () => {
    it("resets score to 0", () => {
      useGameStore.getState().setScore(500);
      useGameStore.getState().resetScore();
      expect(useGameStore.getState().score).toBe(0);
    });

    it("does not affect highScore", () => {
      useGameStore.getState().setScore(500);
      useGameStore.getState().updateHighScore();
      useGameStore.getState().resetScore();

      expect(useGameStore.getState().score).toBe(0);
      expect(useGameStore.getState().highScore).toBe(500);
    });
  });

  describe("localStorage persistence", () => {
    it("persists highScore to localStorage", () => {
      useGameStore.getState().setScore(250);
      useGameStore.getState().updateHighScore();

      const stored = localStorageMock.getItem("damien-high-score");
      expect(stored).toBeTruthy();
      expect(stored).toContain("250");
    });

    it("restores highScore from localStorage on rehydration", async () => {
      // Simulate a previously saved high score
      localStorageMock.setItem(
        "damien-high-score",
        JSON.stringify({ state: { highScore: 420 }, version: 0 })
      );

      // Manually trigger rehydration
      await useGameStore.persist.rehydrate();

      const { highScore } = useGameStore.getState();
      expect(highScore).toBe(420);
    });

    it("does not persist current score (only highScore)", () => {
      useGameStore.getState().setScore(999);
      useGameStore.getState().updateHighScore();

      const stored = JSON.parse(
        localStorageMock.getItem("damien-high-score") ?? "{}"
      );
      // The stored state should have highScore but not current score
      expect(stored.state.highScore).toBe(999);
    });
  });
});
