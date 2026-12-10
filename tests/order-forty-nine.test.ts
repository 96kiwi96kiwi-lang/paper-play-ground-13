import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFortyNineReason } from "@/lib/orders/order-forty-nine";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank forty-nine aliases pass", () => {
  expect(orderFortyNineReason(undefined)).toBeNull();
  expect(orderFortyNineReason(null, null, null)).toBeNull();
  expect(orderFortyNineReason(false, "", "  ")).toBeNull();
});

test("a present forty-nine alias is refused and does not halt", () => {
  expect(orderFortyNineReason("high")).toBe(
    "Order forty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyNineReason(0)).toBe(
    "Order forty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyNineReason(undefined, "forty-nine-1")).toBe(
    "Order forty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyNineReason(undefined, undefined, true)).toBe(
    "Client forty-nine alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-forty-nine floor", () => {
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
    ["fortyNine", "Order forty-nine is not supported; the adapter would place a plain spot order"],
    ["orderFortyNine", "Order forty-nine alias is not supported; the adapter would place a plain spot order"],
    ["clientFortyNine", "Client forty-nine alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "high",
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
