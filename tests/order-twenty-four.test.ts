import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwentyFourReason } from "@/lib/orders/order-twenty-four";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank twenty-four aliases pass", () => {
  expect(orderTwentyFourReason()).toBeNull();
  expect(orderTwentyFourReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwentyFourReason(null, null, null)).toBeNull();
  expect(orderTwentyFourReason(false, false, false)).toBeNull();
  expect(orderTwentyFourReason("", "  ", "")).toBeNull();
});

test("a present twenty-four alias is refused and does not halt", () => {
  expect(orderTwentyFourReason("high")).toBe(
    "Order twenty-four is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyFourReason(24)).toBe(
    "Order twenty-four is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyFourReason(undefined, "low")).toBe(
    "Order twenty-four alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyFourReason(undefined, undefined, "custom")).toBe(
    "Client twenty-four alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-twenty-four floor", () => {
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
    ["twentyFour", "Order twenty-four is not supported; the adapter would place a plain spot order"],
    ["orderTwentyFour", "Order twenty-four alias is not supported; the adapter would place a plain spot order"],
    ["clientTwentyFour", "Client twenty-four alias is not supported; the adapter would place a plain spot order"],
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
