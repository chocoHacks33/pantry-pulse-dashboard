const test = require("node:test");
const assert = require("node:assert/strict");
const { singleStaples } = require("../lib/pantry.js");

test("Count categories supported by one stocked staple", () => {
  const item = { quantity: 2, category: 'Grains' };
  assert.equal(singleStaples([item, { ...item, quantity: 0 }]), 'With just one stocked staple · 1');
  assert.equal(singleStaples([item, item]), 'With just one stocked staple · 0');
});
