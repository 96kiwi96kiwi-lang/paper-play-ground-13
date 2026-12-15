import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredSevenReason } from "@/lib/orders/order-one-hundred-seven";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-seven aliases pass", () => {
  expect(orderOneHundredSevenReason()).toBeNull();
  expect(orderOneHundredSevenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredSevenReason(null, null, null)).toBeNull();
  expect(orderOneHundredSevenReason(false, false, false)).toBeNull();
  expect(orderOneHundredSevenReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-seven alias is refused and does not halt", () => {
  expect(orderOneHundredSevenReason("high")).toBe(
    "Order one-hundred-seven is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSevenReason(1)).toBe(
    "Order one-hundred-seven is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSevenReason(undefined, "low")).toBe(
    "Order one-hundred-seven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSevenReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-seven alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-seven floor", () => {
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
    ["oneHundredSeven", "Order one-hundred-seven is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredSeven", "Order one-hundred-seven alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredSeven", "Client one-hundred-seven alias is not supported; the adapter would place a plain spot order"],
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
