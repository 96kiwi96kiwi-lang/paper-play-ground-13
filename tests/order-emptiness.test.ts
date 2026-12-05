import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderEmptinessReason } from "@/lib/orders/order-emptiness";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank emptiness aliases pass", () => {
  expect(orderEmptinessReason()).toBeNull();
  expect(orderEmptinessReason(undefined, undefined, undefined)).toBeNull();
  expect(orderEmptinessReason(null, null, null)).toBeNull();
  expect(orderEmptinessReason(false, false, false)).toBeNull();
  expect(orderEmptinessReason("", "  ", "")).toBeNull();
});

test("a present emptiness alias is refused and does not halt", () => {
  expect(orderEmptinessReason("high")).toBe(
    "Order emptiness is not supported; the adapter would place a plain spot order",
  );
  expect(orderEmptinessReason(1)).toBe(
    "Order emptiness is not supported; the adapter would place a plain spot order",
  );
  expect(orderEmptinessReason(undefined, "low")).toBe(
    "Order emptiness alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderEmptinessReason(undefined, undefined, "custom")).toBe(
    "Client emptiness alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-emptiness floor", () => {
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
    ["emptiness", "Order emptiness is not supported; the adapter would place a plain spot order"],
    ["orderEmptiness", "Order emptiness alias is not supported; the adapter would place a plain spot order"],
    ["clientEmptiness", "Client emptiness alias is not supported; the adapter would place a plain spot order"],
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
