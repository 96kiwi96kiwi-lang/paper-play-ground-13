import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredThirtyReason } from "@/lib/orders/order-one-hundred-thirty";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-thirty aliases pass", () => {
  expect(orderOneHundredThirtyReason()).toBeNull();
  expect(orderOneHundredThirtyReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredThirtyReason(null, null, null)).toBeNull();
  expect(orderOneHundredThirtyReason(false, false, false)).toBeNull();
  expect(orderOneHundredThirtyReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-thirty alias is refused and does not halt", () => {
  expect(orderOneHundredThirtyReason("high")).toBe(
    "Order one-hundred-thirty is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredThirtyReason(1)).toBe(
    "Order one-hundred-thirty is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredThirtyReason(undefined, "low")).toBe(
    "Order one-hundred-thirty alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredThirtyReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-thirty alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-thirty floor", () => {
  const riskState: RiskState = {
    portfolioValue: 10_000,
    cash: 10_000,
    openPositionsCount: 0,
    dailyPnlPct: 0,
    drawdownPct: 0,
    losingStreak: 0,
    cooldownUntil: null,
    haltReason: null,
  };

  it.each([
    ["oneHundredThirty", "Order one-hundred-thirty is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredThirty", "Order one-hundred-thirty alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredThirty", "Client one-hundred-thirty alias is not supported; the adapter would place a plain spot order"],
  ] as const)("refuses a present %s before the adapter", async (field, reason) => {
    const placeMarketOrder = vi.fn();
    const placeLimitOrder = vi.fn();
    const adapter = {
      name: "paper",
      placeMarketOrder,
      placeLimitOrder,
    } as unknown as ExchangeAdapter;
    const manager = new OrderManager(adapter);

    const result = await manager.submit(
      {
        symbol: "BTC/USDT",
        side: "buy",
        amount: 0.01,
        type: "market",
        [field]: "custom",
      },
      riskState,
    );

    expect(result.ok).toBe(false);
    expect(result.reason).toBe(reason);
    expect(placeMarketOrder).not.toHaveBeenCalled();
    expect(placeLimitOrder).not.toHaveBeenCalled();
    expect(manager.seenOrders()).toEqual([]);
    expect(riskState.haltReason).toBeNull();
  });
});
