// ─── Audio Hook Stubs ────────────────────────────────────
// Placeholder interface for game audio integration.
// Replace these with actual audio playback (e.g. Howler.js, Web Audio API)
// when audio assets are ready.

/**
 * Play a sound when Damien jumps.
 * @example Howler.play("sfx-jump");
 */
export function onJump(): void {
  // TODO: implement jump sound effect
}

/**
 * Play a sound when a collectible is picked up.
 * @param type — "coffee-bean" or "sticker"
 * @example Howler.play(`sfx-collect-${type}`);
 */
export function onCollect(_type: "coffee-bean" | "sticker"): void {
  // TODO: implement collect sound effect
}

/**
 * Play a sound when the game ends (collision).
 * @param finalScore — score at game over
 * @example Howler.play("sfx-game-over");
 */
export function onGameOver(_finalScore: number): void {
  // TODO: implement game-over sound effect
}

/**
 * Play background music loop while the game is active.
 * @example bgmLoop.play();
 */
export function startBgm(): void {
  // TODO: start background music
}

/**
 * Stop background music loop.
 * @example bgmLoop.stop();
 */
export function stopBgm(): void {
  // TODO: stop background music
}
