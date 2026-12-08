import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwentyNineReason } from "@/lib/orders/order-twenty-nine";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank twenty-nine aliases pass", () => {
  expect(orderTwentyNineReason()).toBeNull();
  expect(orderTwentyNineReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwentyNineReason(null, null, null)).toBeNull();
  expect(orderTwentyNineReason(false, false, false)).toBeNull();
  expect(orderTwentyNineReason("", "  ", "")).toBeNull();
});

test("a present twenty-nine alias is refused and does not halt", () => {
  expect(orderTwentyNineReason("high")).toBe(
    "Order twenty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyNineReason(29)).toBe(
    "Order twenty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyNineReason(undefined, "low")).toBe(
    "Order twenty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyNineReason(undefined, undefined, "custom")).toBe(
    "Client twenty-nine alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-twenty-nine floor", () => {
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
    ["twentyNine", "Order twenty-nine is not supported; the adapter would place a plain spot order"],
    ["orderTwentyNine", "Order twenty-nine alias is not supported; the adapter would place a plain spot order"],
    ["clientTwentyNine", "Client twenty-nine alias is not supported; the adapter would place a plain spot order"],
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
