import { describe, it, expect, vi, beforeEach } from "vitest";
import { PgDialect } from "drizzle-orm/pg-core";

// ─── Mocks ──────────────────────────────────────────────

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

vi.mock("@/db", () => ({
  db: {
    transaction: vi.fn(),
  },
}));

vi.mock("@/lib/email", () => ({
  sendOrderConfirmation: vi.fn().mockResolvedValue(undefined),
}));

// Import after mocks are set up
import { createOrder } from "./actions";
import { normalizeCouponCode } from "./schema";
import { auth } from "@/auth";
import { db } from "@/db";
import { sendOrderConfirmation } from "@/lib/email";

// ─── Helpers ────────────────────────────────────────────

const VALID_INPUT = {
  items: [{ variantId: "550e8400-e29b-41d4-a716-446655440001", quantity: 2 }],
  shippingAddress: {
    email: "test@example.com",
    name: "Juan Pérez",
    line1: "Av. Corrientes 1234",
    city: "Buenos Aires",
    state: "CABA",
    postalCode: "1043",
    country: "AR",
    phone: "+5491123456789",
  },
  email: "test@example.com",
  shippingMethodId: "550e8400-e29b-41d4-a716-446655440099",
};

function mockAuth(user: { id: string } | null) {
  vi.mocked(auth).mockResolvedValue(user ? { user } as any : null);
}

function mockDbTransactionSuccess(orderId = "order-123") {
  const lockedResult = [
    {
      id: "550e8400-e29b-41d4-a716-446655440001",
      stock: 10,
      price: 1500,
      product_name: "Test Product",
      category_id: null,
      product_id: "prod-1",
    },
  ];

  const shippingMethodResult = [
    {
      id: "550e8400-e29b-41d4-a716-446655440099",
      name: "Envío estándar",
      cost: 2500,
    },
  ];

  // thenableWithLimit: works both as `await where(...)` (returns discounts array)
  // and as `where(...).limit(1)` (returns shipping method)
  function thenableWithLimit(discountsArray: any[], limitResult: any) {
    const result = {
      then: (resolve: any, reject: any) =>
        Promise.resolve(discountsArray).then(resolve, reject),
      limit: vi.fn().mockResolvedValue(limitResult),
      [Symbol.toStringTag]: "Promise",
    };
    return result;
  }

  const mockTx = {
    execute: vi.fn().mockResolvedValue(lockedResult),
    select: vi.fn().mockReturnValue({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue(
          thenableWithLimit([], shippingMethodResult)
        ),
      }),
    }),
    insert: vi.fn().mockReturnValue({
      values: vi.fn().mockReturnValue({
        returning: vi.fn().mockResolvedValue([{ id: orderId }]),
      }),
    }),
    update: vi.fn().mockReturnValue({
      set: vi.fn().mockReturnValue({
        where: vi.fn().mockResolvedValue(undefined),
      }),
    }),
  };

  vi.mocked(db.transaction).mockImplementation(async (cb: any) => {
    return cb(mockTx);
  });

  return { mockTx, lockedResult };
}

function mockDbTransactionInsufficientStock() {
  const lockedResult = [
    {
      id: "550e8400-e29b-41d4-a716-446655440001",
      stock: 2, // insufficient for qty 5
      price: 1500,
      product_name: "Test Product",
      category_id: null,
      product_id: "prod-1",
    },
  ];

  const shippingMethodResult = [
    {
      id: "550e8400-e29b-41d4-a716-446655440099",
      name: "Envío estándar",
      cost: 2500,
    },
  ];

  function thenableWithLimit(discountsArray: any[], limitResult: any) {
    const result = {
      then: (resolve: any, reject: any) =>
        Promise.resolve(discountsArray).then(resolve, reject),
      limit: vi.fn().mockResolvedValue(limitResult),
      [Symbol.toStringTag]: "Promise",
    };
    return result;
  }

  vi.mocked(db.transaction).mockImplementation(async (cb: any) => {
    const mockTx = {
      execute: vi.fn().mockResolvedValue(lockedResult),
      select: vi.fn().mockReturnValue({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue(
            thenableWithLimit([], shippingMethodResult)
          ),
        }),
      }),
    };
    return cb(mockTx);
  });
}

// ─── Drizzle SQL inspection ─────────────────────────────
//
// `tx.execute()` receives a Drizzle `SQL` object, not a string. Render it with
// the same dialect the driver uses (`PgDialect.sqlToQuery`) so tests assert the
// exact SQL text and bound parameters — which is what broke in production.

const dialect = new PgDialect();

function renderQuery(query: any): { sql: string; params: any[] } {
  const { sql, params } = dialect.sqlToQuery(query);
  return { sql, params };
}

interface CaptureOptions {
  rows: any[];
  orderId?: string;
}

/**
 * Transaction mock that records `execute()` queries and every `insert().values()`
 * payload, so tests can assert the SQL shape and the persisted order fields.
 */
function mockDbTransactionCapture({ rows, orderId = "order-123" }: CaptureOptions) {
  const executeCalls: any[] = [];
  const insertValues: any[] = [];

  const shippingMethodResult = [
    {
      id: "550e8400-e29b-41d4-a716-446655440099",
      name: "Envío estándar",
      cost: 2500,
    },
  ];

  function thenableWithLimit(discountsArray: any[], limitResult: any) {
    return {
      then: (resolve: any, reject: any) =>
        Promise.resolve(discountsArray).then(resolve, reject),
      limit: vi.fn().mockResolvedValue(limitResult),
      [Symbol.toStringTag]: "Promise",
    };
  }

  const mockTx = {
    execute: vi.fn(async (query: any) => {
      executeCalls.push(query);
      return rows;
    }),
    select: vi.fn().mockReturnValue({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue(
          thenableWithLimit([], shippingMethodResult)
        ),
      }),
    }),
    insert: vi.fn().mockReturnValue({
      values: vi.fn((values: any) => {
        insertValues.push(values);
        return {
          returning: vi.fn().mockResolvedValue([{ id: orderId }]),
        };
      }),
    }),
    update: vi.fn().mockReturnValue({
      set: vi.fn().mockReturnValue({
        where: vi.fn().mockResolvedValue(undefined),
      }),
    }),
  };

  vi.mocked(db.transaction).mockImplementation(async (cb: any) => cb(mockTx));

  return { mockTx, executeCalls, insertValues };
}

/** A locked-variant row as returned by the SELECT ... FOR UPDATE. */
function lockedVariant(
  id: string,
  overrides: Partial<{
    stock: number;
    price: number;
    product_name: string;
    category_id: string | null;
    product_id: string;
    made_to_order: boolean;
  }> = {}
) {
  return {
    id,
    stock: 10,
    price: 1500,
    product_name: "Test Product",
    category_id: null,
    product_id: "prod-1",
    made_to_order: true,
    ...overrides,
  };
}

// ─── Tests ──────────────────────────────────────────────

describe("createOrder", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates an order successfully", async () => {
    mockAuth({ id: "user-1" });
    mockDbTransactionSuccess("order-42");

    const result = await createOrder(VALID_INPUT);

    expect(result).toEqual({ orderId: "order-42" });
    expect(auth).toHaveBeenCalledOnce();
    expect(db.transaction).toHaveBeenCalledOnce();
    expect(sendOrderConfirmation).toHaveBeenCalledOnce();
    expect(sendOrderConfirmation).toHaveBeenCalledWith(
      expect.objectContaining({
        orderId: "order-42",
        email: "test@example.com",
      })
    );
  });

  it("returns error when user is not authenticated", async () => {
    mockAuth(null);

    const result = await createOrder(VALID_INPUT);

    expect(result).toEqual({
      error: "Tenés que estar logueado para hacer un pedido.",
    });
    expect(db.transaction).not.toHaveBeenCalled();
  });

  it("returns error when cart is empty", async () => {
    mockAuth({ id: "user-1" });

    const result = await createOrder({
      ...VALID_INPUT,
      items: [],
    });

    expect(result.error).toBeDefined();
    expect(db.transaction).not.toHaveBeenCalled();
  });

  it("returns error on insufficient stock", async () => {
    mockAuth({ id: "user-1" });
    mockDbTransactionInsufficientStock();

    const input = {
      ...VALID_INPUT,
      items: [{ variantId: "550e8400-e29b-41d4-a716-446655440001", quantity: 5 }],
    };

    const result = await createOrder(input);

    expect(result.error).toContain("Stock insuficiente");
    expect(sendOrderConfirmation).not.toHaveBeenCalled();
  });

  it("returns Zod error for invalid input", async () => {
    mockAuth({ id: "user-1" });

    const invalidInput = {
      items: [], // fails min(1)
      shippingAddress: VALID_INPUT.shippingAddress,
      email: "not-an-email",
    };

    const result = await createOrder(invalidInput as any);

    expect(result.error).toBeDefined();
    expect(result.error).not.toContain("Tenés que estar logueado");
    expect(db.transaction).not.toHaveBeenCalled();
  });

  it("returns error when variant is not found", async () => {
    mockAuth({ id: "user-1" });

    const lockedResult: any[] = []; // no variants returned
    const shippingMethodResult = [
      {
        id: "550e8400-e29b-41d4-a716-446655440099",
        name: "Envío estándar",
        cost: 2500,
      },
    ];

    function thenableWithLimit(discountsArray: any[], limitResult: any) {
      const result = {
        then: (resolve: any, reject: any) =>
          Promise.resolve(discountsArray).then(resolve, reject),
        limit: vi.fn().mockResolvedValue(limitResult),
        [Symbol.toStringTag]: "Promise",
      };
      return result;
    }

    vi.mocked(db.transaction).mockImplementation(async (cb: any) => {
      const mockTx = {
        execute: vi.fn().mockResolvedValue(lockedResult),
        select: vi.fn().mockReturnValue({
          from: vi.fn().mockReturnValue({
            where: vi.fn().mockReturnValue(
              thenableWithLimit([], shippingMethodResult)
            ),
          }),
        }),
      };
      return cb(mockTx);
    });

    const result = await createOrder(VALID_INPUT);

    expect(result.error).toContain("no encontrada");
  });

  it("does not send email when transaction fails", async () => {
    mockAuth({ id: "user-1" });
    vi.mocked(db.transaction).mockRejectedValue(new Error("DB connection lost"));

    const result = await createOrder(VALID_INPUT);

    expect(result.error).toBe("DB connection lost");
    expect(sendOrderConfirmation).not.toHaveBeenCalled();
  });
});

// ─── Regression: variant lock query (prod bug) ──────────
//
// Production failed with:
//   Failed query: ... WHERE v.id = ANY(($1)) FOR UPDATE
// A JS array passed straight into ANY($1) does not bind as an array in
// postgres-js — it collapses to a scalar — so Postgres rejected it with
// "op ANY/ALL (array) requires array on right side". These tests pin the
// fixed behavior: one scalar placeholder per id inside an explicit IN (...).

describe("createOrder — variant lock query", () => {
  const VARIANT_A = "a40276f7-b60b-430a-aef9-b2a68925915f";
  const VARIANT_B = "b50276f7-b60b-430a-aef9-b2a68925915f";

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("binds a scalar placeholder (not an array) for a single item", async () => {
    mockAuth({ id: "user-1" });
    const { executeCalls } = mockDbTransactionCapture({
      rows: [lockedVariant(VARIANT_A)],
    });

    const result = await createOrder({
      ...VALID_INPUT,
      items: [{ variantId: VARIANT_A, quantity: 1 }],
    });

    expect(result).toEqual({ orderId: "order-123" });
    expect(executeCalls).toHaveLength(1);

    const { sql, params } = renderQuery(executeCalls[0]);
    expect(sql).toContain("v.id IN (");
    expect(sql).not.toContain("ANY(");
    // One scalar parameter — the old code bound the whole array as a single
    // parameter, which is what Postgres rejected.
    expect(params).toEqual([VARIANT_A]);
  });

  it("binds one placeholder per id for multiple items", async () => {
    mockAuth({ id: "user-1" });
    const { executeCalls, insertValues } = mockDbTransactionCapture({
      rows: [lockedVariant(VARIANT_A), lockedVariant(VARIANT_B)],
    });

    const result = await createOrder({
      ...VALID_INPUT,
      items: [
        { variantId: VARIANT_A, quantity: 1 },
        { variantId: VARIANT_B, quantity: 2 },
      ],
    });

    expect(result).toEqual({ orderId: "order-123" });

    const { sql, params } = renderQuery(executeCalls[0]);
    expect(sql).toContain("v.id IN (");
    expect(sql).not.toContain("ANY(");
    expect(params).toEqual([VARIANT_A, VARIANT_B]);
    // One positional placeholder per id, comma-separated.
    expect(sql).toMatch(/v\.id IN \(\$\d+, \$\d+\)/);

    // One order row plus one order item per variant.
    const orderItems = insertValues.filter((values) => values.variantId);
    expect(orderItems.map((values) => values.variantId)).toEqual([
      VARIANT_A,
      VARIANT_B,
    ]);
  });
});

// ─── Regression: couponCode sentinel values (prod bug) ──
//
// The checkout payload sent `"couponCode":"$undefined"`. It must be treated as
// "no coupon": no coupon lookup, no coupon UPDATE, and null persisted.

describe("createOrder — couponCode normalization", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("treats the literal string \"$undefined\" as no coupon", async () => {
    mockAuth({ id: "user-1" });
    const { executeCalls, insertValues } = mockDbTransactionCapture({
      rows: [lockedVariant("550e8400-e29b-41d4-a716-446655440001")],
    });

    const result = await createOrder({
      ...VALID_INPUT,
      couponCode: "$undefined",
    });

    expect(result).toEqual({ orderId: "order-123" });

    // Only the variant lock ran — there was no SELECT ... FROM coupons.
    expect(executeCalls).toHaveLength(1);
    expect(renderQuery(executeCalls[0]).sql).toContain("v.id IN (");

    const orderValues = insertValues[0];
    expect(orderValues.couponCode).toBeNull();
  });

  it("treats an empty coupon string as no coupon", async () => {
    mockAuth({ id: "user-1" });
    const { executeCalls, insertValues } = mockDbTransactionCapture({
      rows: [lockedVariant("550e8400-e29b-41d4-a716-446655440001")],
    });

    const result = await createOrder({ ...VALID_INPUT, couponCode: "" });

    expect(result).toEqual({ orderId: "order-123" });
    expect(executeCalls).toHaveLength(1);
    expect(insertValues[0].couponCode).toBeNull();
  });
});

describe("normalizeCouponCode", () => {
  it("maps sentinel and empty values to undefined", () => {
    expect(normalizeCouponCode("$undefined")).toBeUndefined();
    expect(normalizeCouponCode("undefined")).toBeUndefined();
    expect(normalizeCouponCode("NULL")).toBeUndefined();
    expect(normalizeCouponCode("")).toBeUndefined();
    expect(normalizeCouponCode("   ")).toBeUndefined();
  });

  it("maps non-string values to undefined", () => {
    expect(normalizeCouponCode(undefined)).toBeUndefined();
    expect(normalizeCouponCode(null)).toBeUndefined();
    expect(normalizeCouponCode(42)).toBeUndefined();
    expect(normalizeCouponCode({ code: "PROMO" })).toBeUndefined();
  });

  it("keeps real codes and trims surrounding whitespace", () => {
    expect(normalizeCouponCode("PROMO10")).toBe("PROMO10");
    expect(normalizeCouponCode("  PROMO10  ")).toBe("PROMO10");
  });
});
