(function exposePantryMetrics(root, factory) {
  const metrics = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = metrics;
  }

  if (root) {
    root.PantryMetrics = metrics;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function createPantryMetrics() {
  function getItemValue(item) {
    return Number((item.quantity * item.unitPrice).toFixed(2));
  }

  function getInventorySummary(items) {
    const categories = new Set();
    let totalUnits = 0;
    let totalValue = 0;

    for (const item of items) {
      categories.add(item.category);
      totalUnits += item.quantity;
      totalValue += getItemValue(item);
    }

    return {
      totalItems: items.length,
      totalUnits,
      totalValue: Number(totalValue.toFixed(2)),
      categoryCount: categories.size,
    };
  }

  function packageMix(items) {
    const totals = new Map();
    for (const { quantity, unit } of items) {
      if (quantity <= 0) continue;
      const key = unit.trim().toLowerCase().replace(/s$/, '');
      totals.set(key, (totals.get(key) || 0) + quantity);
    }
    return [...totals].map(([unit, count]) => count + ' ' + unit + (count === 1 ? '' : 's')).join(' · ') || 'No units';
  }

  function formatCurrency(amount, currency = "SGD") {
    return new Intl.NumberFormat("en-SG", {
      style: "currency",
      currency,
    }).format(amount);
  }

  return {
    packageMix,
    formatCurrency,
    getInventorySummary,
    getItemValue,
  };
});

