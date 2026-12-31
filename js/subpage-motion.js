(() => {
  const main = document.querySelector('.subpage-main');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!main) return;
  const philosophy = main.querySelector('.condition-philosophy h2');
  if (philosophy) {
    const section = philosophy.closest('.condition-philosophy');
    const track = document.createElement('div');
    track.className = 'philosophy-track';
    section.before(track);
    track.append(section);
    const letters = [];
    const walker = document.createTreeWalker(philosophy, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      for (const char of node.data) {
        if (/\s/.test(char)) {
          fragment.append(char);
          continue;
        }
        const letter = document.createElement('span');
        letter.textContent = char;
        letters.push(letter);
        fragment.append(letter);
      }
      node.replaceWith(fragment);
    }
    let pending = false;
    let previous = -1;
    const clamp = value => Math.max(0, Math.min(1, value));
    const updateOpacity = () => {
      pending = false;
      const bounds = track.getBoundingClientRect();
      const travel = bounds.height - section.getBoundingClientRect().height;
      const progress = motion.matches || travel < 1 ? 1 : clamp(-bounds.top / (travel * 0.88));
      if (progress === previous) return;
      previous = progress;
      const cursor = progress * letters.length;
      letters.forEach((letter, index) => {
        const opacity = String(0.55 + 0.45 * clamp(cursor - index));
        if (letter.style.opacity !== opacity) letter.style.opacity = opacity;
      });
    };
    const scheduleOpacity = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(updateOpacity);
    };
    window.addEventListener('scroll', scheduleOpacity, { passive: true });
    window.addEventListener('resize', scheduleOpacity);
    motion.addEventListener('change', scheduleOpacity);
    new ResizeObserver(scheduleOpacity).observe(main);
    updateOpacity();
  }
})();
