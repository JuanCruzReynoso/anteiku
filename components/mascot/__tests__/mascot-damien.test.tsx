import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MascotDamien } from "../mascot-damien";
import type { DamienPose } from "../mascot-config";
import { SIZE_MAP } from "../mascot-config";

// ─── Mocks ──────────────────────────────────────────────

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <div data-testid="motion-div" {...filterDomProps(props)}>
        {children}
      </div>
    ),
  },
}));

vi.mock("@components/motion", () => ({
  useReducedMotion: () => false,
}));

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string; width?: number; height?: number }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />;
  },
}));

// Filter out non-DOM props that framer-motion passes
function filterDomProps(props: Record<string, unknown>) {
  const domProps: Record<string, unknown> = {};
  const framerKeys = new Set([
    "initial", "animate", "whileHover", "whileTap", "exit",
    "transition", "variants", "style",
  ]);
  for (const [key, value] of Object.entries(props)) {
    if (!framerKeys.has(key)) {
      domProps[key] = value;
    }
  }
  // Apply style as inline width/height
  if (props.style && typeof props.style === "object") {
    const s = props.style as { width?: number; height?: number };
    if (s.width) domProps.style = { width: `${s.width}px`, height: `${s.height}px` };
  }
  return domProps;
}

// ─── All Poses ──────────────────────────────────────────

const ALL_POSES: DamienPose[] = [
  "happy", "confused", "startled", "sleeping", "celebrating",
  "pointing", "bored", "waving",
  "nervous", "thinking", "empty-box", "buffering",
];

// ─── Tests ──────────────────────────────────────────────

describe("MascotDamien", () => {
  describe("renders each pose without crashing", () => {
    ALL_POSES.forEach((pose) => {
      it(`renders "${pose}" at default size (md)`, () => {
        const { container } = render(<MascotDamien pose={pose} />);
        // Default size is md → should render PNG via <img>
        const img = container.querySelector("img");
        expect(img).toBeTruthy();
        expect(img).toHaveAttribute("src", `/mascot/${pose === "waving" ? "waving-hello" : pose}.png`);
      });
    });
  });

  describe("PNG rendering for md/lg/xl", () => {
    (["md", "lg", "xl"] as const).forEach((size) => {
      it(`size="${size}" renders <img> with PNG src`, () => {
        const { container } = render(<MascotDamien pose="happy" size={size} />);
        const img = container.querySelector("img");
        expect(img).toBeTruthy();
        expect(img).toHaveAttribute("src", "/mascot/happy.png");
        expect(container.querySelector("svg")).toBeNull();
      });
    });
  });

  describe("SVG rendering for xs/sm", () => {
    (["xs", "sm"] as const).forEach((size) => {
      it(`size="${size}" renders <svg>`, () => {
        const { container } = render(<MascotDamien pose="happy" size={size} />);
        const svg = container.querySelector("svg");
        expect(svg).toBeTruthy();
        expect(svg).toHaveAttribute("viewBox", "0 0 100 100");
        expect(container.querySelector("img")).toBeNull();
      });
    });
  });

  describe("applies correct size from SIZE_MAP", () => {
    (["xs", "sm", "md", "lg", "xl"] as const).forEach((size) => {
      it(`size="${size}" sets ${SIZE_MAP[size].width}x${SIZE_MAP[size].height}`, () => {
        render(<MascotDamien pose="happy" size={size} />);
        const motionDiv = screen.getByTestId("motion-div");
        expect(motionDiv).toHaveStyle({
          width: `${SIZE_MAP[size].width}px`,
          height: `${SIZE_MAP[size].height}px`,
        });
      });
    });
  });

  describe("applies custom className", () => {
    it("passes className to container", () => {
      render(<MascotDamien pose="happy" className="my-custom-class" />);
      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveClass("my-custom-class");
    });
  });

  describe("accessibility attributes", () => {
    it('has aria-hidden="true" when no ariaLabel', () => {
      render(<MascotDamien pose="happy" />);
      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveAttribute("aria-hidden", "true");
    });

    it('has role="img" and aria-label when ariaLabel provided', () => {
      render(<MascotDamien pose="happy" ariaLabel="Damien is happy" />);
      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveAttribute("role", "img");
      expect(motionDiv).toHaveAttribute("aria-label", "Damien is happy");
      expect(motionDiv).not.toHaveAttribute("aria-hidden");
    });
  });

  describe("Framer Motion wrapper", () => {
    it("wraps in motion.div when animated=true (default)", () => {
      render(<MascotDamien pose="happy" />);
      expect(screen.getByTestId("motion-div")).toBeTruthy();
    });

    it("wraps in motion.div when animated=false", () => {
      render(<MascotDamien pose="happy" animated={false} />);
      expect(screen.getByTestId("motion-div")).toBeTruthy();
    });
  });

  describe("SVG structure (xs/sm)", () => {
    it("SVG has aria-hidden", () => {
      render(<MascotDamien pose="happy" size="xs" />);
      const svg = document.querySelector("svg");
      expect(svg).toHaveAttribute("aria-hidden", "true");
    });

    it("SVG has viewBox", () => {
      render(<MascotDamien pose="happy" size="xs" />);
      const svg = document.querySelector("svg");
      expect(svg).toHaveAttribute("viewBox", "0 0 100 100");
    });

    it("SVG fills parent container", () => {
      render(<MascotDamien pose="happy" size="xs" />);
      const svg = document.querySelector("svg");
      expect(svg).toHaveClass("w-full", "h-full");
    });
  });

  describe("PNG image structure (md+)", () => {
    it("img has aria-hidden", () => {
      render(<MascotDamien pose="happy" size="md" />);
      const img = document.querySelector("img");
      expect(img).toHaveAttribute("aria-hidden", "true");
    });

    it("img fills parent container", () => {
      render(<MascotDamien pose="happy" size="md" />);
      const img = document.querySelector("img");
      expect(img).toHaveClass("w-full", "h-full");
    });
  });
});
