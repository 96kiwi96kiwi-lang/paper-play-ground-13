import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredNineteenReason } from "@/lib/orders/order-one-hundred-nineteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-nineteen aliases pass", () => {
  expect(orderOneHundredNineteenReason()).toBeNull();
  expect(orderOneHundredNineteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredNineteenReason(null, null, null)).toBeNull();
  expect(orderOneHundredNineteenReason(false, false, false)).toBeNull();
  expect(orderOneHundredNineteenReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-nineteen alias is refused and does not halt", () => {
  expect(orderOneHundredNineteenReason("high")).toBe(
    "Order one-hundred-nineteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredNineteenReason(1)).toBe(
    "Order one-hundred-nineteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredNineteenReason(undefined, "low")).toBe(
    "Order one-hundred-nineteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredNineteenReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-nineteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-nineteen floor", () => {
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
    ["oneHundredNineteen", "Order one-hundred-nineteen is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredNineteen", "Order one-hundred-nineteen alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredNineteen", "Client one-hundred-nineteen alias is not supported; the adapter would place a plain spot order"],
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
