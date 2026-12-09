import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtySevenReason } from "@/lib/orders/order-thirty-seven";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirtySeven aliases pass", () => {
  expect(orderThirtySevenReason()).toBeNull();
  expect(orderThirtySevenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtySevenReason(null, null, null)).toBeNull();
  expect(orderThirtySevenReason(false, false, false)).toBeNull();
  expect(orderThirtySevenReason("", "  ", "")).toBeNull();
});

test("a present thirtySeven alias is refused and does not halt", () => {
  expect(orderThirtySevenReason("high")).toBe(
    "Order thirty-seven is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtySevenReason(37)).toBe(
    "Order thirty-seven is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtySevenReason(undefined, "low")).toBe(
    "Order thirty-seven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtySevenReason(undefined, undefined, "custom")).toBe(
    "Client thirty-seven alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty-seven floor", () => {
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
    ["thirtySeven", "Order thirty-seven is not supported; the adapter would place a plain spot order"],
    ["orderThirtySeven", "Order thirty-seven alias is not supported; the adapter would place a plain spot order"],
    ["clientThirtySeven", "Client thirty-seven alias is not supported; the adapter would place a plain spot order"],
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
