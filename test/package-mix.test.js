const test = require("node:test");
const assert = require("node:assert/strict");
const { packageMix } = require("../lib/pantry.js");

test("Break down stock totals by package type", () => {
  assert.equal(packageMix([{ quantity: 1, unit: 'pack' }, { quantity: 2, unit: 'packs' }, { quantity: 1, unit: 'jar' }]), '3 packs · 1 jar');
  assert.equal(packageMix([]), 'No units');
});
