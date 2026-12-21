(() => {
  const story = document.querySelector('#director');
  const stage = story.querySelector('.care-stage');
  const panels = story.querySelectorAll('.care-panel');
  const link = story.querySelector('a');
  const motion = matchMedia('(min-height:650px) and (prefers-reduced-motion:no-preference)');
  let frame;
  function render() {
    frame = 0;
    const travel = story.offsetHeight - stage.offsetHeight;
    const top = parseFloat(getComputedStyle(stage).top);
    const progress = (top - story.getBoundingClientRect().top) / travel;
    const t = Math.max(0, Math.min(1, (progress - .2) / .58));
    const reveal = t * t * (3 - 2 * t);
    stage.style.setProperty('--reveal', reveal);
    link.tabIndex = reveal < .98 ? -1 : 0;
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function configure() {
    cancelAnimationFrame(frame);
    frame = 0;
    window.removeEventListener('scroll', schedule);
    story.classList.toggle('is-pinned', motion.matches);
    if (!motion.matches || [...panels].some(p => p.scrollHeight > p.clientHeight + 1)) {
      story.classList.remove('is-pinned');
      link.removeAttribute('tabindex');
      return;
    }
    window.addEventListener('scroll', schedule, {passive:true});
    render();
  }
  motion.addEventListener('change', configure);
  window.addEventListener('resize', configure);
  window.addEventListener('pageshow', configure);
  configure();
  document.fonts.ready.then(configure);
})();
