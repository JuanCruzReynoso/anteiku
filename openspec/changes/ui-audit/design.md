# Design: UI Audit — Mobile & Navigation Fixes

## Technical Approach

Fix 6 critical UI gaps across the admin panel, account section, and customer-facing routes. The approach is surgical: wrap tables in overflow containers, extract an existing breadcrumb into a shared component, add a back button primitive, replace a raw button with the design system Button, and verify/fix the admin hamburger Sheet that already exists but may have z-index or visibility issues.

## Architecture Decisions

### Decision: Extract Breadcrumb from product detail → shared component

**Choice**: Create `components/ui/breadcrumb.tsx` using a simple `<ol>` with `aria-current` and structured data props.
**Alternatives considered**: Keep inline per-page (current), use a React Context provider for dynamic breadcrumbs.
**Rationale**: The product detail page already has a working breadcrumb (lines 100-108). Extracting it avoids duplication across shop, checkout, and future pages. A simple prop-based component matches the project's flat component pattern (no context overhead).

### Decision: Account sidebar → client component with Sheet (matching admin pattern)

**Choice**: Convert `app/account/layout.tsx` from server component to client component, add a Sheet trigger below `lg` mirroring the admin pattern.
**Alternatives considered**: Keep server layout and add a separate client wrapper component, use CSS-only show/hide.
**Rationale**: The admin nav already proves this pattern works. The account layout needs `usePathname()` for active state highlighting, which requires client component. Converting the layout is the cleanest path — the auth check can stay async via a wrapper.

### Decision: Table overflow — wrapper div, not per-table styling

**Choice**: Add `<div className="overflow-x-auto">` wrapping each `<table>` in admin pages.
**Alternatives considered**: Add `min-w-[600px]` to tables, use CSS `display: block; overflow-x: auto` on tables.
**Rationale**: `overflow-x-auto` on a wrapper is the standard pattern and already used in shadcn data tables. Keeps table styling unchanged. The `min-w-[600px]` can be added per-table if needed but isn't required for basic scroll.

### Decision: Checkout button — direct replacement, not new variant

**Choice**: Replace `<button>` with `<Button variant="default">` (or `accent` to match the visual weight).
**Alternatives considered**: Create a new button variant, keep raw button with matching styles.
**Rationale**: The Button component already has all needed variants. The raw button at line 195-203 uses inline classes that map to `variant="default"` or `variant="accent"`.

## Data Flow

```
┌─────────────────────────────────────────────────┐
│  Admin Layout (server)                          │
│  └── AdminNav (client)                          │
│      ├── Desktop: <aside hidden lg:flex>        │
│      └── Mobile:  <Sheet trigger lg:hidden>     │
│          └── SidebarContent (shared)             │
├─────────────────────────────────────────────────┤
│  Account Layout (server → client)               │
│  └── Mobile hamburger Sheet (new)               │
│      └── SidebarContent (reused from admin)     │
├─────────────────────────────────────────────────┤
│  Shop / Product / Checkout pages                │
│  └── <Breadcrumb items={[...]} />  (new)        │
│  └── <BackButton href="..." />     (new)        │
├─────────────────────────────────────────────────┤
│  Admin table pages (7 pages)                    │
│  └── <div overflow-x-auto>                     │
│      └── <table> (unchanged)                    │
└─────────────────────────────────────────────────┘
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `components/ui/breadcrumb.tsx` | **Create** | Shared Breadcrumb with `items` prop, `aria-current="page"`, structured data |
| `components/ui/back-button.tsx` | **Create** | Shared BackButton wrapping `<Link>` with ArrowLeft icon |
| `features/admin/ui/admin-nav.tsx` | **Modify** | Verify hamburger visibility; add `z-50` if needed to match Sheet z-index |
| `app/account/layout.tsx` | **Modify** | Convert to client component; add Sheet hamburger trigger below `lg`; active state highlighting |
| `app/admin/products/page.tsx` | **Modify** | Wrap `<table>` in `<div className="overflow-x-auto">` |
| `app/admin/orders/page.tsx` | **Modify** | Wrap `<table>` in `<div className="overflow-x-auto">` |
| `app/admin/customers/page.tsx` | **Modify** | Wrap `<table>` in `<div className="overflow-x-auto">` |
| `app/admin/categories/page.tsx` | **Modify** | Wrap `<table>` in `<div className="overflow-x-auto">` |
| `app/admin/discounts/page.tsx` | **Modify** | Wrap `<table>` in `<div className="overflow-x-auto">` |
| `app/admin/coupons/page.tsx` | **Modify** | Wrap `<table>` in `<div className="overflow-x-auto">` |
| `app/admin/subscriptions/page.tsx` | **Modify** | Wrap both `<table>` elements in `<div className="overflow-x-auto">` |
| `app/admin/shipping/page.tsx` | **Modify** | Wrap `<table>` in `<div className="overflow-x-auto">` |
| `app/product/[slug]/page.tsx` | **Modify** | Replace inline breadcrumb with `<Breadcrumb>` component; add `<BackButton>` |
| `app/checkout/page.tsx` | **Modify** | Add `<BackButton href="/shop">` before checkout heading |
| `features/checkout/ui/checkout-form.tsx` | **Modify** | Replace raw `<button>` (line 153-159 "Editar envío") and `<button>` (line 195-203 "Completar pedido") with `<Button>` |

## Interfaces / Contracts

```tsx
// Breadcrumb
interface BreadcrumbItem {
  label: string;
  href?: string; // absence = current page
}

function Breadcrumb({ items }: { items: BreadcrumbItem[] }): JSX.Element;
// Renders <nav aria-label="Breadcrumb"><ol> with <li> per item
// Last item without href gets aria-current="page"

// BackButton
function BackButton({ href, label }: { href: string; label?: string }): JSX.Element;
// Default label: "Volver"
// Renders <Link> with ArrowLeft icon + text
```

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | Breadcrumb renders items, last item gets `aria-current` | Render with 3 items, assert last `<li>` has `aria-current="page"` |
| Unit | BackButton renders link with correct href | Render, assert `<a>` href matches |
| Integration | Admin tables scroll on mobile viewport | Playwright: set viewport 375px, assert table container has horizontal scroll |
| Integration | Account hamburger Sheet opens/closes | Playwright: click trigger, assert Sheet visible; click link, assert Sheet closes |
| E2E | Full admin navigation on mobile | Playwright: navigate all admin routes at 375px, verify no overflow or traps |

## Migration / Rollout

No data migration required. All changes are UI-only. Each fix is independent — revert per-component if needed.

## Open Questions

- [ ] Should the Breadcrumb include structured data (JSON-LD) or just visual rendering? The product page already has JSON-LD breadcrumb — decide if the shared component should generate it or if pages keep their own.
- [ ] Account layout conversion to client component: should the auth check move to a wrapper or stay as-is (it currently uses `await auth()` which requires server component)? Need to verify if `next-auth` session can be fetched client-side via `useSession()`.
