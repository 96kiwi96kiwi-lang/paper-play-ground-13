import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredElevenReason } from "@/lib/orders/order-one-hundred-eleven";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-eleven aliases pass", () => {
  expect(orderOneHundredElevenReason()).toBeNull();
  expect(orderOneHundredElevenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredElevenReason(null, null, null)).toBeNull();
  expect(orderOneHundredElevenReason(false, false, false)).toBeNull();
  expect(orderOneHundredElevenReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-eleven alias is refused and does not halt", () => {
  expect(orderOneHundredElevenReason("high")).toBe(
    "Order one-hundred-eleven is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredElevenReason(1)).toBe(
    "Order one-hundred-eleven is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredElevenReason(undefined, "low")).toBe(
    "Order one-hundred-eleven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredElevenReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-eleven alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-eleven floor", () => {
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
    ["oneHundredEleven", "Order one-hundred-eleven is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredEleven", "Order one-hundred-eleven alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredEleven", "Client one-hundred-eleven alias is not supported; the adapter would place a plain spot order"],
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
