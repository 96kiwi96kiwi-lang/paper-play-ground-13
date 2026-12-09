import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtyNineReason } from "@/lib/orders/order-thirty-nine";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirtyNine aliases pass", () => {
  expect(orderThirtyNineReason()).toBeNull();
  expect(orderThirtyNineReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtyNineReason(null, null, null)).toBeNull();
  expect(orderThirtyNineReason(false, false, false)).toBeNull();
  expect(orderThirtyNineReason("", "  ", "")).toBeNull();
});

test("a present thirtyNine alias is refused and does not halt", () => {
  expect(orderThirtyNineReason("high")).toBe(
    "Order thirty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyNineReason(39)).toBe(
    "Order thirty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyNineReason(undefined, "low")).toBe(
    "Order thirty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyNineReason(undefined, undefined, "custom")).toBe(
    "Client thirty-nine alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty-nine floor", () => {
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
    ["thirtyNine", "Order thirty-nine is not supported; the adapter would place a plain spot order"],
    ["orderThirtyNine", "Order thirty-nine alias is not supported; the adapter would place a plain spot order"],
    ["clientThirtyNine", "Client thirty-nine alias is not supported; the adapter would place a plain spot order"],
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
