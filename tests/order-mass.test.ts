import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderMassReason } from "@/lib/orders/order-mass";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank mass aliases pass", () => {
  expect(orderMassReason()).toBeNull();
  expect(orderMassReason(undefined, undefined, undefined)).toBeNull();
  expect(orderMassReason(null, null, null)).toBeNull();
  expect(orderMassReason(false, false, false)).toBeNull();
  expect(orderMassReason("", "  ", "")).toBeNull();
});

test("a present mass alias is refused and does not halt", () => {
  expect(orderMassReason("heavy")).toBe(
    "Order mass is not supported; the adapter would place a plain spot order",
  );
  expect(orderMassReason(1)).toBe(
    "Order mass is not supported; the adapter would place a plain spot order",
  );
  expect(orderMassReason(undefined, "light")).toBe(
    "Order mass alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderMassReason(undefined, undefined, "custom")).toBe(
    "Client mass alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-mass floor", () => {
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
    ["mass", "Order mass is not supported; the adapter would place a plain spot order"],
    ["orderMass", "Order mass alias is not supported; the adapter would place a plain spot order"],
    ["clientMass", "Client mass alias is not supported; the adapter would place a plain spot order"],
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
