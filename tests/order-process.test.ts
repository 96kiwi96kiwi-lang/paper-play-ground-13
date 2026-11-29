import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderProcessReason } from "@/lib/orders/order-process";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank process aliases pass", () => {
  expect(orderProcessReason()).toBeNull();
  expect(orderProcessReason(undefined, undefined, undefined)).toBeNull();
  expect(orderProcessReason(null, null, null)).toBeNull();
  expect(orderProcessReason(false, false, false)).toBeNull();
  expect(orderProcessReason("", "  ", "")).toBeNull();
});

test("a present process alias is refused and does not halt", () => {
  expect(orderProcessReason("sequential")).toBe(
    "Order process is not supported; the adapter would place a plain spot order",
  );
  expect(orderProcessReason(1)).toBe(
    "Order process is not supported; the adapter would place a plain spot order",
  );
  expect(orderProcessReason(undefined, "parallel")).toBe(
    "Order process alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderProcessReason(undefined, undefined, "custom")).toBe(
    "Client process alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-process floor", () => {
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
    ["process", "Order process is not supported; the adapter would place a plain spot order"],
    ["orderProcess", "Order process alias is not supported; the adapter would place a plain spot order"],
    ["clientProcess", "Client process alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "sequential",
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
