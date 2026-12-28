// UI. Screens are chosen by the URL hash, so the phone's back button works.
// Never give an element the same id as a screen hash: the browser would scroll to it.
const app = document.getElementById('app');
const $ = sel => app.querySelector(sel);

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tidy = s => s.normalize('NFC').trim().replace(/\s+/g, ' ');
// Accent-insensitive form for searching: "Đậu" -> "dau".
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

/* ---------- Quantities ---------- */

// Digits plus one decimal separator (comma or dot).
const cleanQty = v => v.replace(/[^\d.,]/g, '')
  .replace(/^(\d*[.,]?)(.*)$/, (_, head, rest) => head + rest.replace(/[.,]/g, ''));

// "0,5" -> 0.5; "1.500" -> 1500 (Vietnamese thousands dot); empty -> null.
function parseQty(v) {
  if (/^[1-9]\d{0,2}\.\d{3}$/.test(v)) return Number(v.replace('.', ''));
  const n = parseFloat(v.replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}
const showQty = q => q === null ? '' : String(q).replace('.', ',');

/* ---------- Shared layout ---------- */

const TABS = [['#week', 'Thực đơn'], ['#shop', 'Đi chợ'], ['#dishes', 'Kho món']];
const nav = current => `<nav>${TABS.map(([hash, label]) =>
  `<a href="${hash}" ${hash === current ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;

// "− 5 người +". Buttons carry data-step plus the given attributes.
const stepper = (n, label, attrs = '') => `<div class="stepper" role="group" aria-label="${label}">
  <button type="button" data-step="-1" ${attrs} aria-label="Bớt người" ${n <= 1 ? 'disabled' : ''}>−</button>
  <span aria-live="polite">${n} người</span>
  <button type="button" data-step="1" ${attrs} aria-label="Thêm người" ${n >= 99 ? 'disabled' : ''}>+</button></div>`;

function trySave(action) {
  try { action(); return true; } catch (err) { console.error(err); return false; }
}
const SAVE_FAILED = 'Không lưu được trên máy này. Bộ nhớ trình duyệt có thể đã đầy hoặc bị chặn.';

// Every typed word must start some word of the dish name or its ingredients,
// so "ga" finds "Gà luộc" but not "Ngao hấp".
function matches(dish, query) {
  const words = plain([dish.name, ...dish.ingredients.map(i => i.name)].join(' ')).split(/\s+/);
  return plain(tidy(query)).split(' ').every(q => words.some(w => w.startsWith(q)));
}

/* ---------- Contacts-style dish list (dish library and picker) ---------- */

// Section letter. A/Ă/Â share one section, but Đ stays apart from D.
function letterOf(name) {
  const c = name.normalize('NFD')[0].toUpperCase();
  return /[A-ZĐ]/.test(c) ? c : '#';
}

const searchBox = value => `<div class="search"><input type="search" placeholder="Tìm món hoặc nguyên liệu"
  aria-label="Tìm món hoặc nguyên liệu" autocomplete="off" value="${esc(value)}"></div>`;

// Fills `box` with dishes (already sorted) grouped by letter, plus the letter rail.
function fillDishList(box, dishes, rowHtml, emptyText) {
  const groups = new Map();
  for (const d of dishes) {
    const l = letterOf(d.name);
    if (!groups.has(l)) groups.set(l, []);
    groups.get(l).push(d);
  }
  const letters = [...groups.keys()];
  box.innerHTML = letters.map(l => `<section data-letter="${l}"><h2 class="letter">${l}</h2>
    ${groups.get(l).map(rowHtml).join('')}</section>`).join('') || `<p class="empty">${emptyText}</p>`;
  if (letters.length < 2) return;

  // Tap a letter, or slide a finger along the rail, to jump.
  const rail = document.createElement('div');
  rail.className = 'rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = letters.map(l => `<span>${l}</span>`).join('') + '<b class="bubble" hidden></b>';
  const bubble = rail.lastElementChild;
  const jump = e => {
    const first = rail.firstElementChild.getBoundingClientRect();
    const i = Math.floor((e.clientY - first.top) / first.height);
    const l = letters[Math.max(0, Math.min(letters.length - 1, i))];
    bubble.textContent = l;
    bubble.hidden = false;
    box.querySelector(`[data-letter="${l}"]`).scrollIntoView();
  };
  rail.onpointerdown = e => { e.preventDefault(); rail.setPointerCapture(e.pointerId); jump(e); };
  rail.onpointermove = e => { if (rail.hasPointerCapture(e.pointerId)) jump(e); };
  rail.onpointerup = rail.onpointercancel = () => { bubble.hidden = true; };
  box.append(rail);
}
const dishText = d => `<span><b>${esc(d.name)}</b><small>${esc(d.ingredients.map(i => i.name).join(', '))}</small></span>`;

/* ---------- Week plan ---------- */

const MEALS = ['Sáng', 'Trưa', 'Tối'];
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const DAY_NAMES = ['Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy', 'Chủ nhật'];

// Dates are local 'YYYY-MM-DD' strings (toISOString would shift them to UTC).
const toKey = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const today = () => toKey(new Date());
function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return toKey(new Date(y, m - 1, d + n));
}
function weekday(key) { // Monday = 0
  const [y, m, d] = key.split('-').map(Number);
  return (new Date(y, m - 1, d).getDay() + 6) % 7;
}
const showDate = key => key.split('-').slice(1).reverse().map(Number).join('/');
const dayTitle = key => `${DAY_NAMES[weekday(key)]} ${showDate(key)}`;

let day = today(); // the day being viewed; its week is shared with the shopping list

const weekOf = key => DAYS.map((_, i) => addDays(key, i - weekday(key)));
const weekBar = week => `<div class="weekbar"><button data-go="${addDays(day, -7)}" aria-label="Tuần trước">‹</button>
  <span>${showDate(week[0])} – ${showDate(week[6])}</span>
  <button data-go="${addDays(day, 7)}" aria-label="Tuần sau">›</button></div>`;

function renderWeek() {
  const week = weekOf(day);
  const dishes = new Map(store.getDishes().map(d => [d.id, d]));
  const meals = store.getMeals(day), people = store.getPeople(day), household = store.getHousehold();
  app.innerHTML = `<header class="top"><h1>Thực đơn tuần</h1></header>
    <div class="household"><span>Nhà mình thường ăn</span>${stepper(household, 'Số người ăn thường ngày', 'data-household')}</div>
    ${weekBar(week)}
    <div class="days">${week.map((d, i) => `<button data-go="${d}" class="${d === today() ? 'today' : ''}"
      aria-pressed="${d === day}" aria-label="${dayTitle(d)}">${DAYS[i]}<b>${Number(d.slice(8))}</b></button>`).join('')}</div>
    <main><h2 class="daytitle">${dayTitle(day)}${day === today() ? ' (hôm nay)' : ''}</h2>
      ${meals.map((ids, m) => `<section class="meal"><div class="mealhead"><h3>${MEALS[m]}</h3>
        ${ids.some(id => dishes.has(id)) ? stepper(people[m], `Số người ăn bữa ${MEALS[m].toLowerCase()}`, `data-meal="${m}"`) : ''}</div>
        ${ids.filter(id => dishes.has(id)).map(id => `<div class="row"><span>${esc(dishes.get(id).name)}</span>
          <button class="x" data-meal="${m}" data-remove="${esc(id)}" aria-label="Bỏ ${esc(dishes.get(id).name)}">×</button></div>`).join('')}
        <button class="link add" data-pick="${m}">+ Thêm món</button></section>`).join('')}</main>
    <div class="bottom">${nav('#week')}</div>`;
  app.querySelectorAll('[data-go]').forEach(b => { b.onclick = () => {
    const direction = Math.sign(b.dataset.go.localeCompare(day));
    day = b.dataset.go;
    renderWeek();
    if (direction) motion.enter(app, direction);
  }; });
  const save = action => { if (!trySave(action)) alert(SAVE_FAILED); renderWeek(); };
  $('.household').onclick = e => {
    const step = Number(e.target.closest('button')?.dataset.step);
    if (!step) return;
    save(() => store.setHousehold(household + step));
    motion.pop($('.household .stepper span'));
  };
  $('main').onclick = e => {
    const { pick, meal, step, remove } = e.target.closest('button')?.dataset ?? {};
    if (pick) location.hash = `#pick/${day}/${pick}`;
    else if (step) {
      save(() => store.setPeople(day, Number(meal), people[meal] + Number(step)));
      motion.pop(app.querySelectorAll('.meal')[meal].querySelector('.stepper span'));
    } else if (remove) {
      const row = e.target.closest('.row');
      if (!trySave(() => store.setInMeal(day, Number(meal), remove, false))) { alert(SAVE_FAILED); return; }
      // Skip the refresh if the screen was already replaced meanwhile.
      motion.fold(row).then(() => { if (row.isConnected) renderWeek(); });
    }
  };
}

// Choose dishes for one meal. Each tap is saved at once; "Xong" only goes back.
function renderPicker(date, meal) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || !MEALS[meal]) { location.replace('#week'); return; }
  day = date;
  const dishes = store.getDishes();
  let query = '';
  app.innerHTML = `<header class="top"><div><h1>Chọn món</h1><p class="small">Bữa ${MEALS[meal].toLowerCase()}, ${dayTitle(date)}</p></div></header>
    <main>${searchBox('')}<div id="list"></div></main>
    <div class="bottom"><div class="foot"><button class="main" id="done">Xong</button></div></div>`;
  const renderList = () => {
    const chosen = store.getMeals(date)[meal];
    fillDishList($('#list'), dishes.filter(d => matches(d, query)), d => {
      const on = chosen.includes(d.id);
      return `<button class="dish pick" role="checkbox" aria-checked="${on}" data-id="${esc(d.id)}">
        <i class="box">${on ? '✓' : ''}</i>${dishText(d)}</button>`;
    }, `${dishes.length ? 'Không tìm thấy món nào.' : 'Kho chưa có món nào.'} Thêm món mới ở mục Kho món.`);
  };
  renderList();
  $('input').oninput = e => { query = e.target.value; renderList(); scrollTo(0, 0); };
  $('#list').onclick = e => {
    const b = e.target.closest('[data-id]');
    if (!b) return;
    const on = b.getAttribute('aria-checked') !== 'true';
    if (!trySave(() => store.setInMeal(date, meal, b.dataset.id, on))) { alert(SAVE_FAILED); return; }
    b.setAttribute('aria-checked', on);
    b.firstElementChild.textContent = on ? '✓' : '';
    motion.pop(b.firstElementChild);
  };
  $('#done').onclick = () => { location.replace('#week'); };
}

/* ---------- Shopping list ---------- */

let rangeOpen = false; // is the day chooser unfolded?

function renderShop() {
  const week = weekOf(day), monday = week[0];
  const dishes = new Map(store.getDishes().map(d => [d.id, d]));
  const planned = week.map(date => {
    const people = store.getPeople(date);
    return { date, dishes: store.getMeals(date).flatMap((ids, m) => ids.filter(id => dishes.has(id))
      .map(id => ({ dish: dishes.get(id), factor: people[m] / dishes.get(id).serves }))) };
  });
  app.innerHTML = `<header class="top"><h1>Đi chợ</h1><p id="count" aria-live="polite"></p></header>
    <button class="range" aria-expanded="${rangeOpen}" aria-controls="days"><span>Mua cho: <b></b></span><i>▾</i></button>
    <div id="days" ${rangeOpen ? '' : 'hidden'}>${weekBar(week)}
    <p class="small hint">Ngày đã lên món được chọn sẵn. Bấm để bỏ bớt.</p>
    <div class="days toggles">${week.map((d, i) =>
      `<button data-day="${d}" ${planned[i].dishes.length ? '' : 'disabled'} aria-label="${dayTitle(d)}">${DAYS[i]}<b>${Number(d.slice(8))}</b></button>`).join('')}</div></div>
    <main id="buylist"></main>
    <div class="bottom"><form class="foot extra"><input placeholder="Thêm đồ khác: sữa, giấy ăn…" aria-label="Thêm đồ ngoài thực đơn" autocomplete="off" enterkeyhint="done">
      <button class="main">Thêm</button></form>${nav('#shop')}</div>`;

  let items, state;
  const amount = (n, item) => {
    const [qty, unit] = shopping.readable(n, item.unit);
    return `${showQty(qty)} ${esc(unit)}`.trim();
  };
  const row = (attrs, done, name, note, qty) => `<button class="buy" role="checkbox" aria-checked="${done}" ${attrs}>
    <i class="box">${done ? '✓' : ''}</i><span class="name"><b>${esc(name)}</b>${note ? `<small>${note}</small>` : ''}</span>
    <span class="qty">${qty}</span></button>`;
  const itemRow = item => {
    const partly = !item.noQty && item.left > 0 && item.left < item.need;
    const note = (partly ? `Cần ${amount(item.need, item)}, đã có ${amount(Math.round((item.need - item.left) * 1000) / 1000, item)}. ` : '')
      + esc([...item.dishes].join(', '));
    const qty = item.noQty ? esc(item.unit) : partly ? `mua thêm ${amount(item.left, item)}` : amount(item.need, item);
    return row(`data-key="${esc(item.key)}"`, !item.left, item.name, note, qty);
  };
  const extraRow = x => `<div class="extrarow">${row(`data-extra="${esc(x.id)}"`, x.done, x.name, '', '')}
    <button class="x" data-remove="${esc(x.id)}" aria-label="Xoá ${esc(x.name)}">×</button></div>`;

  const update = () => {
    state = store.getShop(monday);
    items = shopping.build(planned, state.skip, state.bought);
    const extras = done => state.extras.filter(x => x.done === done).map(extraRow).join('');
    const todo = items.filter(i => i.left).map(itemRow).join(''), todoExtras = extras(false);
    const bought = items.filter(i => !i.left).map(itemRow).join('') + extras(true);
    const total = items.length + state.extras.length;
    const doneCount = items.filter(i => !i.left).length + state.extras.filter(x => x.done).length;
    const filled = planned.filter(p => p.dishes.length).map(p => p.date);
    const picked = filled.filter(d => !state.skip.includes(d));
    const span = `${showDate(week[0])} – ${showDate(week[6])}`;
    $('.range b').textContent = picked.length === 7 ? `cả tuần ${span}`
      : picked.length ? `${picked.map(d => DAYS[weekday(d)]).join(', ')} (${span})` : `${filled.length ? 'chưa chọn ngày nào' : 'chưa lên món'} (tuần ${span})`;
    $('#count').textContent = total ? `Đã mua ${doneCount}/${total}` : '';
    app.querySelectorAll('[data-day]').forEach(b => b.setAttribute('aria-pressed', !b.disabled && !state.skip.includes(b.dataset.day)));
    $('#buylist').innerHTML = todo
      + (todoExtras ? `<h2 class="sep">Đồ khác</h2>${todoExtras}` : '')
      + (total && doneCount === total ? '<p class="empty">Đã mua đủ hết rồi.</p>' : '')
      + (bought ? `<h2 class="sep">Đã mua</h2>${bought}` : '')
      || `<p class="empty">${filled.length && !picked.length ? 'Bạn chưa chọn ngày nào để mua.'
        : 'Chưa có gì để mua. Lên món ở mục Thực đơn, nguyên liệu sẽ tự hiện ở đây.'}</p>`;
  };
  const rowKey = el => el.dataset.key ?? el.querySelector('[data-extra]')?.dataset.extra ?? el.textContent;
  const change = fn => {
    const ok = trySave(() => store.updateShop(monday, fn));
    if (!ok) alert(SAVE_FAILED);
    motion.reorder($('#buylist'), rowKey, update);
    return ok;
  };
  update();

  app.querySelectorAll('[data-go]').forEach(b => { b.onclick = () => {
    const direction = Math.sign(b.dataset.go.localeCompare(day));
    day = b.dataset.go;
    renderShop();
    motion.enter(app, direction);
  }; });
  $('.range').onclick = () => {
    rangeOpen = !rangeOpen;
    const days = $('#days');
    if (rangeOpen) { days.hidden = false; motion.unfold(days); }
    else motion.fold(days).then(() => { days.hidden = !rangeOpen; });
    $('.range').setAttribute('aria-expanded', rangeOpen);
  };
  $('.toggles').onclick = e => {
    const d = e.target.closest('[data-day]')?.dataset.day;
    if (d) change(s => { s.skip = s.skip.includes(d) ? s.skip.filter(x => x !== d) : [...s.skip, d]; });
  };
  $('#buylist').onclick = e => {
    const { key, extra, remove } = e.target.closest('button')?.dataset ?? {};
    if (key) {
      const item = items.find(i => i.key === key);
      change(s => { s.bought[key] = shopping.tick(item, s.skip, s.bought[key], item.left > 0); });
      motion.pop([...app.querySelectorAll('[data-key]')].find(b => b.dataset.key === key)?.querySelector('.box'));
    } else if (extra) {
      change(s => { const x = s.extras.find(x => x.id === extra); if (x) x.done = !x.done; });
      motion.pop($(`[data-extra="${extra}"] .box`));
    } else if (remove) change(s => { s.extras = s.extras.filter(x => x.id !== remove); });
  };
  $('.extra').onsubmit = e => {
    e.preventDefault();
    const input = $('.extra input'), name = tidy(input.value), id = store.newId();
    if (!name || !change(s => { s.extras.push({ id, name, done: false }); })) return;
    input.value = '';
    $(`[data-extra="${id}"]`).scrollIntoView({ block: 'center' });
  };
}

/* ---------- Dish list ---------- */

let search = '';

function renderDishes() {
  app.innerHTML = `<header class="top"><h1>Kho món</h1></header>
    <main>${searchBox(search)}<div id="list"></div></main>
    <div class="bottom"><div class="foot"><button class="main" id="new">Thêm món mới</button></div>${nav('#dishes')}</div>`;
  const dishes = store.getDishes();
  const renderList = () => {
    const found = dishes.filter(d => matches(d, search));
    fillDishList($('#list'), found, d => `<button class="dish" data-id="${esc(d.id)}">${dishText(d)}</button>`,
      dishes.length ? 'Không tìm thấy món nào.' : 'Kho chưa có món nào. Bấm “Thêm món mới” để bắt đầu.');
  };
  renderList();
  $('input').oninput = e => { search = e.target.value; renderList(); scrollTo(0, 0); };
  $('#list').onclick = e => {
    const b = e.target.closest('[data-id]');
    if (b) location.hash = '#dish/' + b.dataset.id;
  };
  $('#new').onclick = () => { location.hash = '#dish/new'; };
}

/* ---------- One dish: ingredients and recipe ---------- */

// "Ướp thịt: Trộn…" shows its name in bold. Seasonings and tips are not numbered steps.
function stepHtml(line) {
  const [, name, text] = line.match(/^([^:.]{2,40}):\s+(.+)$/) ?? [];
  const aside = /^(Gia vị|Mẹo)/.test(name ?? '');
  return `<li${aside ? ' class="aside"' : ''}>${name ? `<b>${esc(name)}</b>${esc(text)}` : esc(line)}</li>`;
}

function renderDish(id) {
  const dish = store.getDish(id);
  if (!dish) { location.replace('#dishes'); return; }
  const steps = (dish.recipe ?? '').split('\n').filter(Boolean);
  app.innerHTML = `<header class="top view"><button class="back" id="back" aria-label="Về kho món">‹</button><h1>${esc(dish.name)}</h1></header>
    <main>
      <h2 class="part">Nguyên liệu <small>cho ${dish.serves} người</small></h2>
      ${dish.ingredients.map(i => `<div class="row"><span>${esc(i.name)}</span>
        <span class="qty">${esc(`${showQty(i.qty)} ${i.unit}`.trim())}</span></div>`).join('') || '<p class="small">Chưa có nguyên liệu.</p>'}
      <h2 class="part">Cách nấu</h2>
      ${steps.length ? `<ol class="steps">${steps.map(stepHtml).join('')}</ol>
        <p class="small measures">1 thìa canh khoảng 15 ml, 1 thìa cà phê khoảng 5 ml, 1 bát khoảng 250 ml.</p>`
        : '<p class="small">Chưa có cách nấu. Bấm “Sửa món” để ghi cách nhà mình hay làm.</p>'}
      ${dish.note ? `<h2 class="part">Ghi chú</h2><p>${esc(dish.note)}</p>` : ''}
      ${steps.length && /^https:/.test(dish.source) ? `<p class="small source">Xem thêm:
        <a href="${esc(dish.source)}" target="_blank" rel="noopener noreferrer">${esc(new URL(dish.source).hostname.replace(/^www\./, ''))}</a></p>` : ''}
    </main>
    <div class="bottom"><div class="foot"><button class="main" id="edit">Sửa món</button></div>${nav('#dishes')}</div>`;
  $('#back').onclick = () => { location.hash = '#dishes'; };
  // Replaces this screen, as the form comes back here: no duplicates for the back button.
  $('#edit').onclick = () => { location.replace('#edit/' + id); };
}

/* ---------- Dish form ---------- */

// One step per line (the form shows them a blank line apart), without the numbers or dashes people may type themselves.
const tidySteps = text => text.split('\n').map(l => tidy(l).replace(/^(\d+[.)]|[-•])\s+/, '')).filter(Boolean).join('\n');

let dirty = false; // the open form has unsaved changes

const ingredientRow = (i = { name: '', qty: null, unit: '' }) => `<div class="ing">
  <input name="ing" value="${esc(i.name)}" aria-label="Tên nguyên liệu" autocomplete="off" enterkeyhint="next">
  <input name="qty" value="${showQty(i.qty)}" aria-label="Số lượng" inputmode="decimal" autocomplete="off" enterkeyhint="next">
  <input name="unit" value="${esc(i.unit)}" aria-label="Đơn vị" autocomplete="off" autocapitalize="off" enterkeyhint="next">
  <button type="button" class="x" aria-label="Xoá nguyên liệu">×</button></div>`;

function renderForm(id) {
  const dish = id === 'new' ? { name: '', note: '', serves: store.getHousehold(), ingredients: [] } : store.getDish(id);
  if (!dish) { location.replace('#dishes'); return; }

  app.innerHTML = `<header class="top"><h1>${dish.id ? 'Sửa món' : 'Thêm món'}</h1><button class="link" id="cancel">Huỷ</button></header>
    <main><form id="form" novalidate>
      <div class="field"><label for="name">Tên món</label><input id="name" value="${esc(dish.name)}" autocomplete="off" enterkeyhint="next"></div>
      <div class="field serves"><span class="lab">Nguyên liệu này cho</span><div id="serves"></div></div>
      <div class="field"><span class="lab">Nguyên liệu</span>
        <div class="ing head" aria-hidden="true"><span>Tên</span><span>Số lượng</span><span>Đơn vị</span></div>
        <div id="rows">${dish.ingredients.map(ingredientRow).join('') || ingredientRow()}</div>
        <button type="button" class="link" id="add">+ Thêm nguyên liệu</button></div>
      <div class="field"><label for="recipe">Cách nấu</label><p class="small" id="recipehint">Mỗi bước một dòng, ví dụ “Ướp thịt: để 30 phút”. Sửa thoải mái theo khẩu vị nhà mình.</p>
        <textarea id="recipe" rows="4" aria-describedby="recipehint">${esc((dish.recipe ?? '').replace(/\n/g, '\n\n'))}</textarea></div>
      <div class="field"><label for="note">Ghi chú</label><input id="note" value="${esc(dish.note)}" placeholder="Không bắt buộc" autocomplete="off"></div>
      ${dish.id ? '<button type="button" class="link danger" id="delete">Xoá món này</button>' : ''}
    </form></main>
    <div class="bottom"><div class="foot"><p class="error" role="alert"></p><button class="main" form="form">Lưu món</button></div></div>`;

  const form = $('#form'), rows = $('#rows');
  const home = dish.id ? '#dish/' + dish.id : '#dishes';
  const leave = (to = home) => { dirty = false; location.replace(to); };
  const fail = (msg, input) => { $('.error').textContent = msg; input?.focus(); motion.shake($('.error')); };
  const attempt = (action, to) => {
    if (trySave(action)) leave(to);
    else fail(SAVE_FAILED);
  };

  // The recipe box grows with its text, so the page scrolls instead of the box.
  const recipe = $('#recipe');
  const fit = () => { recipe.style.height = 'auto'; recipe.style.height = `${recipe.scrollHeight + 2}px`; };
  recipe.oninput = fit;
  new ResizeObserver(fit).observe(form); // also when the phone is turned
  fit();

  let serves = dish.serves;
  const showServes = () => { $('#serves').innerHTML = stepper(serves, 'Nguyên liệu này cho mấy người'); };
  showServes();
  $('#serves').onclick = e => {
    const step = Number(e.target.closest('button')?.dataset.step);
    if (!step) return;
    serves += step;
    dirty = true;
    showServes();
    motion.pop($('#serves .stepper span'));
  };
  form.oninput = e => {
    dirty = true;
    $('.error').textContent = '';
    if (e.target.name === 'qty') {
      const v = cleanQty(e.target.value);
      if (v !== e.target.value) e.target.value = v;
    }
  };
  // Enter moves to the next box instead of saving a half-filled form.
  form.onkeydown = e => {
    if (e.key !== 'Enter' || e.isComposing || e.target.tagName !== 'INPUT' || e.target.id === 'note') return;
    e.preventDefault();
    const inputs = [...form.querySelectorAll('input')];
    inputs[inputs.indexOf(e.target) + 1].focus();
  };
  $('#add').onclick = () => {
    rows.insertAdjacentHTML('beforeend', ingredientRow());
    motion.unfold(rows.lastElementChild);
    rows.lastElementChild.querySelector('input').focus();
  };
  rows.onclick = e => {
    if (!e.target.closest('.x')) return;
    e.target.closest('.ing').remove();
    dirty = true;
  };
  $('#cancel').onclick = () => { location.replace(home); };
  if (dish.id) $('#delete').onclick = () => {
    const question = store.isPlanned(dish.id, today())
      ? `Món “${dish.name}” đang có trong thực đơn. Xoá khỏi kho và bỏ luôn khỏi thực đơn?`
      : `Xoá món “${dish.name}”?`;
    if (confirm(question)) attempt(() => store.deleteDish(dish.id), '#dishes');
  };

  form.onsubmit = e => {
    e.preventDefault();
    const name = tidy($('#name').value);
    if (!name) return fail('Bạn chưa nhập tên món.', $('#name'));
    if (store.getDishes().some(d => d.id !== dish.id && d.name.toLowerCase() === name.toLowerCase()))
      return fail('Trong kho đã có món tên này.', $('#name'));

    const ingredients = [];
    for (const row of rows.children) {
      const [ing, qty, unit] = row.querySelectorAll('input');
      const item = { name: tidy(ing.value), qty: parseQty(qty.value), unit: tidy(unit.value) };
      if (!item.name) {
        if (item.qty === null && !item.unit) continue; // blank row
        return fail('Có nguyên liệu chưa nhập tên.', ing);
      }
      ingredients.push(item);
    }
    attempt(() => store.saveDish({ ...dish, name, note: tidy($('#note').value), recipe: tidySteps(recipe.value), serves, ingredients }));
  };
}

/* ---------- Routing ---------- */

let shown = null; // hash of the screen currently displayed
let dishScroll = 0; // position in the dish list, restored after viewing a dish
history.scrollRestoration = 'manual';

function route() {
  const hash = location.hash || '#week';
  if (hash === shown) return;
  if (dirty && !confirm('Bỏ những thay đổi chưa lưu?')) { location.hash = shown; return; }
  dirty = false;
  if (shown === '#dishes') dishScroll = scrollY;
  const backToList = hash === '#dishes' && /^#(dish|edit)\//.test(shown);
  // Tabs slide by their order; other screens lie "deeper", to the right, the edit form deepest.
  const depth = h => { const i = TABS.findIndex(t => t[0] === h); return i >= 0 ? i : TABS.length + h.startsWith('#edit/'); };
  if (shown) motion.enter(app, depth(hash) < depth(shown) ? -1 : 1);
  shown = hash;
  if (hash === '#dish/new') renderForm('new');
  else if (hash.startsWith('#dish/')) renderDish(hash.slice(6));
  else if (hash.startsWith('#edit/')) renderForm(hash.slice(6));
  else if (hash.startsWith('#pick/')) { const [, date, meal] = hash.split('/'); renderPicker(date, Number(meal)); }
  else if (hash === '#shop') renderShop();
  else if (hash === '#dishes') renderDishes();
  else renderWeek();
  scrollTo(0, backToList ? dishScroll : 0);
}
addEventListener('hashchange', route);

// App left open overnight: move on to the new day when it is looked at again.
let lastToday = today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden || today() === lastToday) return;
  if (day === lastToday) day = today();
  lastToday = today();
  if (shown === '#week') renderWeek();
  if (shown === '#shop') renderShop();
});
addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });
route();
