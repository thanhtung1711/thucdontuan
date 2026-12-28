// Small animations. They never delay saving, and are off when the phone asks for reduced motion.
const motion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.2, .8, .2, 1)';

  // Resolves by timer, not by the animation itself, which may stall when the page is not drawn.
  function play(el, frames, duration = 220) {
    if (!el || reduced.matches) return Promise.resolve();
    el.animate(frames, { duration, easing: EASE });
    return new Promise(done => setTimeout(done, duration - 10));
  }

  const pop = el => play(el, [{ transform: 'scale(.7)' }, { transform: 'scale(1.2)', offset: .5 }, { transform: 'scale(1)' }]);
  const shake = el => play(el, [0, -6, 6, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), 300);

  const unfold = el => play(el, [{ height: 0, opacity: 0, overflow: 'hidden' }, { height: `${el.offsetHeight}px`, opacity: 1, overflow: 'hidden' }]);
  const fold = el => play(el, [{ height: `${el.offsetHeight}px`, minHeight: 0, opacity: 1, overflow: 'hidden' }, { height: 0, minHeight: 0, opacity: 0, overflow: 'hidden' }], 180);

  // Slide a freshly rendered screen in: direction 1 from the right, -1 from the left.
  let timer;
  function enter(app, direction) {
    clearTimeout(timer);
    app.style.setProperty('--from', `${direction * 28}px`);
    app.classList.add('enter');
    timer = setTimeout(() => app.classList.remove('enter'), 260);
  }

  // Run `change`, then glide the children of `list` from their old place to the new one.
  function reorder(list, keyOf, change) {
    const before = new Map([...list.children].map(el => [keyOf(el), el.getBoundingClientRect().top]));
    change();
    for (const el of list.children) {
      const old = before.get(keyOf(el));
      if (old === undefined) { play(el, [{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }]); continue; }
      const dy = Math.max(-innerHeight, Math.min(innerHeight, old - el.getBoundingClientRect().top));
      if (dy) play(el, [{ transform: `translateY(${dy}px)` }, { transform: 'none' }], 280);
    }
  }

  return { pop, shake, unfold, fold, enter, reorder };
})();
