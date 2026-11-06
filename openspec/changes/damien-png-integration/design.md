# Design: Damien PNG Integration

## Technical Approach

Replace the 12 SVG pose components with AI-generated PNG illustrations for md/lg/xl sizes, using `next/image` for optimization. Keep SVG fallback for xs/sm (24px/48px too small for PNG detail). Add `empty-box` and `buffering` poses. Update touchpoints to use new poses semantically.

## Architecture Decisions

| Decision | Option A | Option B | Tradeoff | Decision |
|----------|----------|----------|----------|----------|
| Rendering strategy | `<img>` tag with `next/image` | `<Image>` component with priority prop | `next/image` handles format optimization (WebP/AVIF) automatically | `next/image` — native optimization, no config overhead |
| SVG→PNG cutoff | `SIZE_THRESHOLD = "md"` | Dynamic breakpoint based on container width | Static threshold is predictable; dynamic adds complexity | `SIZE_THRESHOLD = "md"` — simple, matches spec |
| SVG fallback | Keep 2 new SVG files only | Keep all 14 SVG files | Only 2 new poses need SVG fallback for xs/sm; original 12 are redundant at those sizes | Keep only `EmptyBoxPose` and `BufferingPose` |
| Pose resolution | Map to `<img>` or `<Component>` | Single component with conditional render | Map-based is clearer, follows existing `POSE_COMPONENTS` pattern | Map-based — consistent with codebase |

## Data Flow

    ┌─────────────────────────────────────────────────────┐
    │                  MascotDamien                        │
    │  pose="happy"  size="md"  animated={false}          │
    └──────────────────────┬──────────────────────────────┘
                           │
              ┌────────────┴────────────┐
              │  size >= SIZE_THRESHOLD? │
              └────────────┬────────────┘
                    ┌──────┴──────┐
                    │ YES         │ NO
                    ▼             ▼
              ┌──────────┐  ┌──────────┐
              │ <img>    │  │ <svg>    │
              │ next/    │  │ Pose     │
              │ image    │  │ Component│
              └──────────┘  └──────────┘
                    │
                    ▼
              /mascot/{pose}.png

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `public/mascot/happy.png` | Create | PNG asset for happy pose |
| `public/mascot/confused.png` | Create | PNG asset for confused pose |
| `public/mascot/startled.png` | Create | PNG asset for startled pose |
| `public/mascot/sleeping.png` | Create | PNG asset for sleeping pose |
| `public/mascot/celebrating.png` | Create | PNG asset for celebrating pose |
| `public/mascot/pointing.png` | Create | PNG asset for pointing pose |
| `public/mascot/shrugging.png` | Create | PNG asset for shrugging pose |
| `public/mascot/peeking.png` | Create | PNG asset for peeking pose |
| `public/mascot/bored.png` | Create | PNG asset for bored pose |
| `public/mascot/waving.png` | Create | PNG asset for waving pose |
| `public/mascot/nervous.png` | Create | PNG asset for nervous pose |
| `public/mascot/thinking.png` | Create | PNG asset for thinking pose |
| `public/mascot/empty-box.png` | Create | PNG asset for empty-box pose |
| `public/mascot/buffering.png` | Create | PNG asset for buffering pose |
| `components/mascot/mascot-damien.tsx` | Modify | Add size-conditional PNG/SVG rendering logic |
| `components/mascot/mascot-config.ts` | Modify | Extend `DamienPose` type, add `SIZE_THRESHOLD` constant |
| `components/mascot/poses/empty-box.tsx` | Create | SVG fallback for xs/sm (EmptyBoxPose) |
| `components/mascot/poses/buffering.tsx` | Create | SVG fallback for xs/sm (BufferingPose) |
| `components/mascot/poses/happy.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/confused.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/startled.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/sleeping.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/celebrating.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/pointing.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/shrugging.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/peeking.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/bored.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/waving.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/nervous.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/poses/thinking.tsx` | Delete | SVG replaced by PNG for md+ |
| `components/mascot/__tests__/mascot-damien.test.tsx` | Modify | Update tests for PNG rendering, add new poses |

## Interfaces / Contracts

```typescript
// mascot-config.ts additions
export type DamienPose =
  | "happy" | "confused" | "startled" | "sleeping" | "celebrating"
  | "pointing" | "shrugging" | "peeking" | "bored" | "waving"
  | "nervous" | "thinking"
  | "empty-box" | "buffering";  // NEW

export const SIZE_THRESHOLD: DamienSize = "md";

// mascot-damien.tsx — rendering strategy
function shouldRenderPNG(size: DamienSize): boolean {
  const sizeOrder: DamienSize[] = ["xs", "sm", "md", "lg", "xl"];
  return sizeOrder.indexOf(size) >= sizeOrder.indexOf(SIZE_THRESHOLD);
}
```

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | PNG rendering for md/lg/xl | Assert `<img>` element exists, `<svg>` does not |
| Unit | SVG rendering for xs/sm | Assert `<svg>` element exists, `<img>` does not |
| Unit | All 14 poses render | Iterate `ALL_POSES` array, verify no crash |
| Unit | SIZE_THRESHOLD boundary | Test md renders PNG, sm renders SVG |
| Integration | next/image optimization | Verify image loads from `/mascot/{pose}.png` |
| E2E | Visual regression | Screenshot comparison at md/lg/xl sizes |

## Migration / Rollout

1. **Phase 1**: Copy 14 PNGs to `public/mascot/`
2. **Phase 2**: Update `mascot-config.ts` (type + threshold)
3. **Phase 3**: Refactor `mascot-damien.tsx` (add `next/image` import, conditional logic)
4. **Phase 4**: Create 2 new SVG fallbacks (`empty-box.tsx`, `buffering.tsx`)
5. **Phase 5**: Delete 12 old SVG files
6. **Phase 6**: Update touchpoints (empty cart → `empty-box`, loading → `buffering`)
7. **Phase 7**: Update tests

Rollback: Revert `mascot-damien.tsx` to SVG-only, restore deleted SVGs from git, remove PNGs.

## Open Questions

- [ ] Should `next/image` use `priority` prop for above-fold mascot instances?
- [ ] PNG compression strategy: pre-compress with `sharp`/`optipng` or rely on Next.js optimization?
- [ ] Should `buffering` pose have CSS animation (pulse) for loading states?
