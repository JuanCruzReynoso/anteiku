// ─── Callbacks ─────────────────────────────────────────

export interface InputCallbacks {
  onJump: () => void;
  onDuck: () => void;
  onRelease: () => void;
}

// ─── InputHandler ──────────────────────────────────────

export class InputHandler {
  private callbacks: InputCallbacks;
  private boundKeyDown: (e: KeyboardEvent) => void;
  private boundKeyUp: (e: KeyboardEvent) => void;
  private boundTouchStart: (e: TouchEvent) => void;
  private boundTouchEnd: (e: TouchEvent) => void;
  private attached = false;
  private attachedTarget: EventSource | null = null;

  constructor(callbacks: InputCallbacks) {
    this.callbacks = callbacks;
    this.boundKeyDown = this.handleKeyDown.bind(this);
    this.boundKeyUp = this.handleKeyUp.bind(this);
    this.boundTouchStart = this.handleTouchStart.bind(this);
    this.boundTouchEnd = this.handleTouchEnd.bind(this);
  }

  // ─── Keyboard ───────────────────────────────────────

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.repeat) return;

    switch (e.code) {
      case "Space":
      case "ArrowUp":
        e.preventDefault();
        this.callbacks.onJump();
        break;
      case "ArrowDown":
        e.preventDefault();
        this.callbacks.onDuck();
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
      this.callbacks.onJump();
    } else {
      this.callbacks.onDuck();
    }
  }

  private handleTouchEnd(_e: TouchEvent): void {
    this.callbacks.onRelease();
  }

  // ─── Lifecycle ──────────────────────────────────────

  attach(target: EventSource = globalThis): void {
    if (this.attached) return;
    this.attached = true;
    this.attachedTarget = target;

    target.addEventListener("keydown", this.boundKeyDown as EventListener);
    target.addEventListener("keyup", this.boundKeyUp as EventListener);
    target.addEventListener("touchstart", this.boundTouchStart, {
      passive: false,
    });
    target.addEventListener("touchend", this.boundTouchEnd, {
      passive: false,
    });
  }

  detach(target?: EventSource): void {
    if (!this.attached) return;
    const effectiveTarget = target ?? this.attachedTarget ?? globalThis;
    this.attached = false;
    this.attachedTarget = null;

    effectiveTarget.removeEventListener("keydown", this.boundKeyDown as EventListener);
    effectiveTarget.removeEventListener("keyup", this.boundKeyUp as EventListener);
    effectiveTarget.removeEventListener("touchstart", this.boundTouchStart);
    effectiveTarget.removeEventListener("touchend", this.boundTouchEnd);
  }

  destroy(): void {
    this.detach();
  }
}
