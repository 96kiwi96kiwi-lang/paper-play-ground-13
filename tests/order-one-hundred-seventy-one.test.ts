import { expect, test } from "vitest";
import { orderOneHundredSeventyOneReason } from "@/lib/orders/order-one-hundred-seventy-one";

test("omitted, null, false, and blank one-hundred-seventy-one flags pass", () => {
  expect(orderOneHundredSeventyOneReason(undefined)).toBeNull();
  expect(orderOneHundredSeventyOneReason(null, null, null)).toBeNull();
  expect(orderOneHundredSeventyOneReason(false, false, false)).toBeNull();
  expect(orderOneHundredSeventyOneReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-seventy-one flags are refused and do not halt", () => {
  expect(orderOneHundredSeventyOneReason(true)).toBe(
    "Order one-hundred-seventy-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyOneReason(undefined, 1)).toBe(
    "Order one-hundred-seventy-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyOneReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-seventy-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyOneReason(0)).toBe(
    "Order one-hundred-seventy-one is not supported; the adapter would place a plain spot order",
  );
});
