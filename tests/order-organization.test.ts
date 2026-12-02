import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOrganizationReason } from "@/lib/orders/order-organization";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank organization aliases pass", () => {
  expect(orderOrganizationReason()).toBeNull();
  expect(orderOrganizationReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOrganizationReason(null, null, null)).toBeNull();
  expect(orderOrganizationReason(false, false, false)).toBeNull();
  expect(orderOrganizationReason("", "  ", "")).toBeNull();
});

test("a present organization alias is refused and does not halt", () => {
  expect(orderOrganizationReason("hierarchical")).toBe(
    "Order organization is not supported; the adapter would place a plain spot order",
  );
  expect(orderOrganizationReason(1)).toBe(
    "Order organization is not supported; the adapter would place a plain spot order",
  );
  expect(orderOrganizationReason(undefined, "balanced")).toBe(
    "Order organization alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOrganizationReason(undefined, undefined, "custom")).toBe(
    "Client organization alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-organization floor", () => {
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
    ["organization", "Order organization is not supported; the adapter would place a plain spot order"],
    ["orderOrganization", "Order organization alias is not supported; the adapter would place a plain spot order"],
    ["clientOrganization", "Client organization alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "hierarchical",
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
