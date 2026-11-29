import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderProcedureReason } from "@/lib/orders/order-procedure";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank procedure aliases pass", () => {
  expect(orderProcedureReason()).toBeNull();
  expect(orderProcedureReason(undefined, undefined, undefined)).toBeNull();
  expect(orderProcedureReason(null, null, null)).toBeNull();
  expect(orderProcedureReason(false, false, false)).toBeNull();
  expect(orderProcedureReason("", "  ", "")).toBeNull();
});

test("a present procedure alias is refused and does not halt", () => {
  expect(orderProcedureReason("post-only")).toBe(
    "Order procedure is not supported; the adapter would place a plain spot order",
  );
  expect(orderProcedureReason(1)).toBe(
    "Order procedure is not supported; the adapter would place a plain spot order",
  );
  expect(orderProcedureReason(undefined, "reduce-only")).toBe(
    "Order procedure alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderProcedureReason(undefined, undefined, "custom")).toBe(
    "Client procedure alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-procedure floor", () => {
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
    ["procedure", "Order procedure is not supported; the adapter would place a plain spot order"],
    ["orderProcedure", "Order procedure alias is not supported; the adapter would place a plain spot order"],
    ["clientProcedure", "Client procedure alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "post-only",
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
