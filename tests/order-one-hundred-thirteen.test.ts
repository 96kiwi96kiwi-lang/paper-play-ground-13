import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredThirteenReason } from "@/lib/orders/order-one-hundred-thirteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-thirteen aliases pass", () => {
  expect(orderOneHundredThirteenReason()).toBeNull();
  expect(orderOneHundredThirteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredThirteenReason(null, null, null)).toBeNull();
  expect(orderOneHundredThirteenReason(false, false, false)).toBeNull();
  expect(orderOneHundredThirteenReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-thirteen alias is refused and does not halt", () => {
  expect(orderOneHundredThirteenReason("high")).toBe(
    "Order one-hundred-thirteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredThirteenReason(1)).toBe(
    "Order one-hundred-thirteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredThirteenReason(undefined, "low")).toBe(
    "Order one-hundred-thirteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredThirteenReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-thirteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-thirteen floor", () => {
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
    ["oneHundredThirteen", "Order one-hundred-thirteen is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredThirteen", "Order one-hundred-thirteen alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredThirteen", "Client one-hundred-thirteen alias is not supported; the adapter would place a plain spot order"],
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
