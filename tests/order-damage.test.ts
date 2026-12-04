import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderDamageReason } from "@/lib/orders/order-damage";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank damage aliases pass", () => {
  expect(orderDamageReason()).toBeNull();
  expect(orderDamageReason(undefined, undefined, undefined)).toBeNull();
  expect(orderDamageReason(null, null, null)).toBeNull();
  expect(orderDamageReason(false, false, false)).toBeNull();
  expect(orderDamageReason("", "  ", "")).toBeNull();
});

test("a present damage alias is refused and does not halt", () => {
  expect(orderDamageReason("high")).toBe(
    "Order damage is not supported; the adapter would place a plain spot order",
  );
  expect(orderDamageReason(1)).toBe(
    "Order damage is not supported; the adapter would place a plain spot order",
  );
  expect(orderDamageReason(undefined, "low")).toBe(
    "Order damage alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderDamageReason(undefined, undefined, "custom")).toBe(
    "Client damage alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-damage floor", () => {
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
    ["damage", "Order damage is not supported; the adapter would place a plain spot order"],
    ["orderDamage", "Order damage alias is not supported; the adapter would place a plain spot order"],
    ["clientDamage", "Client damage alias is not supported; the adapter would place a plain spot order"],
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
