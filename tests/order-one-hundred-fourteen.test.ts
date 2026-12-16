import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredFourteenReason } from "@/lib/orders/order-one-hundred-fourteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-fourteen aliases pass", () => {
  expect(orderOneHundredFourteenReason()).toBeNull();
  expect(orderOneHundredFourteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredFourteenReason(null, null, null)).toBeNull();
  expect(orderOneHundredFourteenReason(false, false, false)).toBeNull();
  expect(orderOneHundredFourteenReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-fourteen alias is refused and does not halt", () => {
  expect(orderOneHundredFourteenReason("high")).toBe(
    "Order one-hundred-fourteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFourteenReason(1)).toBe(
    "Order one-hundred-fourteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFourteenReason(undefined, "low")).toBe(
    "Order one-hundred-fourteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFourteenReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-fourteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-fourteen floor", () => {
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
    ["oneHundredFourteen", "Order one-hundred-fourteen is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredFourteen", "Order one-hundred-fourteen alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredFourteen", "Client one-hundred-fourteen alias is not supported; the adapter would place a plain spot order"],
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
