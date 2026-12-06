import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderEightReason } from "@/lib/orders/order-eight";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank eight aliases pass", () => {
  expect(orderEightReason()).toBeNull();
  expect(orderEightReason(undefined, undefined, undefined)).toBeNull();
  expect(orderEightReason(null, null, null)).toBeNull();
  expect(orderEightReason(false, false, false)).toBeNull();
  expect(orderEightReason("", "  ", "")).toBeNull();
});

test("a present eight alias is refused and does not halt", () => {
  expect(orderEightReason("high")).toBe(
    "Order eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderEightReason(8)).toBe(
    "Order eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderEightReason(undefined, "low")).toBe(
    "Order eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderEightReason(undefined, undefined, "custom")).toBe(
    "Client eight alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-eight floor", () => {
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
    ["eight", "Order eight is not supported; the adapter would place a plain spot order"],
    ["orderEight", "Order eight alias is not supported; the adapter would place a plain spot order"],
    ["clientEight", "Client eight alias is not supported; the adapter would place a plain spot order"],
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
