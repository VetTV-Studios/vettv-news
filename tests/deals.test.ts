import assert from "node:assert/strict";
import { test } from "node:test";
import { dealPriceView, formatPrice } from "../src/deals.ts";

const NOW = new Date("2026-11-30T12:00:00Z");

test("whole dollars have no trailing cents, fractions keep two places", () => {
  assert.equal(formatPrice(5), "$5");
  assert.equal(formatPrice(399.99), "$399.99");
  assert.equal(formatPrice(580), "$580");
});

test("no structured price means no price block", () => {
  assert.equal(dealPriceView({}, NOW), null);
  assert.equal(dealPriceView({ listPrice: 60 }, NOW), null);
});

test("discount percentage is computed, never typed", () => {
  assert.deepEqual(dealPriceView({ price: 40, listPrice: 60 }, NOW), {
    priceLabel: "$40",
    listLabel: "$60",
    pctOff: 33,
    ended: false,
  });
  assert.equal(dealPriceView({ price: 60, listPrice: 60 }, NOW)?.pctOff, null);
  assert.equal(dealPriceView({ price: 70, listPrice: 60 }, NOW)?.listLabel, null);
});

test("a past dealEndsAt marks the deal ended; absent or future ends do not", () => {
  assert.equal(dealPriceView({ price: 10, dealEndsAt: new Date("2026-11-29T00:00:00Z") }, NOW)?.ended, true);
  assert.equal(dealPriceView({ price: 10, dealEndsAt: new Date("2026-12-05T00:00:00Z") }, NOW)?.ended, false);
  assert.equal(dealPriceView({ price: 10 }, NOW)?.ended, false);
});
