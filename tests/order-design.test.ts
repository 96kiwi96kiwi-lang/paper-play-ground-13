import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderDesignReason } from "@/lib/orders/order-design";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank design aliases pass", () => {
  expect(orderDesignReason()).toBeNull();
  expect(orderDesignReason(undefined, undefined, undefined)).toBeNull();
  expect(orderDesignReason(null, null, null)).toBeNull();
  expect(orderDesignReason(false, false, false)).toBeNull();
  expect(orderDesignReason("", "  ", "")).toBeNull();
});

test("a present design alias is refused and does not halt", () => {
  expect(orderDesignReason("layered")).toBe(
    "Order design is not supported; the adapter would place a plain spot order",
  );
  expect(orderDesignReason(1)).toBe(
    "Order design is not supported; the adapter would place a plain spot order",
  );
  expect(orderDesignReason(undefined, "modular")).toBe(
    "Order design alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderDesignReason(undefined, undefined, "custom")).toBe(
    "Client design alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-design floor", () => {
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
    ["design", "Order design is not supported; the adapter would place a plain spot order"],
    ["orderDesign", "Order design alias is not supported; the adapter would place a plain spot order"],
    ["clientDesign", "Client design alias is not supported; the adapter would place a plain spot order"],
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
