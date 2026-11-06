import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// ─── Mocks ──────────────────────────────────────────────

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <div data-testid="motion-div" {...props}>
        {children}
      </div>
    ),
  },
}));

vi.mock("@components/motion", () => ({
  useReducedMotion: () => false,
}));

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: React.PropsWithChildren<{ href: string } & Record<string, unknown>>) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />;
  },
}));

// Mock logger
vi.mock("@/lib/logger", () => ({
  logger: {
    create: () => ({ error: vi.fn(), info: vi.fn(), warn: vi.fn() }),
  },
}));

// ─── Error Pages ────────────────────────────────────────

describe("Error page touchpoints render MascotDamien", () => {
  it("shop/error.tsx renders confused mascot", async () => {
    const ShopError = (await import("@/app/shop/error")).default;
    render(<ShopError error={new Error("test")} reset={vi.fn()} />);
    // size="md" renders PNG via <img>
    const imgs = document.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThan(0);
    expect(screen.getByText(/No se pudo cargar la tienda/)).toBeTruthy();
  });

  it("product/not-found.tsx renders confused mascot", async () => {
    const ProductNotFound = (await import("@/app/product/not-found")).default;
    render(<ProductNotFound />);
    const imgs = document.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThan(0);
    expect(screen.getByText(/Sin resultados/)).toBeTruthy();
  });

  it("checkout/confirmation renders celebrating mascot", async () => {
    const ConfirmationPage = (await import("@/app/checkout/confirmation/page")).default;
    render(<ConfirmationPage />);
    const imgs = document.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThan(0);
    expect(screen.getByText(/Confirmado/)).toBeTruthy();
  });
});
