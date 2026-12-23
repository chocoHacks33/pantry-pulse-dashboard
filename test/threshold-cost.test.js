const test = require("node:test");
const assert = require("node:assert/strict");
const { thresholdCost } = require("../lib/pantry.js");

test("Estimate cost to restore minimum quantities", () => {
  const item = { quantity: 1, restockAt: 3, unitPrice: 2.35 };
  assert.match(thresholdCost([item, { ...item, quantity: 8 }]), /4.70$/);
  assert.match(thresholdCost([{ ...item, quantity: 3 }]), /0.00$/);
});
