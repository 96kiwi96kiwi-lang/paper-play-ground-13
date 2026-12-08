import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwentyEightReason } from "@/lib/orders/order-twenty-eight";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank twenty-eight aliases pass", () => {
  expect(orderTwentyEightReason()).toBeNull();
  expect(orderTwentyEightReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwentyEightReason(null, null, null)).toBeNull();
  expect(orderTwentyEightReason(false, false, false)).toBeNull();
  expect(orderTwentyEightReason("", "  ", "")).toBeNull();
});

test("a present twenty-eight alias is refused and does not halt", () => {
  expect(orderTwentyEightReason("high")).toBe(
    "Order twenty-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyEightReason(28)).toBe(
    "Order twenty-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyEightReason(undefined, "low")).toBe(
    "Order twenty-eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyEightReason(undefined, undefined, "custom")).toBe(
    "Client twenty-eight alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-twenty-eight floor", () => {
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
    ["twentyEight", "Order twenty-eight is not supported; the adapter would place a plain spot order"],
    ["orderTwentyEight", "Order twenty-eight alias is not supported; the adapter would place a plain spot order"],
    ["clientTwentyEight", "Client twenty-eight alias is not supported; the adapter would place a plain spot order"],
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
