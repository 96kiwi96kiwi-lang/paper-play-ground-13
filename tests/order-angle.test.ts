import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAngleReason } from "@/lib/orders/order-angle";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank angle aliases pass", () => {
  expect(orderAngleReason()).toBeNull();
  expect(orderAngleReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAngleReason(null, null, null)).toBeNull();
  expect(orderAngleReason(false, false, false)).toBeNull();
  expect(orderAngleReason("", "  ", "")).toBeNull();
});

test("a present angle alias is refused and does not halt", () => {
  expect(orderAngleReason("forward")).toBe(
    "Order angle is not supported; the adapter would place a plain spot order",
  );
  expect(orderAngleReason(1)).toBe(
    "Order angle is not supported; the adapter would place a plain spot order",
  );
  expect(orderAngleReason(undefined, "standard")).toBe(
    "Order angle alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAngleReason(undefined, undefined, "custom")).toBe(
    "Client angle alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-angle floor", () => {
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
    ["angle", "Order angle is not supported; the adapter would place a plain spot order"],
    ["orderAngle", "Order angle alias is not supported; the adapter would place a plain spot order"],
    ["clientAngle", "Client angle alias is not supported; the adapter would place a plain spot order"],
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
