import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtyThreeReason } from "@/lib/orders/order-thirty-three";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirtyThree aliases pass", () => {
  expect(orderThirtyThreeReason()).toBeNull();
  expect(orderThirtyThreeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtyThreeReason(null, null, null)).toBeNull();
  expect(orderThirtyThreeReason(false, false, false)).toBeNull();
  expect(orderThirtyThreeReason("", "  ", "")).toBeNull();
});

test("a present thirtyThree alias is refused and does not halt", () => {
  expect(orderThirtyThreeReason("high")).toBe(
    "Order thirty-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyThreeReason(33)).toBe(
    "Order thirty-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyThreeReason(undefined, "low")).toBe(
    "Order thirty-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyThreeReason(undefined, undefined, "custom")).toBe(
    "Client thirty-three alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty-three floor", () => {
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
    ["thirtyThree", "Order thirty-three is not supported; the adapter would place a plain spot order"],
    ["orderThirtyThree", "Order thirty-three alias is not supported; the adapter would place a plain spot order"],
    ["clientThirtyThree", "Client thirty-three alias is not supported; the adapter would place a plain spot order"],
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
