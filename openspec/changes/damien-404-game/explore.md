# Exploration: Damien 404 Mini-Game

## Current State

### 404 Handling
- **No global `not-found.tsx`** exists at `app/not-found.tsx`. The root `app/` directory has no not-found file.
- `app/product/not-found.tsx` exists — a product-specific 404 with Spanish text ("Sin resultados"). It's a simple static page with a search icon and a "Ver tienda" link.
- Next.js 16.2.x supports `app/not-found.tsx` (route-level) and `app/global-not-found.tsx` (experimental, bypasses layouts). The global version is experimental and **skips rendering** — it doesn't load layouts, fonts, or global styles.
- `app/global-error.tsx` exists (for runtime errors), uses `<html>` and `<body>` tags directly — this is the pattern for `global-not-found.tsx` too if used.

### Brand & Design System
- **Theme**: Black + white + deep red accent (`--primary: #b91c1c`). Japanese streetwear aesthetic, minimalist, editorial.
- **Fonts**: Geist Sans + Geist Mono (via `next/font/google`).
- **Animations**: `framer-motion` already in use. Existing `components/motion.tsx` exports `useAnimationVariants()` with `prefers-reduced-motion` support. CSS animations in `globals.css` (fade-in, slide-up, scanline).
- **Existing glitch component**: `components/glitch-title.tsx` — renders "ANTEIKU" with random character scrambling, chromatic aberration, and mystery word flashes. Already used on the home page hero. **This is the activation point** for the mini-game.
- **UI Components**: shadcn-style components in `components/ui/` (Button, Alert, Sheet, etc.).

### Tech Stack
- Next.js 16.2.10 (App Router, React 19.2.4)
- TypeScript (strict mode)
- Tailwind CSS v4 (no config file — uses `@theme inline` in globals.css)
- Framer Motion for animations
- Zustand for state management (cart store pattern with `persist` middleware)
- Vitest for testing

### Architecture Patterns
- Feature-based organization: `features/{domain}/ui/` and `features/{domain}/lib/`
- Client components marked with `"use client"` directive
- Components use `@/` path aliases
- No Canvas or game-related code exists anywhere in the codebase
- No existing sprite assets or game assets

## Affected Areas

| File/Directory | Why It's Affected |
|---|---|
| `app/not-found.tsx` | **NEW** — Global 404 page with Damien game |
| `features/not-found/` | **NEW** — Game feature directory (ui + lib) |
| `components/glitch-title.tsx` | Integration point — click on "ANTEIKU" triggers game activation |
| `app/layout.tsx` | May need to conditionally hide Navbar/Footer when game is active |
| `app/globals.css` | Game-specific CSS (canvas styles, animations) |
| `public/sprites/` | **NEW** — Cat sprite sheets, obstacles, collectibles |
| `lib/config.ts` | Game constants (speed, scoring coefficients) |
| `components/layout-wrapper.tsx` | May need to conditionally hide chrome when game is full-screen |

## Chrome Dino Game Mechanics (Reference)

### Core Loop
1. **Auto-run**: Character runs automatically left-to-right (ground scrolls)
2. **Jump**: Spacebar/Up arrow — short tap = short hop, hold = higher jump
3. **Duck**: Down arrow — character crouches, avoids overhead obstacles
4. **Collision**: Any overlap with obstacle = game over
5. **Restart**: Spacebar/tap after game over

### Scoring
- Distance-based: `score += speed × deltaTime × coefficient (0.025)`
- Score increases as speed increases (no bonus for collectibles in original)
- **Our addition**: Collectible items (coffee beans, merch) add bonus points
- Milestone flashes every 100 points
- Max score: 99,999 (resets to 0)

### Speed Progression
- Start: ~6 px/frame
- Acceleration: +0.001 px/frame²
- Max: ~13 px/frame
- Speed never stops increasing (eventually impossible)

### Obstacles
- **Cacti** (ground): Single, double, triple clusters — jump over
- **Pterodactyls** (air): 3 discrete height bands — duck under or jump over depending on height
- Spawn frequency increases with speed

### Day/Night Cycle
- Cosmetic only — flips background every ~700 points
- Can briefly throw off visual timing

## Approaches

### Approach 1: HTML5 Canvas (Recommended)

**Description**: Use a `<canvas>` element managed by a React client component. Game loop runs via `requestAnimationFrame`. All rendering (cat, obstacles, ground, UI) drawn on canvas.

**Pros**:
- Best performance for real-time games (60fps)
- No DOM thrashing — single element redraws
- Easy collision detection (bounding box math)
- Natural fit for sprite-based pixel art
- Chrome dino uses Canvas internally — closest to original

**Cons**:
- Canvas is imperative, not declarative — needs careful React integration
- Accessibility is harder (need separate accessible fallback)
- Text rendering on canvas is less crisp than DOM
- Need to manage game state outside React (refs + imperative code)

**Effort**: Medium

### Approach 2: CSS/DOM Animation

**Description**: Cat, obstacles, and collectibles as absolutely-positioned `<div>` elements animated with CSS transforms or framer-motion. Collision via `getBoundingClientRect()`.

**Pros**:
- Declarative — fits React mental model
- Easier accessibility (real DOM elements)
- Leverages existing Tailwind/Framer Motion
- CSS `will-change: transform` for GPU acceleration

**Cons**:
- Performance degrades with many DOM elements
- Collision detection via DOM API is slower
- Harder to do sprite sheet animations
- Frame rate inconsistencies on lower-end devices

**Effort**: Low-Medium

### Approach 3: WebGL/Three.js

**Description**: Full 3D or 2D WebGL rendering via Three.js or PixiJS.

**Pros**:
- Maximum visual flexibility
- Excellent performance

**Cons**:
- Massive dependency for a 404 page game
- Overkill for a 2D side-scroller
- Bundle size impact
- Steep learning curve for team

**Effort**: High

## Recommendation

**Approach 1: HTML5 Canvas** — it's what the original Chrome dino game uses, it's performant, and it's the right abstraction level for a side-scrolling sprite game.

### Architecture Design

```
features/not-found/
├── ui/
│   ├── not-found-page.tsx      # The 404 page (server → client handoff)
│   ├── damien-game.tsx          # Canvas game component ("use client")
│   ├── game-hud.tsx             # Score display, high score, restart button
│   └── game-over-overlay.tsx    # Game over screen with score + restart
└── lib/
    ├── game-engine.ts           # Core game loop, physics, collision
    ├── sprites.ts               # Sprite loading and animation frames
    ├── obstacles.ts             # Obstacle spawning and patterns
    ├── collectibles.ts          # Coffee bean / merch item logic
    ├── input.ts                 # Keyboard + touch input handler
    ├── audio.ts                 # Sound effect manager (Web Audio API)
    └── constants.ts             # Game tuning values
```

### Integration Flow

1. User hits a 404 route → Next.js renders `app/not-found.tsx`
2. `not-found.tsx` shows a styled page with "404" + "ANTEIKU" text (using GlitchTitle)
3. Clicking/tapping "ANTEIKU" activates the game
4. Game renders in a full-width Canvas within the page layout
5. Navbar/Footer remain visible (or optionally hidden in full-screen mode)
6. Score persists to `localStorage` (high score only)
7. Game over shows overlay with score + "Play Again" + link to home

### Sprite Requirements

| Asset | Description | Format |
|---|---|---|
| Damien cat (idle) | Black cat standing, 2-frame animation | PNG sprite sheet |
| Damien cat (run) | Black cat running, 4-frame animation | PNG sprite sheet |
| Damien cat (jump) | Black cat jumping, 2-frame animation | PNG sprite sheet |
| Damien cat (duck) | Black cat crouching, 2-frame animation | PNG sprite sheet |
| Damien cat (dead) | Black cat fallen, 1 frame | PNG |
| Coffee bean | Collectible, spinning animation, 4 frames | PNG sprite sheet |
| Merch box | Obstacle (ground), various sizes | PNG |
| Tote bag | Obstacle (ground), larger | PNG |
| Cat figure | Collectible, bobbing | PNG sprite sheet |
| Ground tiles | Scrolling ground texture | PNG (tileable) |
| Clouds | Background parallax layer | PNG |
| Moon/stars | Night mode background | PNG |

**Total**: ~12 sprite assets needed. Can start with simple colored rectangles and replace with pixel art later.

### Scoring System

- **Distance points**: `speed × deltaTime × 0.025` (matches Chrome dino)
- **Coffee bean**: +50 points
- **Merch item**: +100 points
- **Cat figure**: +200 points (rare)
- **High score**: `localStorage.setItem('damien-high-score', score)`
- **Milestone flash**: Every 100 points, brief screen flash

### Mobile Support

- **Touch zones**: Left half of screen = jump, right half = duck
- **Tap**: Jump (short press)
- **Long press**: Higher jump
- **Swipe down**: Duck
- **Responsive canvas**: `devicePixelRatio` aware, scales to viewport width

### Audio (Optional — Phase 2)

- Jump sound: Short "boing" (Web Audio API oscillator or small MP3)
- Collect sound: "Ding" for coffee bean, "cha-ching" for merch
- Crash sound: Brief "thud"
- Background: No music (matches Chrome dino minimalism)
- All audio muted by default, toggle in HUD

## Technical Risks

| Risk | Severity | Mitigation |
|---|---|---|
| Canvas + React hydration mismatch | Medium | Use `useRef` for canvas, manage state imperatively, avoid SSR of canvas |
| Performance on low-end mobile | Medium | Limit sprite complexity, use `devicePixelRatio` cap, requestAnimationFrame with delta time |
| Bundle size increase | Low | Game code is lazy-loaded only on 404 page. No new npm dependencies needed. |
| Accessibility | Medium | Provide keyboard controls (already built-in), add ARIA labels, provide non-game 404 fallback for screen readers |
| Asset creation time | Medium | Start with programmatic placeholders (colored rectangles), iterate to pixel art |
| Night mode CSS variable conflict | Low | Game uses its own color palette, not CSS variables |
| `global-not-found.tsx` skips layouts | High (if used) | **Use `app/not-found.tsx` instead** — it renders within the layout, so Navbar/Footer/fonts work. `global-not-found.tsx` is experimental and bypasses everything. |

## Key Decision: `not-found.tsx` vs `global-not-found.tsx`

**Use `app/not-found.tsx`** (NOT `global-not-found.tsx`):

- `not-found.tsx` renders within the root layout → fonts, theme, Navbar, Footer all work
- `global-not-found.tsx` is experimental, skips rendering entirely → you'd need to manually re-import fonts, styles, etc.
- `not-found.tsx` is triggered by `notFound()` calls AND unmatched routes
- The existing `app/product/not-found.tsx` pattern confirms this is the project's convention

## Ready for Proposal

**Yes** — the exploration is complete. The orchestrator should:

1. Confirm the approach (Canvas vs DOM) with the user
2. Confirm whether audio is in scope (Phase 1 or Phase 2)
3. Confirm whether pixel art assets are needed immediately or if programmatic placeholders are acceptable
4. Proceed to `sdd-propose` with the Canvas approach as the recommended path
