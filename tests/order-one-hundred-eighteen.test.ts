import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredEighteenReason } from "@/lib/orders/order-one-hundred-eighteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-eighteen aliases pass", () => {
  expect(orderOneHundredEighteenReason()).toBeNull();
  expect(orderOneHundredEighteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredEighteenReason(null, null, null)).toBeNull();
  expect(orderOneHundredEighteenReason(false, false, false)).toBeNull();
  expect(orderOneHundredEighteenReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-eighteen alias is refused and does not halt", () => {
  expect(orderOneHundredEighteenReason("high")).toBe(
    "Order one-hundred-eighteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredEighteenReason(1)).toBe(
    "Order one-hundred-eighteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredEighteenReason(undefined, "low")).toBe(
    "Order one-hundred-eighteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredEighteenReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-eighteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-eighteen floor", () => {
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
    ["oneHundredEighteen", "Order one-hundred-eighteen is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredEighteen", "Order one-hundred-eighteen alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredEighteen", "Client one-hundred-eighteen alias is not supported; the adapter would place a plain spot order"],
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
