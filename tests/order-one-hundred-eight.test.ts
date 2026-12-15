import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredEightReason } from "@/lib/orders/order-one-hundred-eight";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-eight aliases pass", () => {
  expect(orderOneHundredEightReason()).toBeNull();
  expect(orderOneHundredEightReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredEightReason(null, null, null)).toBeNull();
  expect(orderOneHundredEightReason(false, false, false)).toBeNull();
  expect(orderOneHundredEightReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-eight alias is refused and does not halt", () => {
  expect(orderOneHundredEightReason("high")).toBe(
    "Order one-hundred-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredEightReason(1)).toBe(
    "Order one-hundred-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredEightReason(undefined, "low")).toBe(
    "Order one-hundred-eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredEightReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-eight alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-eight floor", () => {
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
    ["oneHundredEight", "Order one-hundred-eight is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredEight", "Order one-hundred-eight alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredEight", "Client one-hundred-eight alias is not supported; the adapter would place a plain spot order"],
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
