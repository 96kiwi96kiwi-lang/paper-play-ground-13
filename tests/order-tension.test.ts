import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTensionReason } from "@/lib/orders/order-tension";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank tension aliases pass", () => {
  expect(orderTensionReason()).toBeNull();
  expect(orderTensionReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTensionReason(null, null, null)).toBeNull();
  expect(orderTensionReason(false, false, false)).toBeNull();
  expect(orderTensionReason("", "  ", "")).toBeNull();
});

test("a present tension alias is refused and does not halt", () => {
  expect(orderTensionReason("high")).toBe(
    "Order tension is not supported; the adapter would place a plain spot order",
  );
  expect(orderTensionReason(1)).toBe(
    "Order tension is not supported; the adapter would place a plain spot order",
  );
  expect(orderTensionReason(undefined, "low")).toBe(
    "Order tension alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTensionReason(undefined, undefined, "custom")).toBe(
    "Client tension alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-tension floor", () => {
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
    ["tension", "Order tension is not supported; the adapter would place a plain spot order"],
    ["orderTension", "Order tension alias is not supported; the adapter would place a plain spot order"],
    ["clientTension", "Client tension alias is not supported; the adapter would place a plain spot order"],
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
