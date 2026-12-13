# catalogo-cafe-encargo

Objective: make the storefront reflect the real catalog — coffee sold made-to-order — with merchandise visible but sold out until real stock exists.
Branch: `feat/catalogo-cafe-encargo`
Delivery: single PR (small, pre-launch)
Test runner: `pnpm test` (vitest)

## Specs

- **S1** — The catalog shows two real coffee varieties, both visible and featured:
  - "Bourbon (Brasil)" — tueste medio: cacao, cáscara de nuez y fruta madura.
  - "Italian Blend (Brasil - Colombia)" — tueste alto: fruta madura, cacao amargo, piel de naranja y avellana.
- **S2** — Each variety offers three presentations with the exact prices from the user's order form:
  - "1/4 kg (250g)" — $24.000
  - "1/2 kg (500g)" — $36.000
  - "1 kg" — $58.000
- **S3** — Coffee is sold made-to-order: placing an order must never be blocked or capped by stock, and must not decrement stock.
- **S4** — Merchandise is a teaser, not the catalog: only the designs already shown on Instagram stay visible — "Mr. Popo Igor Remera" and "Hisoka Almendra Remera" — marked "Próximamente". "Gashbell Perversito Remera" and "White Pony Chomba" are `inactive`. The 2 notebooks stay `inactive` (preserved, not deleted).
- **S5** — The storefront exposes the Café and Apparel categories; inactive categories must not appear as filters.
- **S6** — Checkout communicates intake, not payment: the customer is told the order was received and that the owner will contact them to coordinate payment and delivery. No "demo"/"payment" wording.
- **S7** — Subscriptions reflect real coffee: three monthly plans, one per presentation, with a 10% subscription discount.
  - "Café 250g" — $21.600/mes
  - "Café 500g" — $32.400/mes
  - "Café 1kg" — $52.200/mes
- **S8** — `db/seed.ts` stays aligned with the real catalog so a fresh environment matches production.
- **S9** — Coffee products let the customer choose a grind by extraction method ("En grano", "Espresso", "Moka / Italiana", "Prensa francesa", "V60 / Chemex", "Aeropress", "Cold brew"), with a short hint explaining which one fits. The choice travels with the cart line and is stored on the order.
- **S10** — Real product photos are the ones from the anteiku-totem project (`bourbon-brasil.jpg`, `italian-blend.jpg`), hosted in the public `products` bucket in Supabase Storage so they can be replaced from `/admin` without a deploy. The previous `cafe-anteiku-*.png` bags were mocks and are removed.
- **S11** — Subscription plans are read at request time, so a plan renamed or repriced in the database shows up without redeploying.
- **S12** — Coffee is the protagonist of the shop: the grid opens with coffee regardless of which product row is newer. Order is category order, then featured, then newest.
- **S13** — Out-of-stock merchandise is shown with a subtle shade and a quiet "Sin stock" label that follows the existing card style, and the price stays visible but muted.
- **S14** — The shop filter never offers a category with no products on sale.
- **S15** — The shop opens on the category configured first (coffee), not on a mixed grid of everything. There is no "Todos" tab. A search without an explicit category covers every category, so a query is never silently scoped to the tab the visitor landed on.
- **S16** — "Próximamente" is product intent, not a stock proxy: a `coming_soon` flag marks a design as unreleased. It wins over every other state, so an unreleased item is never labelled "Sin stock", and its purchase action is disabled on the product page.
- **S17** — Site copy leads with coffee: home hero, featured heading, brand statement, footer, page metadata, Open Graph and the order email describe a made-to-order coffee business, not a geek merchandise store.
- **S18** — The only delivery methods offered are pickup ("Retiro") and a private delivery ("Envío particular") limited to CABA and Zona Sur. Andreani and nationwide shipping are not offered.
- **S19** — Checkout never charges shipping: there is no online payment, the private delivery has no fixed price, so the stored order total equals the subtotal after discounts and the summary line reads "Envío — A coordinar".
- **S20** — The terms of service describe the real delivery options (pickup + private CABA/Zona Sur, cost agreed per address, no nationwide shipping), not "envíos a todo el país" with a computed cost.
- **S21** — After placing an order, the checkout note and the confirmation page say the follow-up contact is to agree on the shipping, the date the batch is sent, and the payment — not to "coordinate everything".

## Tasks

| ID | Spec | Route | Status | Evidence |
|----|------|-------|--------|----------|
| T1 | S5 | inline | done | categories filtered by `active`, `getAllCategories` filters active |
| T2 | S1, S2, S10 | inline | done | Bourbon + Italian Blend, 250/500/1kg @ 24k/36k/58k, real JPGs copied |
| T3 | S3 | inline | done | `products.made_to_order` added, checkout skips stock gate/decrement |
| T4 | S6 | inline | done | checkout + confirmation copy, "Recibido" |
| T5 | S7 | inline | done | 3 plans updated/inserted in DB and seed |
| T6 | S8 | inline | done | `db/seed.ts` rewritten |
| T7 | S9 | inline | done | `features/product/lib/grind.ts`, product page selector, cart line + order notes |
| T8 | S4, S5 | inline | done | apparel `active` with stock 0, `isSoldOut` badge in `product-card.tsx`, seed aligned (commit pending) |
| T9 | S11 | inline | done | `export const dynamic = "force-dynamic"` on `app/subscriptions/page.tsx` (a410a7c) |
| T10 | S12, S13, S14 | inline | done | `features/product/lib/storefront-order.ts` + 5 tests, `product-card.tsx` shade/label, shop tabs filtered by available products |
| T11 | S15 | inline | done | `features/shop/lib/shop-view.ts` + 7 tests; `/shop` opens on coffee, no "Todos" tab, search stays global |
| T12 | S16, S4 | inline | done | `products.coming_soon`, `features/product/lib/availability.ts` + 8 tests, card/product-page/admin flag, prod DB updated |
| T13 | S17 | inline | done | hero, featured, lookbook, brand statement, footer, metadata, OG and order email rewritten; removed leftover `限量` |

## Verification

- `npx tsc --noEmit` — clean.
- `npx vitest run` — 149/149 passing (15 files).
- DB (Supabase `ca-central-1`) read-back: 2 active made-to-order coffee products, 4 active apparel products with 0 stocked variants, 2 inactive notebooks, categories `cafe(on)` and `apparel(on)`, 3 plans.
- Production incident: the deploy was serving `/products/bourbon-brasil.jpg` 404s and stale plans because the assets/code were never deployed and `app/subscriptions` was prerendered at build. Both addressed here.


## Log

### L1 — User request (verbatim)

me das una mano para cambiar e stock de anteiku para dejar solo lo que realmente tengo? deja las remeras bola os productos fake y carguemos bien e cafe respecto al que si estoy vendiendo, no te conte pero ya vendi dos tandas mas o mentos 5kg de cafe en noviembre y diciembre, tengo las imagenes as use en anteiku totem, un trabajo para programacion 3 en utn, me gustaria ir retomando al web ya que se esta moviendo muy bien por encargo en el form y al web permitiria mejor ux para armar los pedidos, me viene sirviendo poder trabajar junto a gemini la ultima vez prepare el pedido para la proovedora y cheque los pedidos del sheet que genera ell form, ademas como tenemos en el roadmap, probablemente primero me convenga arrancar con levantar el pedido e informar que me comunicare con el cliente en klugar de ir directo a co brarle, al menos hasta que me maneje con stock https://docs.google.com/forms/d/1YhsPkMs6zJGsWSIYzzw42m_xuVshJ0mQ7HGjC7XWR70/edit https://docs.google.com/spreadsheets/d/1lhGSh91jQvb2kUPlwihdUPtyc1KdnBPwsYF7qsHv0ko/edit?resourcekey=&gid=1080010684#gid=1080010684

### L2 — Decisions

- Real catalog = coffee only. 4 apparel items stay as hidden products; 2 notebooks hidden.
- Coffee sold por encargo (made-to-order): stock must not block or decrement.
- Real prices come from the public order form (viewform), not invented.
- Two subscription plans (250g / 500g), 10% discount assumed and pending confirmation.
- Format (grano/molido) deferred to the WhatsApp coordination step for this iteration.

### L3 — User correction (verbatim)

para que no quede trunco, las remeras en lugar de inactive podrian figurar sin stock

### L4 — Requirement change applied

S4 and S5 rewritten: apparel becomes visible and sold out (`active`, stock 0) instead of hidden; notebooks stay `inactive`. Production DB updated in a transaction (guarded on `orders = 0`), `db/seed.ts` aligned, and `product-card.tsx` gained a sold-out state so the grid says "Sin stock" before the customer opens the product.

### L5 — Production incident found and fixed

Two symptoms reported in production: coffee images 404 and subscriptions still showing the old plans.

- Images: the database pointed at `/products/bourbon-brasil.jpg` and `/products/italian-blend.jpg`, which only exist on the feature branch. `master` still shipped the mock PNGs. Cause: the data migration was applied before the code was deployed.
- Plans: `app/subscriptions/page.tsx` reads the database without `auth()`, `cookies()` or `searchParams`, so Next prerendered it at build time and kept serving the plans that existed during that build. The product page was already `force-dynamic`, which is why the catalog updated but the plans did not.

Also re-based this work onto `master` (it was stacked on unmerged `feat/damien-404-game`), which dropped the dependency on `components/mascot/__tests__/touchpoint-integration.test.tsx` — that test only exists on the mascot branch.

### L6 — User correction (verbatim)

no funcionan en prod aun als imagenes del cafe, ademas los productos sin stock podfrian notartsdevisualmente con un sombreado sutil yu un texto que acompañe naturañllamente la ui de la web deberia figuar el cafe como protagonista no puede empezaR CON LAS REMERAS  arriba

tambien se ve lla categoria notebooks por mas que no hay quitemosla

### L7 — Why production was still broken

`gh pr view 20` showed the pull request still `OPEN` with `mergeStateStatus: BLOCKED`; nothing had been deployed, so the 404s and the visible "Notebooks" tab were still `master` behaviour, not the branch.

The block itself is a dead CI gate: `master` requires the `ci` status check, but `.github/workflows/ci.yml` triggers on `branches: [main]` while the default branch is `master`, so that check can never report. `enforce_admins: false` means an owner can still bypass it, but the required check stays dead until the workflow targets `master`. Not changed here to keep this PR focused.

Ordering was a real defect: `getAllProducts` ordered by `createdAt desc`, and the merchandise rows are newer than the coffee rows, so the shop opened with apparel. Fixed with `sortForStorefront`, pinned by tests.

### L8 — User decision (verbatim)

los de repo eran para mocks, ya no van mas

### L9 — Images consolidated in Storage

Both coffee photos were uploaded to the public `products` bucket at `images/<file>` (the same shape the admin upload uses), the public URLs were verified with a real GET before use, and `products.images` was repointed transactionally. The bundled copies were deleted and `db/seed.ts` now composes the Storage URL from `NEXT_PUBLIC_SUPABASE_URL`, failing loudly if it is missing. Verified in production: the product page references the Storage URL and the Next image optimizer returns 200.

### L10 — User request (verbatim)

pensaba que estaria mejor que hoy a tienda inicie en la seccion de cafe en lugar de mostrar todos en el mismo lugar, y que aparell tenga una marca como coming soon proximamente o algo asi

ocultaria el diseño de gashbell y deftones, dejando solo igor y hisoka que son diseños ya mostrados en ig

tambien chequea los textos de la pagina principal, deberiamos cambiarlos probablwemente para que matchee

### L11 — Coffee-first shop, coming soon, copy pass

`/shop` opened on a "Todos" tab, so the first thing a visitor saw was the whole mixed grid. Replaced the tab logic with `resolveShopView`: tabs come from the catalog (never from a query), the shop opens on the category configured first — coffee — and a search without an explicit category stays global instead of inheriting the landing tab. Pinned with 7 tests.

"Próximamente" is modelled as `products.coming_soon`, not as "stock is zero". Sold out means "we had it and ran out"; coming soon means "it exists, you cannot buy it yet". Overloading stock would label a future drop as sold out and would flip the wrong way the day real stock arrives. `getProductAvailability` resolves the state once for the card, the product page and its disabled action, and the JSON-LD `availability` now matches reality (`PreOrder` / `OutOfStock` / `InStock`).

Gashbell Perversito and White Pony Chomba were set to `inactive`; Mr. Popo Igor and Hisoka Almendra stay visible and flagged as coming soon. Production DB updated in a transaction that asserts the exact number of affected rows.

Copy pass: the site still introduced itself as "Merchandise Geek & Café de Especialidad" in the layout metadata, OG images, footer, hero, brand statement and the order email. All of it now leads with the coffee business. Two real defects surfaced while doing it: the hero CTA pointed at `/shop?category=coffee` (the slug is `cafe`, so it silently fell back to the default), and the lookbook subtitle contained a leftover Chinese word (`Crossover限量`). Both fixed.

Known gap left out of scope: `features/checkout/lib/actions.ts` has no explicit `coming_soon` guard. It is currently safe because those products have stock 0 and `made_to_order = false`, so the stock gate rejects them server-side, but that safety is incidental. A dedicated guard is the honest fix when apparel goes live.

### L12 — User request (verbatim)

por ahora el unico metodo de envio posible es retiro o envio particular caba / zona sur, andreani en un futuro aun no me di de alta

ademas es posible hacer un cotizador de distancia? vengo cotizand basado en un aproximado calculando con didi moto envios, lo hace mi cuñado el envio, suelo confirmar el precio cuando ya hable con el cliente por wpp, ademas en el mensaje de nos comunicaremos al finalizar el pedido decis que es para acordar todo, y en realidad es para acordar envio fecha en la que se lo mando cuando llegue la tanda, y pago

### L13 — Real shipping, no shipping charge, corrected follow-up copy

The DB still promised "Envío estándar — Envío a todo el país por Andreani" ($2.500) and "Envío express — 24-48hs" ($5.000), with free shipping over $50.000. None of that was real. The shipment methods are now "Retiro" (cost 0, no delivery time) and "Envío particular (CABA y Zona Sur)" (cost 0, 3 days), applied to production in a transaction that asserts the row counts and refuses if any order references them.

Since there is no online payment and the private delivery has no fixed price, checkout no longer adds shipping to the total: the stored total equals the subtotal after discounts, and the summary shows "Envío — A coordinar". `shippingCostState` decides the label — a real cost shows the price, a zero-cost pickup shows "Gratis", a zero-cost delivery with days shows "A coordinar" — pinned with 3 tests. The now-dead `FREE_SHIPPING_THRESHOLD` / `DEFAULT_SHIPPING_COST` constants and the shipping-cost math in `actions.ts` were removed.

The follow-up copy said "coordinar el pago, la molienda y la entrega o retiro" / "acordar todo". The real conversation is about shipping, the date the batch is sent (when it is ready), and payment. Checkout note, confirmation page and the terms §5 were rewritten to say exactly that.

Distance quoting is possible but deliberately postponed: it needs geocoding, a distance matrix and a DiDi Moto rate that is not fixed, and the price is still confirmed by WhatsApp — so it would replace a 30-second manual quote with infrastructure that still ends in the same WhatsApp message.

### L14 — User feedback (verbatim)

las frases que elegiste son malisimas son litetral el criterio que te di no unas frasesd que sumen al feed de la landing

saca la frase de la ropa, el resto esta ok

en el selector de molienda podriamos poner ilustraciones svg simples en linea blanca de cada metodo?

### L15 — Home copy, direction A, grind line-art

The first copy pass was product copy, not landing copy: it listed specs ("tostado en lotes, molido para tu método") instead of giving a reason to stay. Replaced with direction A, built on the real differentiator — no stock, roasted per order. Hero: "El café se tuesta cuando lo pedís. / Lotes chicos. Molienda a tu medida. Sin stock de relleno." Brand statement heading: "No hay stock. Hay pedidos." followed by the process-in-actitud paragraph; the clothing sentence was removed on request.

Grind selector no longer a pill row: it is a card grid with one line-art SVG diagram per method (grano, espresso, moka, prensa francesa, V60, aeropress, cold brew) in `features/product/ui/grind-icon.tsx`, stroke-only on a 48x48 grid, using `currentColor` so the selected card reads white-on-dark.
