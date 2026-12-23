const test = require("node:test");
const assert = require("node:assert/strict");
const { stockLeader } = require("../lib/pantry.js");

test("Highlight the largest replacement expense", () => {
  const item = { name: 'Rice', quantity: 3, unitPrice: 4 };
  assert.match(stockLeader([item, { name: 'Oil', quantity: 1, unitPrice: 10 }]), /Rice .*12.00/);
  assert.equal(stockLeader([]), 'No stock');
});
