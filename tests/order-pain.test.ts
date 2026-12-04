import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPainReason } from "@/lib/orders/order-pain";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank pain aliases pass", () => {
  expect(orderPainReason()).toBeNull();
  expect(orderPainReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPainReason(null, null, null)).toBeNull();
  expect(orderPainReason(false, false, false)).toBeNull();
  expect(orderPainReason("", "  ", "")).toBeNull();
});

test("a present pain alias is refused and does not halt", () => {
  expect(orderPainReason("high")).toBe(
    "Order pain is not supported; the adapter would place a plain spot order",
  );
  expect(orderPainReason(1)).toBe(
    "Order pain is not supported; the adapter would place a plain spot order",
  );
  expect(orderPainReason(undefined, "low")).toBe(
    "Order pain alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPainReason(undefined, undefined, "custom")).toBe(
    "Client pain alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-pain floor", () => {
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
    ["pain", "Order pain is not supported; the adapter would place a plain spot order"],
    ["orderPain", "Order pain alias is not supported; the adapter would place a plain spot order"],
    ["clientPain", "Client pain alias is not supported; the adapter would place a plain spot order"],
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
