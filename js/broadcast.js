(() => {
  const viewport = document.querySelector('.broadcast-scroll');
  if (!viewport) return;
  const track = viewport.firstElementChild;
  const toggle = document.querySelector('.broadcast-toggle');
  const first = track.firstElementChild;
  const copies = [...track.children].map(card => {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    return copy;
  });
  track.append(...copies);

  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let hovering = false;
  let frame, previous, position, distance;
  function measure() {
    distance = copies[0].getBoundingClientRect().left - first.getBoundingClientRect().left;
  }
  function advance(now) {
    position = (position + Math.min(now - previous, 64) * 0.046) % distance;
    viewport.scrollLeft = position;
    previous = now;
    frame = requestAnimationFrame(advance);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (paused || hovering || !visible || viewport.matches(':focus-visible')) return;
    position = viewport.scrollLeft;
    previous = performance.now();
    frame = requestAnimationFrame(advance);
  }
  function setPaused(value) {
    paused = value;
    toggle.textContent = paused ? '재생' : '일시정지';
    toggle.classList.toggle('paused', paused);
    sync();
  }
  measure();
  new ResizeObserver(measure).observe(track);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(viewport);
  viewport.addEventListener('mouseenter', () => { hovering = true; sync(); });
  viewport.addEventListener('mouseleave', () => { hovering = false; sync(); });
  viewport.addEventListener('focus', sync);
  viewport.addEventListener('blur', sync);
  viewport.addEventListener('touchstart', () => setPaused(true), { passive:true });
  toggle.addEventListener('click', () => setPaused(!paused));
  toggle.hidden = false;
  setPaused(paused);
})();
