import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtyOneReason } from "@/lib/orders/order-thirty-one";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirtyOne aliases pass", () => {
  expect(orderThirtyOneReason()).toBeNull();
  expect(orderThirtyOneReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtyOneReason(null, null, null)).toBeNull();
  expect(orderThirtyOneReason(false, false, false)).toBeNull();
  expect(orderThirtyOneReason("", "  ", "")).toBeNull();
});

test("a present thirtyOne alias is refused and does not halt", () => {
  expect(orderThirtyOneReason("high")).toBe(
    "Order thirty-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyOneReason(31)).toBe(
    "Order thirty-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyOneReason(undefined, "low")).toBe(
    "Order thirty-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyOneReason(undefined, undefined, "custom")).toBe(
    "Client thirty-one alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty-one floor", () => {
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
    ["thirtyOne", "Order thirty-one is not supported; the adapter would place a plain spot order"],
    ["orderThirtyOne", "Order thirty-one alias is not supported; the adapter would place a plain spot order"],
    ["clientThirtyOne", "Client thirty-one alias is not supported; the adapter would place a plain spot order"],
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
