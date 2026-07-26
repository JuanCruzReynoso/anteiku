import { describe, it, expect, vi, afterEach } from "vitest";
import { InputHandler } from "../input-handler";

// ─── Helpers ────────────────────────────────────────────

function createCallbacks() {
  return {
    onJump: vi.fn(),
    onDuck: vi.fn(),
    onRelease: vi.fn(),
  };
}

function pressKey(target: EventTarget, code: string, opts: Partial<KeyboardEventInit> = {}) {
  target.dispatchEvent(
    new KeyboardEvent("keydown", { code, bubbles: true, ...opts })
  );
}

function releaseKey(target: EventTarget, code: string) {
  target.dispatchEvent(
    new KeyboardEvent("keyup", { code, bubbles: true })
  );
}

function touchStart(target: EventTarget, clientX: number) {
  const touch = { clientX, clientY: 100, identifier: 0 } as Touch;
  const event = new TouchEvent("touchstart", {
    bubbles: true,
    cancelable: true,
    touches: [touch],
    changedTouches: [touch],
    targetTouches: [touch],
  });
  target.dispatchEvent(event);
}

function touchEnd(target: EventTarget) {
  target.dispatchEvent(
    new TouchEvent("touchend", {
      bubbles: true,
      cancelable: true,
      touches: [],
      changedTouches: [],
      targetTouches: [],
    })
  );
}

// ─── Tests ──────────────────────────────────────────────

describe("InputHandler", () => {
  let handler: InputHandler;
  let callbacks: ReturnType<typeof createCallbacks>;
  let target: EventTarget;

  afterEach(() => {
    handler?.destroy();
  });

  describe("keyboard events", () => {
    it("calls onJump when Space is pressed", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      pressKey(target, "Space");

      expect(callbacks.onJump).toHaveBeenCalledTimes(1);
      expect(callbacks.onDuck).not.toHaveBeenCalled();
    });

    it("calls onJump when ArrowUp is pressed", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      pressKey(target, "ArrowUp");

      expect(callbacks.onJump).toHaveBeenCalledTimes(1);
    });

    it("calls onDuck when ArrowDown is pressed", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      pressKey(target, "ArrowDown");

      expect(callbacks.onDuck).toHaveBeenCalledTimes(1);
      expect(callbacks.onJump).not.toHaveBeenCalled();
    });

    it("calls onRelease when ArrowDown is released", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      pressKey(target, "ArrowDown");
      releaseKey(target, "ArrowDown");

      expect(callbacks.onRelease).toHaveBeenCalledTimes(1);
    });

    it("ignores repeated keydown events (key repeat)", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      pressKey(target, "Space", { repeat: true });
      pressKey(target, "Space", { repeat: true });

      expect(callbacks.onJump).not.toHaveBeenCalled();
    });

    it("does not call callbacks for unrelated keys", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      pressKey(target, "KeyA");
      pressKey(target, "Enter");

      expect(callbacks.onJump).not.toHaveBeenCalled();
      expect(callbacks.onDuck).not.toHaveBeenCalled();
    });
  });

  describe("touch events", () => {
    it("calls onJump when tapping left half of screen", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      // Mock window.innerWidth
      vi.stubGlobal("innerWidth", 1000);
      touchStart(target, 300); // left half

      expect(callbacks.onJump).toHaveBeenCalledTimes(1);
      expect(callbacks.onDuck).not.toHaveBeenCalled();
    });

    it("calls onDuck when tapping right half of screen", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      vi.stubGlobal("innerWidth", 1000);
      touchStart(target, 700); // right half

      expect(callbacks.onDuck).toHaveBeenCalledTimes(1);
      expect(callbacks.onJump).not.toHaveBeenCalled();
    });

    it("calls onDuck when tapping at exact midpoint (right side)", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      vi.stubGlobal("innerWidth", 1000);
      touchStart(target, 500); // exact midpoint — 500 < 500 is false

      expect(callbacks.onDuck).toHaveBeenCalledTimes(1);
    });

    it("calls onJump at one pixel left of midpoint", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      vi.stubGlobal("innerWidth", 1000);
      touchStart(target, 499); // left of midpoint — 499 < 500 is true

      expect(callbacks.onJump).toHaveBeenCalledTimes(1);
    });

    it("calls onRelease on touchend", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();
      handler.attach(target);

      vi.stubGlobal("innerWidth", 1000);
      touchStart(target, 300);
      touchEnd(target);

      expect(callbacks.onRelease).toHaveBeenCalledTimes(1);
    });
  });

  describe("lifecycle", () => {
    it("prevents duplicate attach calls", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();

      handler.attach(target);
      handler.attach(target); // second call is no-op

      pressKey(target, "Space");

      // Should only fire once — no double-binding
      expect(callbacks.onJump).toHaveBeenCalledTimes(1);
    });

    it("stops receiving events after detach", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();

      handler.attach(target);
      handler.detach(target);

      pressKey(target, "Space");
      touchStart(target, 300);

      expect(callbacks.onJump).not.toHaveBeenCalled();
    });

    it("destroy calls detach internally", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();

      handler.attach(target);
      handler.destroy();

      pressKey(target, "Space");
      expect(callbacks.onJump).not.toHaveBeenCalled();
    });

    it("detach is idempotent", () => {
      callbacks = createCallbacks();
      handler = new InputHandler(callbacks);
      target = new EventTarget();

      handler.attach(target);
      handler.detach(target);
      handler.detach(target); // no-op, should not throw

      expect(callbacks.onJump).not.toHaveBeenCalled();
    });
  });
});
