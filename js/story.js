(() => {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    visible.forEach(({target}, index) => {
      observer.unobserve(target);
      target.animate([
        {opacity: 0, transform: 'translateY(16px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 280, delay: index * 90, easing: 'ease-out', fill: 'backwards'});
    });
  });
  document.querySelectorAll('.story-steps li').forEach(card => observer.observe(card));
})();
