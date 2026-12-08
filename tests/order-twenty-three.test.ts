import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwentyThreeReason } from "@/lib/orders/order-twenty-three";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank twenty-three aliases pass", () => {
  expect(orderTwentyThreeReason()).toBeNull();
  expect(orderTwentyThreeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwentyThreeReason(null, null, null)).toBeNull();
  expect(orderTwentyThreeReason(false, false, false)).toBeNull();
  expect(orderTwentyThreeReason("", "  ", "")).toBeNull();
});

test("a present twenty-three alias is refused and does not halt", () => {
  expect(orderTwentyThreeReason("high")).toBe(
    "Order twenty-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyThreeReason(23)).toBe(
    "Order twenty-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyThreeReason(undefined, "low")).toBe(
    "Order twenty-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyThreeReason(undefined, undefined, "custom")).toBe(
    "Client twenty-three alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-twenty-three floor", () => {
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
    ["twentyThree", "Order twenty-three is not supported; the adapter would place a plain spot order"],
    ["orderTwentyThree", "Order twenty-three alias is not supported; the adapter would place a plain spot order"],
    ["clientTwentyThree", "Client twenty-three alias is not supported; the adapter would place a plain spot order"],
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
