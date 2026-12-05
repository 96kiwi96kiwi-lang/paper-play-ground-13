import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAbsenceReason } from "@/lib/orders/order-absence";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank absence aliases pass", () => {
  expect(orderAbsenceReason()).toBeNull();
  expect(orderAbsenceReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAbsenceReason(null, null, null)).toBeNull();
  expect(orderAbsenceReason(false, false, false)).toBeNull();
  expect(orderAbsenceReason("", "  ", "")).toBeNull();
});

test("a present absence alias is refused and does not halt", () => {
  expect(orderAbsenceReason("high")).toBe(
    "Order absence is not supported; the adapter would place a plain spot order",
  );
  expect(orderAbsenceReason(1)).toBe(
    "Order absence is not supported; the adapter would place a plain spot order",
  );
  expect(orderAbsenceReason(undefined, "low")).toBe(
    "Order absence alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAbsenceReason(undefined, undefined, "custom")).toBe(
    "Client absence alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-absence floor", () => {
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
    ["absence", "Order absence is not supported; the adapter would place a plain spot order"],
    ["orderAbsence", "Order absence alias is not supported; the adapter would place a plain spot order"],
    ["clientAbsence", "Client absence alias is not supported; the adapter would place a plain spot order"],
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
