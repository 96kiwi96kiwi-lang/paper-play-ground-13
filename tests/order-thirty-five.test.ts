import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtyFiveReason } from "@/lib/orders/order-thirty-five";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirtyFive aliases pass", () => {
  expect(orderThirtyFiveReason()).toBeNull();
  expect(orderThirtyFiveReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtyFiveReason(null, null, null)).toBeNull();
  expect(orderThirtyFiveReason(false, false, false)).toBeNull();
  expect(orderThirtyFiveReason("", "  ", "")).toBeNull();
});

test("a present thirtyFive alias is refused and does not halt", () => {
  expect(orderThirtyFiveReason("high")).toBe(
    "Order thirty-five is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyFiveReason(35)).toBe(
    "Order thirty-five is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyFiveReason(undefined, "low")).toBe(
    "Order thirty-five alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyFiveReason(undefined, undefined, "custom")).toBe(
    "Client thirty-five alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty-five floor", () => {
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
    ["thirtyFive", "Order thirty-five is not supported; the adapter would place a plain spot order"],
    ["orderThirtyFive", "Order thirty-five alias is not supported; the adapter would place a plain spot order"],
    ["clientThirtyFive", "Client thirty-five alias is not supported; the adapter would place a plain spot order"],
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
