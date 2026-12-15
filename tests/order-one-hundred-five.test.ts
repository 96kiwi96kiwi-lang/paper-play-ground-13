import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredFiveReason } from "@/lib/orders/order-one-hundred-five";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-five aliases pass", () => {
  expect(orderOneHundredFiveReason()).toBeNull();
  expect(orderOneHundredFiveReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredFiveReason(null, null, null)).toBeNull();
  expect(orderOneHundredFiveReason(false, false, false)).toBeNull();
  expect(orderOneHundredFiveReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-five alias is refused and does not halt", () => {
  expect(orderOneHundredFiveReason("high")).toBe(
    "Order one-hundred-five is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiveReason(1)).toBe(
    "Order one-hundred-five is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiveReason(undefined, "low")).toBe(
    "Order one-hundred-five alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiveReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-five alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-five floor", () => {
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
    ["oneHundredFive", "Order one-hundred-five is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredFive", "Order one-hundred-five alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredFive", "Client one-hundred-five alias is not supported; the adapter would place a plain spot order"],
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
