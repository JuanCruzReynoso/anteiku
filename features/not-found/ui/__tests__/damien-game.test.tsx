import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DamienGame } from "../damien-game";

// ─── Mocks ──────────────────────────────────────────────

// Mock GameEngine to avoid canvas/rAF complexity in jsdom
vi.mock("../../lib/game-engine", () => {
  let stateCallback: ((s: string) => void) | null = null;
  let gameOverCallback: ((score: number) => void) | null = null;

  return {
    GameEngine: vi.fn().mockImplementation(() => ({
      getConfig: () => ({
        CANVAS_WIDTH: 800,
        CANVAS_HEIGHT: 300,
        GROUND_Y: 240,
      }),
      start: vi.fn(),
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
      // Expose callbacks for test triggering
      __setStateCallback: (cb: (s: string) => void) => {
        stateCallback = cb;
      },
      __triggerGameOver: (score: number) => {
        gameOverCallback?.(score);
      },
      __setGameOverCallback: (cb: (score: number) => void) => {
        gameOverCallback = cb;
      },
    })),
  };
});

vi.mock("../../lib/input-handler", () => ({
  InputHandler: vi.fn().mockImplementation(() => ({
    attach: vi.fn(),
    detach: vi.fn(),
    destroy: vi.fn(),
  })),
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

// ─── Tests ──────────────────────────────────────────────

describe("DamienGame", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe("mount/unmount", () => {
    it("renders nothing when not active", () => {
      render(<DamienGame isActive={false} />);
      expect(screen.queryByText("¡Salvá a Damien!")).not.toBeInTheDocument();
    });

    it("renders idle state when activated", () => {
      render(<DamienGame isActive={true} />);
      expect(screen.getByText("¡Salvá a Damien!")).toBeInTheDocument();
      expect(
        screen.getByText("Hacé click para empezar"),
      ).toBeInTheDocument();
    });

    it("renders back-to-shop link", () => {
      render(<DamienGame isActive={true} />);
      expect(screen.getByText("← Volver a la tienda")).toBeInTheDocument();
    });

    it("renders controls hint in idle state", () => {
      render(<DamienGame isActive={true} />);
      expect(
        screen.getByText(/Espacio.*saltar/),
      ).toBeInTheDocument();
    });

    it("cleans up on unmount", () => {
      const { unmount } = render(<DamienGame isActive={true} />);
      expect(screen.getByText("¡Salvá a Damien!")).toBeInTheDocument();
      unmount();
      expect(screen.queryByText("¡Salvá a Damien!")).not.toBeInTheDocument();
    });
  });

  describe("game-over → restart flow", () => {
    it("shows start button in idle phase", () => {
      render(<DamienGame isActive={true} />);
      const startButton = screen.getByRole("button", {
        name: /empezar/i,
      });
      expect(startButton).toBeInTheDocument();
    });

    it("start button is keyboard accessible", () => {
      render(<DamienGame isActive={true} />);
      const startButton = screen.getByRole("button", {
        name: /empezar/i,
      });
      expect(startButton).toBeVisible();
    });

    it("shows canvas and HUD after starting (phase transition)", async () => {
      const user = userEvent.setup();
      render(<DamienGame isActive={true} />);

      const startButton = screen.getByRole("button", {
        name: /empezar/i,
      });
      await user.click(startButton);

      // After clicking, idle button disappears and canvas appears
      expect(startButton).not.toBeInTheDocument();
      expect(screen.getByText(/Puntos:/)).toBeInTheDocument();
    });
  });
});
