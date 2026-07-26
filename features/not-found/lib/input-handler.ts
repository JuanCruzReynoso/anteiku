// ─── Callbacks ─────────────────────────────────────────

export interface InputCallbacks {
  onJump: () => void;
  onDuck: () => void;
  onRelease: () => void;
}

// ─── Debounce ────────────────────────────────────────────

/**
 * Minimum milliseconds between two consecutive jump/duck actions.
 * Prevents physics glitches from rapid or chattered key events.
 */
const INPUT_DEBOUNCE_MS = 50;

// ─── InputHandler ──────────────────────────────────────

export class InputHandler {
  private callbacks: InputCallbacks;
  private boundKeyDown: (e: KeyboardEvent) => void;
  private boundKeyUp: (e: KeyboardEvent) => void;
  private boundTouchStart: (e: TouchEvent) => void;
  private boundTouchEnd: (e: TouchEvent) => void;
  private attached = false;
  private attachedTarget: EventTarget | null = null;
  private lastActionTime = 0;

  constructor(callbacks: InputCallbacks) {
    this.callbacks = callbacks;
    this.boundKeyDown = this.handleKeyDown.bind(this);
    this.boundKeyUp = this.handleKeyUp.bind(this);
    this.boundTouchStart = this.handleTouchStart.bind(this);
    this.boundTouchEnd = this.handleTouchEnd.bind(this);
  }

  /**
   * Returns true if enough time has elapsed since the last action.
   * Used to debounce jump/duck to avoid physics glitches from rapid input.
   */
  private canAct(): boolean {
    const now = Date.now();
    if (now - this.lastActionTime < INPUT_DEBOUNCE_MS) return false;
    this.lastActionTime = now;
    return true;
  }

  // ─── Keyboard ───────────────────────────────────────

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.repeat) return;

    switch (e.code) {
      case "Space":
      case "ArrowUp":
        e.preventDefault();
        if (this.canAct()) this.callbacks.onJump();
        break;
      case "ArrowDown":
        e.preventDefault();
        if (this.canAct()) this.callbacks.onDuck();
        break;
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    switch (e.code) {
      case "ArrowDown":
        this.callbacks.onRelease();
        break;
    }
  }

  // ─── Touch ──────────────────────────────────────────

  private handleTouchStart(e: TouchEvent): void {
    e.preventDefault();
    const touch = e.touches[0];
    const screenWidth = window.innerWidth;

    if (touch.clientX < screenWidth / 2) {
      if (this.canAct()) this.callbacks.onJump();
    } else {
      if (this.canAct()) this.callbacks.onDuck();
    }
  }

  private handleTouchEnd(_e: TouchEvent): void {
    this.callbacks.onRelease();
  }

  // ─── Lifecycle ──────────────────────────────────────

  attach(target: EventTarget = globalThis): void {
    if (this.attached) return;
    this.attached = true;
    this.attachedTarget = target;

    target.addEventListener("keydown", this.boundKeyDown as EventListener);
    target.addEventListener("keyup", this.boundKeyUp as EventListener);
    target.addEventListener("touchstart", this.boundTouchStart as EventListener, {
      passive: false,
    });
    target.addEventListener("touchend", this.boundTouchEnd as EventListener, {
      passive: false,
    });
  }

  detach(target?: EventTarget): void {
    if (!this.attached) return;
    const effectiveTarget = target ?? this.attachedTarget ?? globalThis;
    this.attached = false;
    this.attachedTarget = null;

    effectiveTarget.removeEventListener("keydown", this.boundKeyDown as EventListener);
    effectiveTarget.removeEventListener("keyup", this.boundKeyUp as EventListener);
    effectiveTarget.removeEventListener("touchstart", this.boundTouchStart as EventListener);
    effectiveTarget.removeEventListener("touchend", this.boundTouchEnd as EventListener);
  }

  destroy(): void {
    this.detach();
  }
}
