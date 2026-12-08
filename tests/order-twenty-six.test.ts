import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwentySixReason } from "@/lib/orders/order-twenty-six";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank twenty-six aliases pass", () => {
  expect(orderTwentySixReason()).toBeNull();
  expect(orderTwentySixReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwentySixReason(null, null, null)).toBeNull();
  expect(orderTwentySixReason(false, false, false)).toBeNull();
  expect(orderTwentySixReason("", "  ", "")).toBeNull();
});

test("a present twenty-six alias is refused and does not halt", () => {
  expect(orderTwentySixReason("high")).toBe(
    "Order twenty-six is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentySixReason(26)).toBe(
    "Order twenty-six is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentySixReason(undefined, "low")).toBe(
    "Order twenty-six alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentySixReason(undefined, undefined, "custom")).toBe(
    "Client twenty-six alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-twenty-six floor", () => {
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
    ["twentySix", "Order twenty-six is not supported; the adapter would place a plain spot order"],
    ["orderTwentySix", "Order twenty-six alias is not supported; the adapter would place a plain spot order"],
    ["clientTwentySix", "Client twenty-six alias is not supported; the adapter would place a plain spot order"],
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
