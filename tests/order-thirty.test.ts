import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtyReason } from "@/lib/orders/order-thirty";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirty aliases pass", () => {
  expect(orderThirtyReason()).toBeNull();
  expect(orderThirtyReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtyReason(null, null, null)).toBeNull();
  expect(orderThirtyReason(false, false, false)).toBeNull();
  expect(orderThirtyReason("", "  ", "")).toBeNull();
});

test("a present thirty alias is refused and does not halt", () => {
  expect(orderThirtyReason("high")).toBe(
    "Order thirty is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyReason(30)).toBe(
    "Order thirty is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyReason(undefined, "low")).toBe(
    "Order thirty alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyReason(undefined, undefined, "custom")).toBe(
    "Client thirty alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty floor", () => {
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
    ["thirty", "Order thirty is not supported; the adapter would place a plain spot order"],
    ["orderThirty", "Order thirty alias is not supported; the adapter would place a plain spot order"],
    ["clientThirty", "Client thirty alias is not supported; the adapter would place a plain spot order"],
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
