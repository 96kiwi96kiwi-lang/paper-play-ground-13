import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderBlueprintReason } from "@/lib/orders/order-blueprint";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank blueprint aliases pass", () => {
  expect(orderBlueprintReason()).toBeNull();
  expect(orderBlueprintReason(undefined, undefined, undefined)).toBeNull();
  expect(orderBlueprintReason(null, null, null)).toBeNull();
  expect(orderBlueprintReason(false, false, false)).toBeNull();
  expect(orderBlueprintReason("", "  ", "")).toBeNull();
});

test("a present blueprint alias is refused and does not halt", () => {
  expect(orderBlueprintReason("layered")).toBe(
    "Order blueprint is not supported; the adapter would place a plain spot order",
  );
  expect(orderBlueprintReason(1)).toBe(
    "Order blueprint is not supported; the adapter would place a plain spot order",
  );
  expect(orderBlueprintReason(undefined, "modular")).toBe(
    "Order blueprint alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderBlueprintReason(undefined, undefined, "custom")).toBe(
    "Client blueprint alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-blueprint floor", () => {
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
    ["blueprint", "Order blueprint is not supported; the adapter would place a plain spot order"],
    ["orderBlueprint", "Order blueprint alias is not supported; the adapter would place a plain spot order"],
    ["clientBlueprint", "Client blueprint alias is not supported; the adapter would place a plain spot order"],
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
