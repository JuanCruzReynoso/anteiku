# Roadmap de Lanzamiento — Anteiku

> Fuente de verdad de los hitos de alto nivel hacia producción con artículos reales.
> Cada hito se ejecuta como feature ODD propio (specs, tareas y commits en `odd/tasks/<feature>.md` y/o `openspec/changes/`); este documento solo registra el estado y el orden.
>
> **Cómo se actualiza:** al arrancar un hito se marca 🔄 y se linkea su spec; al mergearlo a `master` y deployarlo se marca ✅ con fecha. Revisarlo antes de planificar trabajo nuevo.

**Última actualización:** 2026-07-28

---

## Leyenda de estados

| Icono | Significado |
|-------|-------------|
| ✅ | Mergeado a `master` y verificado en producción |
| 🔄 | En curso (rama / spec activa) |
| ⬜ | Pendiente, sin empezar |
| 🚫 | Bloqueado (indicar por qué) |

---

## H0 — Infraestructura de producción ✅

Completado el 2026-07-21 (ver `HANDOFF-PROD-SETUP.md`).

- Vercel deploy: https://anteiku-store.vercel.app
- Supabase: service role key, bucket `products`, migración `featured`
- Upstash rate limiting, branch protection en `master`, CI + Dependabot

## H1 — Juego 404 + mascot Damien 🔄

Mascot de marca integrado en 17 touchpoints + juego en la página 404.

- **Rama:** `feat/damien-404-game` (21 commits sobre `develop`)
- **Specs:** `openspec/changes/damien-404-game`, `damien-game-extension`, `damien-png-integration`
- **Falta:** commitear trabajo pendiente (sprite-loader, poses nuevas, game-engine), verificar suite verde, PR a `develop`/`master` y merge.

## H2 — Correos transaccionales ⬜

Emails de confirmación de pedido, estado de envío, recuperación de contraseña.

- **Candidato:** Resend (ya identificado como pendiente en `HANDOFF-PROD-SETUP.md`)
- **Nota:** el proyecto usa dominio de documentos en español; mantener consistencia.

## H3 — MercadoPago: pagos y suscripciones ⬜

Checkout con MercadoPago para pagos únicos + suscripciones (ya existe UI de `/subscriptions`).

- Webhooks de pago → actualización de órdenes en Supabase
- Reconciliación de estados de suscripción
- Ambiente sandbox antes de credenciales productivas

## H4 — WhatsApp ⬜

Canal de contacto/notificaciones al cliente.

- Definir alcance: ¿solo botón de contacto, o notificaciones de pedido vía API (Meta Cloud API)?
- Costos y plantillas aprobadas si se usa API oficial

## H5 — Envíos en Argentina ⬜

Logística de despacho y seguimiento para el mercado argentino.

- Evaluar integraciones: Andreani, OCA, Correo Argentino, o agregadores (Enviopack, Shipnow)
- Cálculo de costo en checkout según CP + peso/dimensiones
- Estados de envío visibles en `/account/orders`

## H6 — Salida a producción con artículos reales ⬜

Checklist final antes de abrir la tienda. **Depende de H2–H5.**

- [ ] Catálogo real: fotos, descripciones, precios, stock en Supabase
- [ ] Flujo de compra end-to-end verificado con pago real de prueba
- [ ] Políticas: cambios/devoluciones, privacidad, términos
- [ ] Datos fiscales y configuración impositiva
- [ ] Monitoreo: errores (Sentry u otro) y analytics
- [ ] Los 4 tests fallando preexistentes resueltos (ver `HANDOFF-PROD-SETUP.md`)

---

## Orden sugerido

```
H1 (cerrar lo abierto) → H2 correos → H3 MercadoPago → H5 envíos → H4 WhatsApp → H6 salida
```

H2 antes que H3 porque los correos se reusan en los eventos de pago. H4 es el más independiente y puede adelantarse si es solo botón de contacto.
