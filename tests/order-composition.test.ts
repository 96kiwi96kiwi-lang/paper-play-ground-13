import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderCompositionReason } from "@/lib/orders/order-composition";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank composition aliases pass", () => {
  expect(orderCompositionReason()).toBeNull();
  expect(orderCompositionReason(undefined, undefined, undefined)).toBeNull();
  expect(orderCompositionReason(null, null, null)).toBeNull();
  expect(orderCompositionReason(false, false, false)).toBeNull();
  expect(orderCompositionReason("", "  ", "")).toBeNull();
});

test("a present composition alias is refused and does not halt", () => {
  expect(orderCompositionReason("layered")).toBe(
    "Order composition is not supported; the adapter would place a plain spot order",
  );
  expect(orderCompositionReason(1)).toBe(
    "Order composition is not supported; the adapter would place a plain spot order",
  );
  expect(orderCompositionReason(undefined, "balanced")).toBe(
    "Order composition alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderCompositionReason(undefined, undefined, "custom")).toBe(
    "Client composition alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-composition floor", () => {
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
    ["composition", "Order composition is not supported; the adapter would place a plain spot order"],
    ["orderComposition", "Order composition alias is not supported; the adapter would place a plain spot order"],
    ["clientComposition", "Client composition alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "layered",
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
