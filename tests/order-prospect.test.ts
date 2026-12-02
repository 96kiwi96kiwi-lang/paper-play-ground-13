import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderProspectReason } from "@/lib/orders/order-prospect";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank prospect aliases pass", () => {
  expect(orderProspectReason()).toBeNull();
  expect(orderProspectReason(undefined, undefined, undefined)).toBeNull();
  expect(orderProspectReason(null, null, null)).toBeNull();
  expect(orderProspectReason(false, false, false)).toBeNull();
  expect(orderProspectReason("", "  ", "")).toBeNull();
});

test("a present prospect alias is refused and does not halt", () => {
  expect(orderProspectReason("forward")).toBe(
    "Order prospect is not supported; the adapter would place a plain spot order",
  );
  expect(orderProspectReason(1)).toBe(
    "Order prospect is not supported; the adapter would place a plain spot order",
  );
  expect(orderProspectReason(undefined, "standard")).toBe(
    "Order prospect alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderProspectReason(undefined, undefined, "custom")).toBe(
    "Client prospect alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-prospect floor", () => {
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
    ["prospect", "Order prospect is not supported; the adapter would place a plain spot order"],
    ["orderProspect", "Order prospect alias is not supported; the adapter would place a plain spot order"],
    ["clientProspect", "Client prospect alias is not supported; the adapter would place a plain spot order"],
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
