import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredTwelveReason } from "@/lib/orders/order-one-hundred-twelve";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-twelve aliases pass", () => {
  expect(orderOneHundredTwelveReason()).toBeNull();
  expect(orderOneHundredTwelveReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredTwelveReason(null, null, null)).toBeNull();
  expect(orderOneHundredTwelveReason(false, false, false)).toBeNull();
  expect(orderOneHundredTwelveReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-twelve alias is refused and does not halt", () => {
  expect(orderOneHundredTwelveReason("high")).toBe(
    "Order one-hundred-twelve is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredTwelveReason(1)).toBe(
    "Order one-hundred-twelve is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredTwelveReason(undefined, "low")).toBe(
    "Order one-hundred-twelve alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredTwelveReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-twelve alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-twelve floor", () => {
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
    ["oneHundredTwelve", "Order one-hundred-twelve is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredTwelve", "Order one-hundred-twelve alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredTwelve", "Client one-hundred-twelve alias is not supported; the adapter would place a plain spot order"],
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
