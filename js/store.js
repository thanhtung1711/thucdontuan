// All storage lives here. The UI must only talk to `store`, never to localStorage,
// so that cloud sync can be added later without touching the UI.
const store = (() => {
  const KEY = 'thucdontuan';
  const SAMPLE_VERSION = 2; // 1: first 6 dishes, 2: the full list

  // Kept apart from SAMPLE_VERSION, whose change would bring deleted samples back.
  const RECIPE_VERSION = 2; // unset: none, true: brief ones, 2: detailed ones

  const DEFAULT_PEOPLE = 5; // people at home, until changed in the app
  const SAMPLE_SERVES = 4;  // sample quantities are for 4 people

  // crypto.randomUUID is unavailable over plain http (phone testing on wifi).
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

  function write(data) {
    localStorage.setItem(KEY, JSON.stringify(data)); // throws when storage is full or blocked
  }

  const fromSample = d => ({
    id: newId(), name: d.name, note: '', serves: SAMPLE_SERVES,
    ingredients: d.ingredients.map(([name, qty, unit]) => ({ name, qty, unit })),
    ...SAMPLE_RECIPES[d.name],
  });

  const hash = text => [...text].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 0).toString(16);

  // Gives stored dishes their sample recipe, never touching one the user wrote or emptied.
  function updateRecipes(data) {
    const byName = new Map(Object.entries(SAMPLE_RECIPES).map(([name, r]) => [name.toLowerCase(), r]));
    const outdated = d => data.recipes ? BRIEF_RECIPES.has(hash(d.recipe ?? '')) : !d.recipe;
    for (const d of data.dishes) if (outdated(d)) Object.assign(d, byName.get(d.name.toLowerCase()));
    data.recipes = RECIPE_VERSION;
    write(data);
  }

  // Data saved by an older version gets only the newer samples, so that
  // samples the user already edited or deleted are left alone.
  function upgrade(data) {
    if (data.recipes !== RECIPE_VERSION) updateRecipes(data);
    data.people ??= DEFAULT_PEOPLE;
    for (const d of data.dishes) d.serves ??= SAMPLE_SERVES;
    if (data.samples === SAMPLE_VERSION) return data;
    const taken = new Set(data.dishes.map(d => d.name.toLowerCase()));
    data.dishes.push(...SAMPLE_DISHES.slice(6).filter(d => !taken.has(d.name.toLowerCase())).map(fromSample));
    data.samples = SAMPLE_VERSION;
    write(data);
    return data;
  }

  // Always re-read, so two open tabs do not overwrite each other with stale copies.
  function read() {
    const raw = localStorage.getItem(KEY);
    if (raw !== null) {
      let data = null;
      try { data = JSON.parse(raw); } catch { /* unreadable, handled below */ }
      if (Array.isArray(data?.dishes)) return upgrade({ plan: {}, ...data });
      localStorage.setItem(KEY + '-broken', raw); // keep unreadable data for recovery
    }
    const data = { plan: {}, dishes: SAMPLE_DISHES.map(fromSample), samples: SAMPLE_VERSION, recipes: RECIPE_VERSION, people: DEFAULT_PEOPLE };
    write(data);
    return data;
  }

  return {
    // Dish: { id, name, note, serves, ingredients: [{ name, qty: number|null, unit }],
    //   recipe?: one step per line, source?: related article }
    getDishes: () => read().dishes.sort((a, b) => a.name.localeCompare(b.name, 'vi')),
    getDish: id => read().dishes.find(d => d.id === id),

    // Adds the dish when it has no id, otherwise replaces the stored one.
    saveDish(dish) {
      const data = read();
      const i = data.dishes.findIndex(d => d.id === dish.id);
      if (i >= 0) data.dishes[i] = dish;
      else data.dishes.push({ ...dish, id: dish.id || newId() });
      write(data);
    },

    // Also removes the dish from every planned meal.
    deleteDish(id) {
      const data = read();
      data.dishes = data.dishes.filter(d => d.id !== id);
      for (const date in data.plan) data.plan[date] = data.plan[date].map(meal => meal.filter(x => x !== id));
      write(data);
    },

    // Plan: { 'YYYY-MM-DD': [breakfast, lunch, dinner] }, each meal a list of dish ids.
    getMeals: date => read().plan[date] ?? [[], [], []],

    setInMeal(date, meal, dishId, on) {
      const data = read();
      const meals = data.plan[date] ??= [[], [], []];
      meals[meal] = meals[meal].filter(x => x !== dishId);
      if (on) {
        meals[meal].push(dishId);
        // Planning a dish always puts its day (back) on the shopping list.
        for (const shop of Object.values(data.shop ?? {})) shop.skip = shop.skip.filter(d => d !== date);
      }
      write(data);
    },

    // Usual number of people at home.
    getHousehold: () => read().people,
    setHousehold(n) {
      const data = read();
      data.people = n;
      write(data);
    },

    // People eating at [breakfast, lunch, dinner]; meals not set follow the household.
    getPeople(date) {
      const data = read();
      return [0, 1, 2].map(m => data.mealPeople?.[date]?.[m] ?? data.people);
    },
    setPeople(date, meal, n) {
      const data = read();
      const set = data.mealPeople?.[date] ?? [null, null, null];
      set[meal] = n === data.people ? null : n;
      data.mealPeople = { ...data.mealPeople, [date]: set };
      write(data);
    },

    // Shopping state of the week starting on `monday`:
    // { skip: [dates the user left out], bought: { itemKey: { date: qty } }, extras: [{ id, name, done }] }
    getShop: monday => ({ skip: [], bought: {}, extras: [], ...read().shop?.[monday] }),

    // `change` receives the state above and modifies it in place.
    updateShop(monday, change) {
      const data = read();
      const shop = { skip: [], bought: {}, extras: [], ...data.shop?.[monday] };
      change(shop);
      data.shop = { ...data.shop, [monday]: shop };
      write(data);
    },
    newId,

    // Is the dish planned on `fromDate` or later?
    isPlanned: (id, fromDate) => Object.entries(read().plan)
      .some(([date, meals]) => date >= fromDate && meals.flat().includes(id)),
  };
})();
