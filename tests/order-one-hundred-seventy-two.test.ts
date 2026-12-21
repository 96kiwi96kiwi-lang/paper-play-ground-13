import { expect, test } from "vitest";
import { orderOneHundredSeventyTwoReason } from "@/lib/orders/order-one-hundred-seventy-two";

test("omitted, null, false, and blank one-hundred-seventy-two flags pass", () => {
  expect(orderOneHundredSeventyTwoReason(undefined)).toBeNull();
  expect(orderOneHundredSeventyTwoReason(null, null, null)).toBeNull();
  expect(orderOneHundredSeventyTwoReason(false, false, false)).toBeNull();
  expect(orderOneHundredSeventyTwoReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-seventy-two flags are refused and do not halt", () => {
  expect(orderOneHundredSeventyTwoReason(true)).toBe(
    "Order one-hundred-seventy-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyTwoReason(undefined, 1)).toBe(
    "Order one-hundred-seventy-two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyTwoReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-seventy-two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyTwoReason(0)).toBe(
    "Order one-hundred-seventy-two is not supported; the adapter would place a plain spot order",
  );
});
