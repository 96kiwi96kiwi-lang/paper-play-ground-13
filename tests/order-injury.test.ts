import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderInjuryReason } from "@/lib/orders/order-injury";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank injury aliases pass", () => {
  expect(orderInjuryReason()).toBeNull();
  expect(orderInjuryReason(undefined, undefined, undefined)).toBeNull();
  expect(orderInjuryReason(null, null, null)).toBeNull();
  expect(orderInjuryReason(false, false, false)).toBeNull();
  expect(orderInjuryReason("", "  ", "")).toBeNull();
});

test("a present injury alias is refused and does not halt", () => {
  expect(orderInjuryReason("high")).toBe(
    "Order injury is not supported; the adapter would place a plain spot order",
  );
  expect(orderInjuryReason(1)).toBe(
    "Order injury is not supported; the adapter would place a plain spot order",
  );
  expect(orderInjuryReason(undefined, "low")).toBe(
    "Order injury alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderInjuryReason(undefined, undefined, "custom")).toBe(
    "Client injury alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-injury floor", () => {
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
    ["injury", "Order injury is not supported; the adapter would place a plain spot order"],
    ["orderInjury", "Order injury alias is not supported; the adapter would place a plain spot order"],
    ["clientInjury", "Client injury alias is not supported; the adapter would place a plain spot order"],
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
