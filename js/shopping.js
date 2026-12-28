// Shopping list maths. Pure functions: no storage, no UI.
//
// Purchases are remembered per day (bought[key][date] = quantity), so skipping a
// day that is already bought never makes other days look bought too.
const shopping = (() => {
  const sum = list => list.reduce((a, b) => a + b, 0);

  // Round up to an amount one can actually buy. Done on merged totals, never per
  // dish, so that 3.75 + 3.75 eggs becomes 8 and not 4 + 4 plus waste elsewhere.
  // `need` is the full amount when n is only the missing part: halves are for items
  // needing half in total, so nobody is told to buy 0.5 more garlic.
  function buyable(n, unit, need = n) {
    if (n < 1e-6) return 0;
    const u = unit.toLowerCase();
    let step = 1;
    if (u === 'g' || u === 'ml') step = n < 10 ? 1 : 10;
    else if (need <= 0.5) step = 0.5; // half a pineapple
    return Math.round(Math.ceil(n / step - 1e-6) * step * 1000) / 1000;
  }

  // Weights are added up in g and volumes in ml, so 300 g + 0.2 kg is one line.
  const UNITS = {
    g: ['g', 1], gr: ['g', 1], gram: ['g', 1], gam: ['g', 1], lạng: ['g', 100],
    kg: ['g', 1000], ký: ['g', 1000], kí: ['g', 1000], cân: ['g', 1000],
    ml: ['ml', 1], l: ['ml', 1000], lít: ['ml', 1000],
  };
  function toBase(ing) {
    const [unit, times] = (ing.qty !== null && UNITS[ing.unit.toLowerCase()]) || [ing.unit, 1];
    return { ...ing, unit, qty: ing.qty === null ? null : ing.qty * times };
  }
  // Back to a readable amount: 1250 g -> [1.25, 'kg'].
  function readable(n, unit) {
    if (n >= 1000 && (unit === 'g' || unit === 'ml')) return [n / 1000, unit === 'g' ? 'kg' : 'lít'];
    return [n, unit];
  }

  // Merge only when name and (converted) unit both match. Items without a quantity stay apart.
  const keyOf = i => [i.name.toLowerCase(), i.unit.toLowerCase(), i.qty === null ? 'any' : 'qty'].join('|');

  // week: [{ date, dishes: [{ dish, factor }] }] for all 7 days; factor = people eating / dish.serves.
  // Items without a quantity count as 1 per dish.
  // Returns [{ key, name, unit, noQty, dishes, needByDay, need, left }] for the days not skipped.
  function build(week, skip, bought) {
    const items = new Map();
    for (const { date, dishes } of week) {
      for (const { dish, factor } of dishes) for (const raw of dish.ingredients) {
        const ing = toBase(raw);
        const key = keyOf(ing);
        if (!items.has(key)) items.set(key, { key, name: ing.name, unit: ing.unit, noQty: ing.qty === null, dishes: new Set(), needByDay: {} });
        const item = items.get(key);
        item.needByDay[date] = (item.needByDay[date] ?? 0) + (ing.qty === null ? 1 : ing.qty * factor);
        if (!skip.includes(date)) item.dishes.add(dish.name);
      }
    }
    const list = [...items.values()].filter(i => i.dishes.size);
    for (const item of list) {
      const got = bought[item.key] ?? {};
      const need = sum(Object.keys(item.needByDay).filter(d => !skip.includes(d)).map(d => item.needByDay[d]));
      // Whatever was bought for a skipped day is reserved for that day.
      const reserved = sum(skip.map(d => Math.min(item.needByDay[d] ?? 0, got[d] ?? 0)));
      const usable = sum(Object.values(got)) - reserved;
      item.need = buyable(need, item.unit);
      // No quantity ("a bit of salt"): one purchase covers every dish.
      item.left = item.noQty ? (Object.keys(got).length ? 0 : item.need) : buyable(need - usable, item.unit, need);
    }
    return list.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  }

  // New bought[key] value after ticking (done = true) or unticking an item.
  function tick(item, skip, got = {}, done) {
    const next = {};
    if (item.noQty) return done ? { ...item.needByDay } : next;
    for (const d of skip) { // skipped days keep only what they really need
      const kept = Math.min(item.needByDay[d] ?? 0, got[d] ?? 0);
      if (kept) next[d] = kept;
    }
    if (done) {
      const days = Object.keys(item.needByDay).filter(d => !skip.includes(d));
      for (const d of days) next[d] = item.needByDay[d];
      // Rounding up leaves a bit extra: remember it so later needs can use it.
      next[days.at(-1)] += Math.max(0, sum(Object.values(got)) + item.left - sum(Object.values(next)));
    }
    return next;
  }

  return { build, tick, readable };
})();
