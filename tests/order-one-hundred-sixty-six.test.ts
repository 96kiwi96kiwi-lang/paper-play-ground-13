import { expect, test } from "vitest";
import { orderOneHundredSixtySixReason } from "@/lib/orders/order-one-hundred-sixty-six";

test("omitted, null, false, and blank one-hundred-sixty-six flags pass", () => {
  expect(orderOneHundredSixtySixReason(undefined)).toBeNull();
  expect(orderOneHundredSixtySixReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtySixReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtySixReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-six flags are refused and do not halt", () => {
  expect(orderOneHundredSixtySixReason(true)).toBe(
    "Order one-hundred-sixty-six is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtySixReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-six alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtySixReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-six alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtySixReason(0)).toBe(
    "Order one-hundred-sixty-six is not supported; the adapter would place a plain spot order",
  );
});
