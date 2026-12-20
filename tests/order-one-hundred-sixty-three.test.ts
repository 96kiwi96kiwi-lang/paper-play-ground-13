import { expect, test } from "vitest";
import { orderOneHundredSixtyThreeReason } from "@/lib/orders/order-one-hundred-sixty-three";

test("omitted, null, false, and blank one-hundred-sixty-three flags pass", () => {
  expect(orderOneHundredSixtyThreeReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyThreeReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyThreeReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyThreeReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-three flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyThreeReason(true)).toBe(
    "Order one-hundred-sixty-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyThreeReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyThreeReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyThreeReason(0)).toBe(
    "Order one-hundred-sixty-three is not supported; the adapter would place a plain spot order",
  );
});
