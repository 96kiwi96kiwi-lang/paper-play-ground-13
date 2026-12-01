import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPartialityReason } from "@/lib/orders/order-partiality";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank partiality aliases pass", () => {
  expect(orderPartialityReason()).toBeNull();
  expect(orderPartialityReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPartialityReason(null, null, null)).toBeNull();
  expect(orderPartialityReason(false, false, false)).toBeNull();
  expect(orderPartialityReason("", "  ", "")).toBeNull();
});

test("a present partiality alias is refused and does not halt", () => {
  expect(orderPartialityReason("hostile")).toBe(
    "Order partiality is not supported; the adapter would place a plain spot order",
  );
  expect(orderPartialityReason(1)).toBe(
    "Order partiality is not supported; the adapter would place a plain spot order",
  );
  expect(orderPartialityReason(undefined, "neutral")).toBe(
    "Order partiality alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPartialityReason(undefined, undefined, "custom")).toBe(
    "Client partiality alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-partiality floor", () => {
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
    ["partiality", "Order partiality is not supported; the adapter would place a plain spot order"],
    ["orderPartiality", "Order partiality alias is not supported; the adapter would place a plain spot order"],
    ["clientPartiality", "Client partiality alias is not supported; the adapter would place a plain spot order"],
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
