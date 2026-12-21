import { expect, test } from "vitest";
import { orderOneHundredSeventyReason } from "@/lib/orders/order-one-hundred-seventy";

test("omitted, null, false, and blank one-hundred-seventy flags pass", () => {
  expect(orderOneHundredSeventyReason(undefined)).toBeNull();
  expect(orderOneHundredSeventyReason(null, null, null)).toBeNull();
  expect(orderOneHundredSeventyReason(false, false, false)).toBeNull();
  expect(orderOneHundredSeventyReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-seventy flags are refused and do not halt", () => {
  expect(orderOneHundredSeventyReason(true)).toBe(
    "Order one-hundred-seventy is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyReason(undefined, 1)).toBe(
    "Order one-hundred-seventy alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-seventy alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyReason(0)).toBe(
    "Order one-hundred-seventy is not supported; the adapter would place a plain spot order",
  );
});
