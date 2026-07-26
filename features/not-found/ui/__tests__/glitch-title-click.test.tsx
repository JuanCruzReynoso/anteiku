import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlitchTitle } from "@/components/glitch-title";

// Mock framer-motion to avoid animation complexity in tests
vi.mock("framer-motion", () => ({
  motion: {
    span: ({ children, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
      <span {...props}>{children}</span>
    ),
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
      <div {...props}>{children}</div>
    ),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

describe("GlitchTitle", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders without onClick (backward compatible)", () => {
    render(<GlitchTitle />);
    const chars = screen.getAllByText(/^[A-Z]$/);
    expect(chars).toHaveLength(7); // A-N-T-E-I-K-U
    expect(chars[0].closest("[class*='inline-block']")).toBeInTheDocument();
  });

  it("renders with className prop", () => {
    render(<GlitchTitle className="text-4xl" />);
    const chars = screen.getAllByText(/^[A-Z]$/);
    expect(chars[0].closest("[class*='text-4xl']")).toBeInTheDocument();
  });

  it("renders as button role when onClick is provided", () => {
    const onClick = vi.fn();
    render(<GlitchTitle onClick={onClick} />);
    expect(screen.getByRole("button", { name: /activar juego/i })).toBeInTheDocument();
  });

  it("does not have button role without onClick", () => {
    render(<GlitchTitle />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<GlitchTitle onClick={onClick} />);

    const button = screen.getByRole("button", { name: /activar juego/i });
    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick on Enter key press", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<GlitchTitle onClick={onClick} />);

    const button = screen.getByRole("button", { name: /activar juego/i });
    button.focus();
    await user.keyboard("{Enter}");

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick on Space key press", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<GlitchTitle onClick={onClick} />);

    const button = screen.getByRole("button", { name: /activar juego/i });
    button.focus();
    await user.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("has tabIndex when onClick is provided", () => {
    const onClick = vi.fn();
    render(<GlitchTitle onClick={onClick} />);
    const button = screen.getByRole("button", { name: /activar juego/i });
    expect(button).toHaveAttribute("tabindex", "0");
  });

  it("does not have tabIndex without onClick", () => {
    render(<GlitchTitle />);
    const chars = screen.getAllByText(/^[A-Z]$/);
    const container = chars[0].closest("[class*='inline-block']");
    expect(container).not.toHaveAttribute("tabindex");
  });
});
