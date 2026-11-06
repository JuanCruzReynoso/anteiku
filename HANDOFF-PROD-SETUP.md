# Production Setup Handoff

> Generado el 2026-07-17. Seguí estos pasos antes de deployar a Vercel.

---

## 1. GitHub ✅

### Branch Protection ✅

```
Configurado vía gh CLI el 2026-07-21
```

- [x] Require pull request reviews (1 reviewer)
- [x] Require status checks to pass (`ci`)
- [x] Require branches to be up to date
- [x] Block force pushes
- [x] Block deletions
- [x] Dismiss stale reviews
- [x] Require conversation resolution

### Dependabot ✅

Ya está configurado en `.github/dependabot.yml`. Solo necesitás activar:

```
Settings → Code security → Dependabot alerts → Enable
```

### Verificar Vercel Integration

```
Settings → Git → Confirm Vercel Git Integration está conectado
```

---

## 2. Supabase ✅

### Service Role Key ✅

```
Dashboard → Settings → API → service_role key → Copiar
```

⚠️ Esta key bypasea RLS. Nunca la expongas en client-side.

### Storage Bucket `products` ✅

```
Dashboard → Storage → New bucket
- Name: products
- Public: ✅ (para que las imágenes sean visibles)
- File size limit: 5MB
```

### Migración de `featured` (text → boolean) ✅

```bash
# Opción A: local
npx drizzle-kit generate
npx drizzle-kit push

# Opción B: manual en Supabase SQL Editor
# Copiar contenido de db/migrations/0002_featured_text_to_boolean.sql
```

---

## 3. Upstash (Rate Limiter) ✅

```
1. Crear cuenta: https://upstash.com
2. Create Redis → Serverless → Free tier
3. Copiar REST URL y REST Token
4. Pegar en Vercel (ver paso 4)
```

---

## 4. Vercel ✅

### Variables de Entorno ✅

Settings → Environment Variables → Agregar cada una:

| Variable | Valor | Dónde encontrarla |
|----------|-------|-------------------|
| `NEXT_PUBLIC_APP_URL` | `https://TU-DOMINIO.vercel.app` | Vercel te lo asigna al crear el proyecto |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJ...` | Supabase → Settings → API |
| `UPSTASH_REDIS_REST_URL` | `https://...` | Upstash Dashboard → Redis |
| `UPSTASH_REDIS_REST_TOKEN` | `AY3c...` | Upstash Dashboard → Redis |
| `DATABASE_URL` | `postgresql://...` | Supabase → Settings → Database → URI |
| `AUTH_SECRET` | `...` | Generar: `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` | `...` | Google Cloud Console → Credentials |
| `GOOGLE_CLIENT_SECRET` | `...` | Google Cloud Console → Credentials |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxx.supabase.co` | Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `eyJ...` | Supabase → Settings → API |

### Build Settings (si Vercel no los detecta)

- Framework: Next.js
- Build command: `pnpm build`
- Install command: `pnpm install`
- Node.js version: 20

### Deploy URL ✅

https://anteiku-store.vercel.app

---

## 5. Local (después de reiniciar OpenCode)

```bash
# Instalar coverage provider (puede colgar con pnpm — usar npm si falla)
pnpm add -D @vitest/coverage-v8

# Verificar coverage
pnpm test:coverage

# Verificar build limpio
pnpm build
```

---

## Orden Recomendado

1. **Upstash** (2 min) — crear cuenta, copiar keys
2. **Supabase** (5 min) — service role key, bucket, migración
3. **Vercel** (5 min) — pegar env vars
4. **GitHub** (3 min) — branch protection, verificar integración
5. **Local** (1 min) — instalar coverage-v8, verificar build

---

## Notas

- **MercadoPago** y **Resend** están pendientes como cambios SDD separados
- El build falla si falta `SUPABASE_SERVICE_ROLE_KEY` (comportamiento intencional)
- Hay 4 tests fallando preexistentes (no introducidos por estos cambios)
- `proxy.ts` tiene 2 `as any` preexistentes (fuera de alcance)

---

## Commits Recientes

```
358c914 feat: production hardening + CI/CD setup  ← ESTE
```

77 archivos, +3951 / -516 líneas.
