# Darkstore Dispatch

A nearest-first order allocation engine for a network of dark stores, with concurrency-safe
inventory reservation — built as a single Next.js full-stack app.

Click a delivery point on the map, build a cart, and dispatch. The engine sweeps outward from
that point, walks every store whose catchment covers it in ascending distance order, and commits
the order to the first one that can cover the **entire cart in a single atomic write**. Every
store it considered, and why each one passed or failed, is shown back to you.

```
ALLOCATION TRACE                            15 km sweep · 9 candidates
COMMITTED → Sawaynborough Dark Store 4

 1  North Francis Dark Store 6      2.16 km   Skipped    Toned Milk 500ml 3/20
 2  D'Amoretown Dark Store 1        2.83 km   Skipped    Toned Milk 500ml 13/20
                                                         Butter 100g 13/20
 3  Tammystead Dark Store 3         3.02 km   Skipped    Paneer 200g 2/20
 …
 7  Stoltenbergfort Dark Store 17   6.24 km   Skipped    Full Cream Milk 1L 18/20
 8  Fort Joannafort Dark Store 12   6.39 km   Skipped    Full Cream Milk 1L 10/20
 9  Sawaynborough Dark Store 4      6.71 km   Committed
```

> Store 7 missed by two units of milk. That's the kind of thing this app exists to make visible.

---

## Why it's interesting

Most "find the nearest store" demos stop at a distance sort. Two things make this one harder,
and both are the point of the project:

**1. Nearest isn't enough — the store has to actually have everything.**
A cart is all-or-nothing. Splitting one order across two stores means two riders, so the engine
has to find a *single* store that covers every line. That turns a sort into a walk: check, skip,
check, skip, commit.

**2. Under concurrency, "check then take" is a lie.**
Between reading stock and decrementing it, another order can take the last unit. The engine never
trusts a read — it reserves with a conditional write that only succeeds if the stock is *still*
there, and rolls back cleanly if any line in the cart fails. Stock reaches zero and stops. It
never goes negative.

There's a built-in **Contention** mode that proves point 2 on demand: fire N simultaneous orders
at the same product and watch the arithmetic.

```
NO OVERSELL          3 → 0  ·  8 of 8 committed
Stock measured at North Francis Dark Store 6
5 orders spilled over to 1 farther store once the nearest ran dry.
```

Eight concurrent orders against three units of stock: three committed at the nearest store,
five spilled to the next one, and stock landed on exactly zero.

---

## Quickstart

**Prerequisites** — Node.js 20+ (developed on 24) and a MongoDB instance. MongoDB Atlas free tier
works; a local `mongod` works too, but it must be a **replica set** if you want `$geoNear` on a
sharded setup (standalone is fine for local dev).

```bash
git clone <your-repo-url>
cd darkstore/darkstore-next
npm install
```

Create `darkstore-next/.env` (copy `.env.example`):

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority
```

Then:

```bash
npm run dev
```

Open <http://localhost:3000> and click **Reseed network** in the top-right. That builds the
`2dsphere` index and populates 18 stores, 40 products, and 720 stock rows around Bengaluru.

> **Nothing works until you seed.** A fresh database has no stores, so every order returns
> `NO_STORES_IN_RADIUS`.

### Using it

1. **Click the map** to set a drop point.
2. **Build a cart** in the Dispatch tab — steppers, live line prices, running total.
3. **Dispatch order.** The trace below the map shows the full candidate walk.
4. Switch to **Contention** to fire concurrent orders at one product and watch the guard hold.

---

## How it decides

```mermaid
flowchart TD
    A[POST /api/orders] --> B[Validate with Zod]
    B --> C[Create order · status PLACED]
    C --> D["GeoService: $geoNear within 15 km<br/>AND within each store's own serviceRadiusKm<br/>sorted by ascending distance"]
    D -->|no candidates| E[markFailed NO_STORES_IN_RADIUS] --> F[422]
    D -->|candidates| G{Next candidate}
    G -->|none left| H[markFailed NOT_FULFILLABLE] --> F
    G --> I[checkFullCartAvailability<br/>single bulk read]
    I -->|short| J[record SKIPPED + shortfall] --> G
    I -->|covered| K["atomicDecrementCart<br/>conditional write per line"]
    K -->|lost the race| L[roll back · record RACE_LOST] --> G
    K -->|reserved| M[markAllocated · record COMMITTED] --> N[201]
```

Two guards matter here:

- **`serviceRadiusKm` is enforced per store**, not just the global sweep radius. A store with a
  3 km catchment is never assigned a drop point 7 km away, even if it's the closest one.
- **The availability read is advisory only.** It exists to skip hopeless stores cheaply. The
  actual safety comes from the conditional write in `atomicDecrementCart`.

Full detail — including the rollback semantics and the exact Mongo queries — is in
**[ARCHITECTURE.md](ARCHITECTURE.md)**.

---

## API

| Method | Route | Purpose |
| ------ | ----- | ------- |
| `GET`  | `/api/stores?limit=` | All stores (capped at 100) |
| `GET`  | `/api/products?limit=` | Catalogue (capped at 100) |
| `GET`  | `/api/inventory/:storeId` | Stock for one store, with product names |
| `GET`  | `/api/orders?limit=` | Recent orders, newest first, store names populated |
| `POST` | `/api/orders` | Place an order and run allocation |
| `POST` | `/api/admin/seed` | **Destructive.** Wipe and rebuild all collections |

### `POST /api/orders`

```jsonc
// Request
{
  "userLocation": { "type": "Point", "coordinates": [77.5946, 12.9716] }, // [lng, lat]
  "items": [{ "productId": "6a49bc1f51a1d488235c82d6", "quantity": 2 }]
}
```

```jsonc
// 201 — allocated
{
  "orderId": "6a65b1f1d49371f2f75b8c71",
  "status": "ALLOCATED",
  "assignedStore": { "_id": "…", "name": "Sawaynborough Dark Store 4", "distanceKm": 6.71 },
  "items": [ … ],
  "radiusKm": 15,
  "trace": [ { "rank": 1, "storeName": "…", "distanceKm": 2.16,
               "outcome": "SKIPPED",
               "shortfall": [{ "productId": "…", "requested": 20, "available": 3 }] } ]
}
```

| Status | Meaning |
| ------ | ------- |
| `201` | Allocated. Stock reserved. |
| `422` | Order was created but nothing could fill it — `NOT_FULFILLABLE` or `NO_STORES_IN_RADIUS`. The order row persists with status `FAILED`. |
| `400` | Validation failed. Response carries `errors: [{ field, message }]`. |
| `500` | Unexpected failure. The order is best-effort marked `FAILED` rather than left stranded in `PLACED`. |

A `422` is a **normal business outcome**, not an error — the client renders it as a full trace
explaining what went wrong.

---

## Project layout

```
darkstore-next/
├─ src/app/
│  ├─ page.tsx                    Console layout: map + trace | cart/contention
│  ├─ layout.tsx                  Fonts, metadata
│  ├─ globals.css                 Design tokens, map + marker styling
│  └─ api/                        Route handlers (stores, products, inventory, orders, seed)
├─ src/components/
│  ├─ MapView.tsx                 Leaflet scope; markers colour-coded by allocation role
│  ├─ CartBuilder.tsx             Catalogue, steppers, prices, total
│  ├─ AllocationTrace.tsx         The candidate walk
│  ├─ ConcurrencyStressTest.tsx   Contention harness
│  ├─ OrderHistoryTable.tsx       Recent orders
│  ├─ Header.tsx                  Network readout + armed reseed
│  └─ ErrorToast.tsx
└─ src/lib/
   ├─ services/                   ← all business logic lives here
   │  ├─ allocationEngine.ts      Orchestrates the walk, builds the trace
   │  ├─ geoService.ts            $geoNear + catchment filter
   │  ├─ inventoryService.ts      Atomic reserve + rollback
   │  └─ orderService.ts          Lifecycle: PLACED → ALLOCATED | FAILED
   ├─ models/                     Mongoose schemas + indexes
   ├─ schemas/                    Zod request validation
   ├─ config/db.ts                Cached connection (survives hot reload)
   ├─ apiHandler.ts               Connect + error-to-HTTP mapping
   ├─ api.ts, hooks.ts, types.ts  Client data layer
```

**Route handlers stay thin.** They validate, delegate to a service, and shape a response.
Anything that makes a decision lives in `src/lib/services/`.

---

## Tech stack

| Layer | Choice |
| ----- | ------ |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS v4, Leaflet + React-Leaflet |
| Type face | IBM Plex Sans / Condensed / Mono |
| Backend | Next.js Route Handlers |
| Database | MongoDB with `2dsphere` geospatial indexing |
| ODM | Mongoose 9 |
| Validation | Zod 4 |
| Seed data | Faker |

---

## Scripts

```bash
npm run dev     # dev server on :3000
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint
```

Type-check with `npx tsc --noEmit`. All three of build, lint, and type-check are clean.

---

## Design notes

The interface is a dispatch console, not a storefront, so **colour encodes state rather than
decorating**. Three signals, one meaning each, used identically on the map and in the trace:

| Token | Colour | Meaning |
| ----- | ------ | ------- |
| `probe` | `#3FA7D6` | Candidate the engine considered |
| `signal` | `#FFB000` | Store that committed the order |
| `halt` | `#FF5C4D` | Rejected, offline, or lost the write |

Everything else is neutral ink so those three register at a glance. All text meets WCAG AA
contrast, focus is visible on every control, and `prefers-reduced-motion` is respected.

---

## Known limitations

This is a demonstration of an allocation strategy, not a production ordering system.

- **`/api/admin/seed` is unauthenticated** and destroys all data. Guard or remove it before
  exposing this anywhere.
- **No authentication anywhere.** There is no user model; orders aren't owned by anyone.
- **Reservation is not a saga.** If the process dies between reserving stock and marking the
  order allocated, stock stays reserved against an order stuck in `PLACED`. A production system
  needs a reconciliation job or a transactional outbox.
- **No payment, fulfilment, or cancellation** — stock is decremented and never returned.
- **Search radius is a fixed 15 km** and isn't configurable from the UI.
- **Distance is great-circle**, not road distance or drive time.

See [ARCHITECTURE.md](ARCHITECTURE.md#production-gaps) for what closing each of these would take.
