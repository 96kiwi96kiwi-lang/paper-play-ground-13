import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwentyOneReason } from "@/lib/orders/order-twenty-one";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank twenty-one aliases pass", () => {
  expect(orderTwentyOneReason()).toBeNull();
  expect(orderTwentyOneReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwentyOneReason(null, null, null)).toBeNull();
  expect(orderTwentyOneReason(false, false, false)).toBeNull();
  expect(orderTwentyOneReason("", "  ", "")).toBeNull();
});

test("a present twenty-one alias is refused and does not halt", () => {
  expect(orderTwentyOneReason("high")).toBe(
    "Order twenty-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyOneReason(21)).toBe(
    "Order twenty-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyOneReason(undefined, "low")).toBe(
    "Order twenty-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyOneReason(undefined, undefined, "custom")).toBe(
    "Client twenty-one alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-twenty-one floor", () => {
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
    ["twentyOne", "Order twenty-one is not supported; the adapter would place a plain spot order"],
    ["orderTwentyOne", "Order twenty-one alias is not supported; the adapter would place a plain spot order"],
    ["clientTwentyOne", "Client twenty-one alias is not supported; the adapter would place a plain spot order"],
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
