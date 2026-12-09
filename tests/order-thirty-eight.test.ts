import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtyEightReason } from "@/lib/orders/order-thirty-eight";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirtyEight aliases pass", () => {
  expect(orderThirtyEightReason()).toBeNull();
  expect(orderThirtyEightReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtyEightReason(null, null, null)).toBeNull();
  expect(orderThirtyEightReason(false, false, false)).toBeNull();
  expect(orderThirtyEightReason("", "  ", "")).toBeNull();
});

test("a present thirtyEight alias is refused and does not halt", () => {
  expect(orderThirtyEightReason("high")).toBe(
    "Order thirty-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyEightReason(38)).toBe(
    "Order thirty-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyEightReason(undefined, "low")).toBe(
    "Order thirty-eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyEightReason(undefined, undefined, "custom")).toBe(
    "Client thirty-eight alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty-eight floor", () => {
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
    ["thirtyEight", "Order thirty-eight is not supported; the adapter would place a plain spot order"],
    ["orderThirtyEight", "Order thirty-eight alias is not supported; the adapter would place a plain spot order"],
    ["clientThirtyEight", "Client thirty-eight alias is not supported; the adapter would place a plain spot order"],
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
