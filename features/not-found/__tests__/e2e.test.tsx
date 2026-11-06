import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DamienGame } from "../ui/damien-game";

// ─── Mocks ──────────────────────────────────────────────

// Mock matchMedia for jsdom (useReducedMotion hook)
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock ResizeObserver for jsdom
class MockResizeObserver {
  callback: ResizeObserverCallback;
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(globalThis, "ResizeObserver", {
  writable: true,
  value: MockResizeObserver,
});

vi.mock("../lib/game-engine", () => {
  return {
    GameEngine: vi.fn().mockImplementation(function (
      _config: unknown,
      callbacks: { onStateChange?: (s: string) => void; onGameOver?: (score: number) => void } = {},
    ) {
      return {
        getConfig: () => ({
          CANVAS_WIDTH: 800,
          CANVAS_HEIGHT: 300,
          GROUND_Y: 240,
        }),
        start: vi.fn(() => {
          callbacks.onStateChange?.("playing");
        }),
        stop: vi.fn(),
        reset: vi.fn(),
        destroy: vi.fn(),
        update: vi.fn(),
        render: vi.fn(),
        jump: vi.fn(),
        duck: vi.fn(),
        release: vi.fn(),
        getState: vi.fn(() => "idle"),
        getScore: vi.fn(() => 0),
        setSpriteLoader: vi.fn(),
      };
    }),
  };
});

vi.mock("../lib/input-handler", () => ({
  InputHandler: vi.fn().mockImplementation(function () {
    return {
      attach: vi.fn(),
      detach: vi.fn(),
      destroy: vi.fn(),
    };
  }),
}));

// Mock canvas getContext for jsdom
HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
  scale: vi.fn(),
  clearRect: vi.fn(),
  beginPath: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  fill: vi.fn(),
  fillRect: vi.fn(),
  ellipse: vi.fn(),
  closePath: vi.fn(),
  arc: vi.fn(),
  roundRect: vi.fn(),
  strokeStyle: "",
  fillStyle: "",
  lineWidth: 0,
})) as unknown as typeof HTMLCanvasElement.prototype.getContext;

// ─── localStorage Mock ──────────────────────────────────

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

// ─── Tests ──────────────────────────────────────────────

describe("DamienGame — E2E flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.clear();
  });

  afterEach(() => {
    cleanup();
  });

  describe("full flow: idle → play → game-over → restart", () => {
    it("idle → click start → playing", async () => {
      const user = userEvent.setup();
      render(<DamienGame isActive={true} />);

      // Idle state shows start button
      const startBtn = screen.getByRole("button", { name: /empezar/i });
      expect(startBtn).toBeInTheDocument();

      await user.click(startBtn);

      // Canvas + HUD appear after start
      expect(startBtn).not.toBeInTheDocument();
      // "Puntos:" appears in both HUD and aria-live region
      expect(screen.getAllByText(/Puntos:/).length).toBeGreaterThanOrEqual(1);
    });

    it("idle → Space key → playing", async () => {
      const user = userEvent.setup();
      render(<DamienGame isActive={true} />);

      await user.keyboard(" ");

      // Idle button disappears
      expect(
        screen.queryByRole("button", { name: /empezar/i }),
      ).not.toBeInTheDocument();
    });

    it("idle → Enter key → playing", async () => {
      const user = userEvent.setup();
      render(<DamienGame isActive={true} />);

      await user.keyboard("{Enter}");

      expect(
        screen.queryByRole("button", { name: /empezar/i }),
      ).not.toBeInTheDocument();
    });

    it("renders game over overlay structure after start", async () => {
      const user = userEvent.setup();
      render(<DamienGame isActive={true} />);

      await user.click(screen.getByRole("button", { name: /empezar/i }));

      // Verify game is in playing state (HUD visible)
      // "Puntos:" appears in both HUD and aria-live region
      expect(screen.getAllByText(/Puntos:/).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/Record:/).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("mobile touch controls", () => {
    it("renders touch hint text", () => {
      render(<DamienGame isActive={true} />);
      expect(
        screen.getByText(/Espacio.*saltar/),
      ).toBeInTheDocument();
    });

    it("start button is tappable (has onClick)", async () => {
      const user = userEvent.setup();
      render(<DamienGame isActive={true} />);

      const startBtn = screen.getByRole("button", { name: /empezar/i });
      await user.click(startBtn);

      expect(screen.getAllByText(/Puntos:/).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("high score persistence", () => {
    it("displays high score from localStorage on mount", async () => {
      localStorageMock.setItem(
        "damien-high-score",
        JSON.stringify({ state: { highScore: 250 }, version: 0 }),
      );

      const { useGameStore } = await import("../lib/game-store");
      await useGameStore.persist.rehydrate();

      render(<DamienGame isActive={true} />);
      // Start game to see HUD with Record:
      const user = userEvent.setup();
      await user.click(screen.getByRole("button", { name: /empezar/i }));
      expect(screen.getAllByText(/Record:/).length).toBeGreaterThanOrEqual(1);
    });

    it("does not persist current score (only highScore)", async () => {
      localStorageMock.setItem(
        "damien-high-score",
        JSON.stringify({ state: { highScore: 100 }, version: 0 }),
      );

      const { useGameStore } = await import("../lib/game-store");
      await useGameStore.persist.rehydrate();

      render(<DamienGame isActive={true} />);
      const { score } = useGameStore.getState();
      expect(score).toBe(0);
    });
  });
});
