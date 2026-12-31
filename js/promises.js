(() => {
  const list = document.querySelector('.promise-list');
  if (!list) return;
  const items = Array.from(list.children);
  const intro = document.querySelector('.promise-intro');
  let current, frame;

  function update() {
    frame = null;
    const stickyTop = parseFloat(getComputedStyle(intro).top);
    const focus = Number.isFinite(stickyTop)
      ? Math.min(stickyTop + intro.offsetHeight / 2, innerHeight * 0.65)
      : innerHeight * 0.5;
    let next = items[0];
    for (const item of items) {
      next = item;
      if (item.getBoundingClientRect().bottom > focus) break;
    }
    if (next === current) return;
    current?.classList.remove('is-active');
    next.classList.add('is-active');
    list.classList.add('has-active');
    current = next;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  // Let the intro stay pinned while the first and last rows cross its midpoint.
  new ResizeObserver(() => {
    const space = Math.max(0, (intro.offsetHeight - items[0].offsetHeight) / 2);
    list.style.setProperty('--promise-buffer', Math.ceil(space) + 'px');
    schedule();
  }).observe(intro);
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener('scroll', schedule, { passive: true });
      schedule();
    } else {
      window.removeEventListener('scroll', schedule);
    }
  }).observe(list);
  window.addEventListener('resize', schedule);
  update();
})();
