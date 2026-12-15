import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredFourReason } from "@/lib/orders/order-one-hundred-four";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-four aliases pass", () => {
  expect(orderOneHundredFourReason()).toBeNull();
  expect(orderOneHundredFourReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredFourReason(null, null, null)).toBeNull();
  expect(orderOneHundredFourReason(false, false, false)).toBeNull();
  expect(orderOneHundredFourReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-four alias is refused and does not halt", () => {
  expect(orderOneHundredFourReason("high")).toBe(
    "Order one-hundred-four is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFourReason(1)).toBe(
    "Order one-hundred-four is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFourReason(undefined, "low")).toBe(
    "Order one-hundred-four alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFourReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-four alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-four floor", () => {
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
    ["oneHundredFour", "Order one-hundred-four is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredFour", "Order one-hundred-four alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredFour", "Client one-hundred-four alias is not supported; the adapter would place a plain spot order"],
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
