// The five-worlds selector. Hover a world (or click to pin it) and the slide lights up in that world's colour:
// the slide gets --world and .has-world, the world gets .is-on. Used on every slide with a .worlds list.

export function build(tl, el) {
  const lists = [...el.querySelectorAll('.worlds')];
  if (!lists.length) return;
  const ctl = new AbortController();
  const on = (t, type, fn) => t.addEventListener(type, fn, { signal: ctl.signal });
  let pinned = null;
  const light = (li) => {
    el.querySelectorAll('.worlds li').forEach((x) => x.classList.toggle('is-on', x === li));
    el.classList.toggle('has-world', !!li);
    if (li) el.style.setProperty('--world', li.style.getPropertyValue('--w'));
    else el.style.removeProperty('--world');
  };
  for (const list of lists) {
    for (const li of list.children) {
      on(li, 'pointerenter', () => light(li));
      on(li, 'click', (e) => {
        e.stopPropagation();
        pinned = pinned === li ? null : li;
        light(pinned);
      });
    }
    on(list, 'pointerleave', () => light(pinned));
  }
  return () => {
    ctl.abort();
    light(null);
  };
}
