import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredSixReason } from "@/lib/orders/order-one-hundred-six";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-six aliases pass", () => {
  expect(orderOneHundredSixReason()).toBeNull();
  expect(orderOneHundredSixReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredSixReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-six alias is refused and does not halt", () => {
  expect(orderOneHundredSixReason("high")).toBe(
    "Order one-hundred-six is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixReason(1)).toBe(
    "Order one-hundred-six is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixReason(undefined, "low")).toBe(
    "Order one-hundred-six alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-six alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-six floor", () => {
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
    ["oneHundredSix", "Order one-hundred-six is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredSix", "Order one-hundred-six alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredSix", "Client one-hundred-six alias is not supported; the adapter would place a plain spot order"],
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
