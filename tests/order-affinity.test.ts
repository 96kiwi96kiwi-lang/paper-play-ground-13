import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAffinityReason } from "@/lib/orders/order-affinity";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank affinity aliases pass", () => {
  expect(orderAffinityReason()).toBeNull();
  expect(orderAffinityReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAffinityReason(null, null, null)).toBeNull();
  expect(orderAffinityReason(false, false, false)).toBeNull();
  expect(orderAffinityReason("", "  ", "")).toBeNull();
});

test("a present affinity alias is refused and does not halt", () => {
  expect(orderAffinityReason("hostile")).toBe(
    "Order affinity is not supported; the adapter would place a plain spot order",
  );
  expect(orderAffinityReason(1)).toBe(
    "Order affinity is not supported; the adapter would place a plain spot order",
  );
  expect(orderAffinityReason(undefined, "neutral")).toBe(
    "Order affinity alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAffinityReason(undefined, undefined, "custom")).toBe(
    "Client affinity alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-affinity floor", () => {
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
    ["affinity", "Order affinity is not supported; the adapter would place a plain spot order"],
    ["orderAffinity", "Order affinity alias is not supported; the adapter would place a plain spot order"],
    ["clientAffinity", "Client affinity alias is not supported; the adapter would place a plain spot order"],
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
