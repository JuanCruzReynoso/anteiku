# Proposal: Damien Game Sprite Extension

## Intent

The 404 runner game (`features/not-found/ui/damien-game.tsx`) currently renders all entities procedurally (rectangles, ellipses, strokes). New pixel art sprites with transparent backgrounds exist in `C:\Users\ChillOutKet\Dev\damien\` but are not wired into the game. This change replaces procedural rendering with sprite-based rendering, adds sprite sheet animation for the run cycle, and integrates the new item sprites.

## Scope

### In Scope
- Copy new sprites to `public/mascot/game/` and `public/mascot/items/`
- Create a `SpriteLoader` utility for async image preloading with cache
- Replace procedural Damien rendering with sprite images (run sheet, jump, duck, dead)
- Implement sprite sheet frame slicing for 4-frame run animation
- Replace procedural obstacle/collectible rendering with item sprites
- Clean up run sprite sheet text labels (crop or mask during rendering)
- Improve dead sprite visibility (X eyes on dark background)
- Update tests for sprite loading and rendering paths

### Out of Scope
- New game mechanics (obstacle types and collectibles already exist in entity-manager)
- Difficulty tuning or scoring changes
- Audio/sound effects
- Mobile-specific sprite optimizations
- Sprite sheet authoring tools or pipeline

## Capabilities

### New Capabilities
- `sprite-loader`: Async image preloading utility with in-memory cache, supports sprite sheet frame slicing and fallback to procedural rendering on load failure
- `sprite-rendering`: Canvas rendering layer that draws loaded sprites for Damien states (run, jump, duck, dead) and game items (coffee-bean, coffee-bag, merch-box)

### Modified Capabilities
- None (game mechanics are unchanged — entity types, spawning, collision, and scoring remain as-is)

## Approach

1. **Asset migration**: Copy sprites from `C:\Users\ChillOutKet\Dev\damien\` to `public/mascot/game/` (character) and `public/mascot/items/` (obstacles/collectibles). Remove text labels from run sprite sheet using canvas crop at load time.
2. **SpriteLoader** (`features/not-found/lib/sprite-loader.ts`): Preloads `HTMLImageElement` objects, exposes `get(name)` and `isReady()`. Returns `null` for missing sprites so rendering can fall back to procedural.
3. **GameEngine.render() refactor**: Accept optional `SpriteLoader` dependency. When sprites are loaded, draw `ctx.drawImage()` with frame source rects for run animation. When not loaded, keep existing procedural fallback.
4. **Dead state rendering**: Use `dead-transparent.png` with white X eyes drawn over for visibility on dark `#0a0a0a` background.
5. **GameCanvas integration**: Preload sprites before game start, pass loader to engine via constructor.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `features/not-found/lib/sprite-loader.ts` | New | Async sprite preloading utility |
| `features/not-found/lib/game-engine.ts` | Modified | Accept SpriteLoader, replace procedural draw calls |
| `features/not-found/lib/types.ts` | Modified | Add SpriteLoader to GameEngineDeps interface |
| `features/not-found/ui/game-canvas.tsx` | Modified | Preload sprites before game loop starts |
| `public/mascot/game/` | New dir | Character sprites (run-sheet, jump, duck, dead, dead-alt) |
| `public/mascot/items/` | New dir | Item sprites (coffee-bean, coffee-bag, box) |
| `features/not-found/ui/__tests__/damien-game.test.tsx` | Modified | Add sprite loading mock and rendering assertions |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Sprite load failure (network, CORS) | Medium | Fallback to procedural rendering when sprite not loaded |
| Run sprite sheet has text labels | High | Crop/mask labels at render time using known frame dimensions |
| Dead sprite X eyes invisible on dark bg | Medium | Draw white X overlay on top of sprite during dead state render |
| Sprite file size impacts 404 page load | Low | Sprites are small PNGs; lazy-load only when game activates |

## Rollback Plan

Revert the `SpriteLoader` import and rendering path in `game-engine.ts` — the procedural fallback is kept intact. Remove `public/mascot/game/` and `public/mascot/items/` directories. No schema or data changes involved.

## Dependencies

- New sprite assets must exist at `C:\Users\ChillOutKet\Dev\damien\` (confirmed present)
- No external npm packages required — uses native `HTMLImageElement` and Canvas API

## Success Criteria

- [ ] All character states render using sprite images (run, jump, duck, dead)
- [ ] Run animation cycles through 4 frames at correct speed
- [ ] Obstacles and collectibles render using item sprites
- [ ] Game falls back to procedural rendering if sprites fail to load
- [ ] Existing tests pass; new tests cover sprite loading paths
- [ ] Dead state X eyes are clearly visible on dark background
