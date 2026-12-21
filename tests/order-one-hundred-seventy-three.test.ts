import { expect, test } from "vitest";
import { orderOneHundredSeventyThreeReason } from "@/lib/orders/order-one-hundred-seventy-three";

test("omitted, null, false, and blank one-hundred-seventy-three flags pass", () => {
  expect(orderOneHundredSeventyThreeReason(undefined)).toBeNull();
  expect(orderOneHundredSeventyThreeReason(null, null, null)).toBeNull();
  expect(orderOneHundredSeventyThreeReason(false, false, false)).toBeNull();
  expect(orderOneHundredSeventyThreeReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-seventy-three flags are refused and do not halt", () => {
  expect(orderOneHundredSeventyThreeReason(true)).toBe(
    "Order one-hundred-seventy-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyThreeReason(undefined, 1)).toBe(
    "Order one-hundred-seventy-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyThreeReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-seventy-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyThreeReason(0)).toBe(
    "Order one-hundred-seventy-three is not supported; the adapter would place a plain spot order",
  );
});
