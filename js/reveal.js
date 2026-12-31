(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

  // Leave sticky panels, sliders, hero images and existing AOS groups alone.
  const targets = [
    '.welcome-copy', '#intro figure', '#broadcast-title', '#staff-title',
    '.staff-profile figure', '.staff-message', '.credential-card',
    '#clinics .focus-heading', '#clinics .focus-layout',
    '.story-letter .story-copy p', '.story-meaning .story-wrap', '.story-visit h2',
    '.story-steps li', '.story-town .story-wrap',
    '[data-page="values"] .promise-list li', '[data-page="values"] .care-side',
    '.columns', 'main > .wrap.block', '.visit-layout', '.visit-travel',
  ].join(',');
  const running = new Set();
  const observer = new IntersectionObserver(entries => {
    let index = 0;
    for (const {target, isIntersecting, boundingClientRect: rect} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (rect.top < 0 || target.matches(':focus-within, :target')) continue;
      const distance = target.matches('figure,.visit-layout,.focus-layout') ? 0 : 12;
      const animation = target.animate([
        {opacity: .28, translate: '0 ' + distance + 'px'},
        {opacity: 1, translate: '0 0'}
      ], {duration: 280, delay: Math.min(index++, 2) * 45, easing: 'ease-out', fill: 'backwards'});
      running.add(animation);
      animation.onfinish = animation.oncancel = () => running.delete(animation);
    }
  }, {rootMargin: '0px 0px -5% 0px'});

  function register() {
    document.querySelectorAll(targets).forEach(element => {
      if (!element.closest('[data-aos]') && element.getBoundingClientRect().top >= innerHeight) {
        observer.observe(element);
      }
    });
  }
  // Wait for the shared footer and its map to mount.
  requestAnimationFrame(() => {
    if (!reduced.matches) register();
  });
  reduced.addEventListener('change', () => {
    observer.disconnect();
    running.forEach(animation => animation.cancel());
  });
})();
