import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredTenReason } from "@/lib/orders/order-one-hundred-ten";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-ten aliases pass", () => {
  expect(orderOneHundredTenReason()).toBeNull();
  expect(orderOneHundredTenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredTenReason(null, null, null)).toBeNull();
  expect(orderOneHundredTenReason(false, false, false)).toBeNull();
  expect(orderOneHundredTenReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-ten alias is refused and does not halt", () => {
  expect(orderOneHundredTenReason("high")).toBe(
    "Order one-hundred-ten is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredTenReason(1)).toBe(
    "Order one-hundred-ten is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredTenReason(undefined, "low")).toBe(
    "Order one-hundred-ten alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredTenReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-ten alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-ten floor", () => {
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
    ["oneHundredTen", "Order one-hundred-ten is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredTen", "Order one-hundred-ten alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredTen", "Client one-hundred-ten alias is not supported; the adapter would place a plain spot order"],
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
