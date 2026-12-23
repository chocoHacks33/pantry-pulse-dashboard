const test = require("node:test");
const assert = require("node:assert/strict");
const { pastDateStock } = require("../lib/pantry.js");

test("Count stocked items past their listed expiry", () => {
  const item = { quantity: 3, expires: '2000-01-01' };
  assert.equal(pastDateStock([item, { ...item, quantity: 0 }, { ...item, expires: '2999-01-01' }]), 'Past listed date · 1');
  assert.equal(pastDateStock([]), 'Past listed date · 0');
});
