# Design: Hybrid DataTable Component

## Technical Approach

Single generic `DataTable<T>` component that accepts a column config array and renders as CSS Grid on desktop, card layout on mobile. Each admin page defines its column schema declaratively — the component handles rendering, empty states, and responsive breakpoints. A matching `DataTableSkeleton` replaces 8 hand-rolled loading files.

## Architecture Decisions

### Decision: CSS Grid over `<table>`

**Choice**: CSS Grid with `grid-template-columns` derived from column count.
**Alternatives considered**: HTML `<table>`, Tailwind `grid` without template.
**Rationale**: `<table>` doesn't flex well into card layouts on mobile. CSS Grid gives consistent alignment via template columns and collapses naturally into stacked cards with a single `@media` breakpoint. Follows existing pattern in `loading.tsx` files which already use `grid grid-cols-N`.

### Decision: Declarative column config over render props

**Choice**: `Column<T>[]` array with `type` discriminator for built-in renderers.
**Alternatives considered**: Pure `render` callback per column, slot-based API.
**Rationale**: 80% of columns are text/badge/currency/date — declarative config eliminates per-page boilerplate. `render` override exists for the 20% edge case (e.g., discount validity range). Badge maps are data-driven from config, not inline JSX.

### Decision: Mobile card mapping via column type heuristics

**Choice**: First `fontWeight="bold"` text → title, `badge` → inline, `currency/count` → secondary, `date/monospace` → tertiary, `image` → full-width top.
**Alternatives considered**: Explicit mobile slot per column, separate mobile config.
**Rationale**: Heuristic mapping works for all 8 pages without per-page mobile config. The column `type` field already carries enough signal. `hideOnMobile` handles columns that don't translate to cards (e.g., sort order).

### Decision: Skeleton as config mirror

**Choice**: `DataTableSkeleton` takes `{ columns, rows, hasImage, hasActions }` and renders grid skeleton matching the same template.
**Alternatives considered**: Per-page skeleton components, generic pulse block.
**Rationale**: Config-driven skeleton stays in sync with column count automatically. One component replaces 8 loading files.

## Data Flow

```
Page (server component)
  ├── fetches data
  ├── defines columns[] config
  └── renders <DataTable data={rows} columns={columns} actions={...} />

DataTable<T>
  ├── Desktop: CSS Grid row per item
  │     └── Column renderer per type (text/currency/badge/etc.)
  ├── Mobile: Card per item
  │     └── Heuristic mapping from column config
  └── Actions: renders ActionConfig.type variant
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `components/admin/data-table.tsx` | Create | Core DataTable<T> component |
| `components/admin/data-table-skeleton.tsx` | Create | Configurable skeleton |
| `app/admin/products/page.tsx` | Modify | Replace table markup with DataTable |
| `app/admin/orders/page.tsx` | Modify | Replace table markup with DataTable |
| `app/admin/customers/page.tsx` | Modify | Replace table markup with DataTable |
| `app/admin/categories/page.tsx` | Modify | Replace table markup with DataTable |
| `app/admin/shipping/page.tsx` | Modify | Replace table markup with DataTable |
| `app/admin/discounts/page.tsx` | Modify | Replace table markup with DataTable |
| `app/admin/coupons/page.tsx` | Modify | Replace table markup with DataTable |
| `app/admin/subscriptions/page.tsx` | Modify | Replace tables with two DataTables |
| `app/admin/orders/loading.tsx` | Modify | Fix grid-cols-5 → grid-cols-6 (actions col missing) |
| `app/admin/customers/loading.tsx` | Create | Skeleton with stats + 6-col table |
| `app/admin/categories/loading.tsx` | Create | Skeleton with 6-col table |
| `app/admin/shipping/loading.tsx` | Create | Skeleton with 6-col table |
| `app/admin/discounts/loading.tsx` | Create | Skeleton with 7-col table |
| `app/admin/coupons/loading.tsx` | Create | Skeleton with 8-col table |
| `app/admin/subscriptions/loading.tsx` | Create | Dual skeleton (plans + subscriptions) |

## Interfaces / Contracts

### Column<T>

```tsx
interface Column<T> {
  key: string;
  header: string;
  align?: "left" | "right" | "center";
  type: "text" | "currency" | "badge" | "image" | "date"
      | "monospace" | "count" | "conditional";
  fontWeight?: "normal" | "medium" | "bold";
  badgeMap?: Record<string, { label: string; className: string }>;
  fallback?: string;
  suffix?: string;
  render?: (row: T) => React.ReactNode;
  hideOnMobile?: boolean;
}
```

### ActionConfig<T>

```tsx
interface ActionConfig<T> {
  type: "link" | "icon-buttons" | "text-buttons" | "inline-modal" | "none";
  component?: React.ComponentType<{ row: T; onSuccess?: () => void }>;
  href?: (row: T) => string;
  label?: string;
}
```

### DataTableProps<T>

```tsx
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: ActionConfig<T>;
  header?: { title: string; cta?: React.ReactNode };
  empty?: { title: string; description?: string };
  rowClassName?: (row: T) => string;
  keyExtractor: (row: T) => string;
}
```

### DataTableSkeletonProps

```tsx
interface DataTableSkeletonProps {
  columns: number;
  rows?: number;
  hasImage?: boolean;
  hasActions?: boolean;
}
```

## Per-Page Integration

| Page | Columns | Actions | Special |
|------|---------|---------|---------|
| Products | image, name(bold), category, currency, badge(status) | icon-buttons | `rowClassName` for inactive opacity |
| Orders | monospace(id), text(email), currency, badge(status), date | link → `/admin/orders/{id}` | 6 columns (fix skeleton) |
| Customers | name(bold), email, phone, count(orders), currency(spent) | link → `/admin/customers/{id}` | Stats cards above table |
| Categories | count(sort), name(bold), slug(monospace), count(products), badge(active) | icon-buttons | — |
| Shipping | name(bold), text(desc), currency, count(days), badge(active) | icon-buttons | — |
| Discounts | name(bold), text(type), conditional(value), text(scope), date-range, badge(active) | icon-buttons | Custom `render` for value (percentage vs price) |
| Coupons | monospace(code), name(bold), text(type), conditional(value), count(uses), date-range, badge(active) | icon-buttons | 8 columns — stress test |
| Subscriptions | Plans: name(bold), currency, text(interval), text(features), badge(active) | icon-buttons | Dual table: plans + active subs |
| Subscriptions | Active: text(user), text(plan), badge(status), date-range, date | none | Read-only, no actions column |

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | Column renderer dispatch (type → output) | Render each type with mock data, assert DOM output |
| Unit | Mobile card heuristic mapping | Render at mobile viewport, assert card structure |
| Unit | Empty state rendering | Pass empty `data[]`, assert empty block |
| Integration | Each page renders without error | Import page module, render with mocked DB data |
| E2E | Desktop grid alignment | Visual snapshot at 1024px+ |
| E2E | Mobile card layout | Visual snapshot at 375px |

## Migration / Rollout

No data migration required. Component replacement is page-by-page:
1. Create `data-table.tsx` and `data-table-skeleton.tsx`
2. Replace one page at a time, verify loading + data render
3. Delete old loading files after skeleton is wired
4. Fix orders loading (grid-cols-5 → grid-cols-6) as part of step 2

## Open Questions

- [ ] Should the `conditional` type accept a custom formatter, or is `render` override sufficient for edge cases like discount values?
- [ ] For subscriptions dual-table: should `DataTable` support a `sectionTitle` prop, or keep the `<h2>` outside the component?
