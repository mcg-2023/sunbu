if (Element.prototype.animate) {
  document.querySelectorAll('.broadcast-scroll').forEach(setupBroadcastTrack);
}

function setupBroadcastTrack(viewport) {
  const reverse = viewport.hasAttribute('data-reverse');
  const track = viewport.firstElementChild;
  const cards = [...track.children];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = reverse ? 32 : 42; // CSS pixels per second
  let motion, distance, startX, startTime;

  function sync() {
    if (!motion) return;
    if (startX !== undefined || viewport.matches(':focus-visible')) motion.pause();
    else motion.play();
  }

  function layout() {
    const progress = motion ? (motion.currentTime * speed / 1000 / distance) % 1 : 0;
    motion?.cancel();
    motion = null;
    track.querySelectorAll('[aria-hidden]').forEach(copy => copy.remove());
    viewport.classList.toggle('is-flowing', !reduced.matches);
    if (reduced.matches) return;

    distance = track.getBoundingClientRect().width;
    if (!distance) return;
    // Cover just the visible width when the first card loops back in.
    const count = Math.ceil(viewport.clientWidth * cards.length / distance);
    for (let i = 0; i < count; i++) {
      const copy = cards[i % cards.length].cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
    }
    motion = track.animate([
      { transform: 'translate3d(0,0,0)' },
      { transform: 'translate3d(' + -distance + 'px,0,0)' }
    ], { duration: distance * 1000 / speed, iterations: Infinity, easing: 'linear', direction: reverse ? 'reverse' : 'normal' });
    motion.currentTime = progress * distance * 1000 / speed;
    sync();
  }

  function shift(px) {
    const duration = distance * 1000 / speed;
    motion.currentTime = ((startTime + (reverse ? -px : px) * 1000 / speed) % duration + duration) % duration;
  }
  viewport.addEventListener('pointerdown', event => {
    if (!motion || event.pointerType === 'mouse' || !event.isPrimary) return;
    startX = event.clientX;
    startTime = motion.currentTime;
    viewport.setPointerCapture(event.pointerId);
    sync();
  });
  viewport.addEventListener('pointermove', event => {
    if (motion && event.isPrimary && startX !== undefined) shift(startX - event.clientX);
  });
  viewport.addEventListener('lostpointercapture', () => {
    startX = undefined;
    sync();
  });
  viewport.addEventListener('keydown', event => {
    if (!motion || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    startTime = motion.currentTime;
    shift((event.key === 'ArrowRight' ? 1 : -1) * distance / cards.length);
  });
  viewport.addEventListener('focus', sync);
  viewport.addEventListener('blur', sync);
  reduced.addEventListener('change', layout);
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    track.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    observer.disconnect();
  }, { rootMargin: '600px' }).observe(viewport);
  new ResizeObserver(layout).observe(viewport);
}
