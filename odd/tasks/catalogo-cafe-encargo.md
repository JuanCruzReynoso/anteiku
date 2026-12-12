# catalogo-cafe-encargo

Objective: make the storefront reflect the real catalog — coffee only, sold made-to-order — and hide merchandise until real stock exists.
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
- **S4** — Merchandise is hidden but preserved: the 4 apparel products and the 2 notebooks become `inactive` (not deleted).
- **S5** — The storefront exposes only the Café category; inactive categories must not appear as filters.
- **S6** — Checkout communicates intake, not payment: the customer is told the order was received and that the owner will contact them to coordinate payment and delivery. No "demo"/"payment" wording.
- **S7** — Subscriptions reflect real coffee: three monthly plans, one per presentation, with a 10% subscription discount.
  - "Café 250g" — $21.600/mes
  - "Café 500g" — $32.400/mes
  - "Café 1kg" — $52.200/mes
- **S8** — `db/seed.ts` stays aligned with the real catalog so a fresh environment matches production.
- **S9** — Coffee products let the customer choose a grind by extraction method ("En grano", "Espresso", "Moka / Italiana", "Prensa francesa", "V60 / Chemex", "Aeropress", "Cold brew"), with a short hint explaining which one fits. The choice travels with the cart line and is stored on the order.
- **S10** — Real product photos are the ones from the anteiku-totem project (`bourbon-brasil.jpg`, `italian-blend.jpg`). The previous `cafe-anteiku-*.png` bags were mocks and are removed.

## Tasks

| ID | Spec | Route | Status | Evidence |
|----|------|-------|--------|----------|
| T1 | S4, S5 | inline | done | categories `active=false`, `getAllCategories` filters active, 6 products inactive |
| T2 | S1, S2, S10 | inline | done | Bourbon + Italian Blend, 250/500/1kg @ 24k/36k/58k, real JPGs copied |
| T3 | S3 | inline | done | `products.made_to_order` added, checkout skips stock gate/decrement |
| T4 | S6 | inline | done | checkout + confirmation copy, "Recibido" |
| T5 | S7 | inline | done | 3 plans updated/inserted in DB and seed |
| T6 | S8 | inline | done | `db/seed.ts` rewritten |
| T7 | S9 | inline | done | `features/product/lib/grind.ts`, product page selector, cart line + order notes |

## Verification

- `npx tsc --noEmit` — clean.
- `npx vitest run` — 302/302 passing.
- DB (Supabase `ca-central-1`) read-back: 2 active coffee products, 3 variants each, apparel/notebooks inactive, 1 active category, 3 plans.


## Log

### L1 — User request (verbatim)

me das una mano para cambiar e stock de anteiku para dejar solo lo que realmente tengo? deja las remeras bola os productos fake y carguemos bien e cafe respecto al que si estoy vendiendo, no te conte pero ya vendi dos tandas mas o mentos 5kg de cafe en noviembre y diciembre, tengo las imagenes as use en anteiku totem, un trabajo para programacion 3 en utn, me gustaria ir retomando al web ya que se esta moviendo muy bien por encargo en el form y al web permitiria mejor ux para armar los pedidos, me viene sirviendo poder trabajar junto a gemini la ultima vez prepare el pedido para la proovedora y cheque los pedidos del sheet que genera ell form, ademas como tenemos en el roadmap, probablemente primero me convenga arrancar con levantar el pedido e informar que me comunicare con el cliente en klugar de ir directo a co brarle, al menos hasta que me maneje con stock https://docs.google.com/forms/d/1YhsPkMs6zJGsWSIYzzw42m_xuVshJ0mQ7HGjC7XWR70/edit https://docs.google.com/spreadsheets/d/1lhGSh91jQvb2kUPlwihdUPtyc1KdnBPwsYF7qsHv0ko/edit?resourcekey=&gid=1080010684#gid=1080010684

### L2 — Decisions

- Real catalog = coffee only. 4 apparel items stay as hidden products; 2 notebooks hidden.
- Coffee sold por encargo (made-to-order): stock must not block or decrement.
- Real prices come from the public order form (viewform), not invented.
- Two subscription plans (250g / 500g), 10% discount assumed and pending confirmation.
- Format (grano/molido) deferred to the WhatsApp coordination step for this iteration.
