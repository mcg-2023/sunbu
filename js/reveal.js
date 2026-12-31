(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !window.AOS) return;

  // Leave sticky panels, sliders, hero images and existing AOS groups alone.
  const targets = [
    '.welcome-copy', '#intro figure', '#broadcast-title', '#staff-title',
    '.staff-profile figure', '.staff-message', '.credential-card',
    '#clinics .focus-heading', '#clinics .focus-layout',
    '.story-letter .story-copy p', '.story-meaning .story-wrap', '.story-visit h2',
    '.story-steps li', '.story-town .story-wrap',
    '[data-page="values"] .promise-list li', '[data-page="values"] .care-side',
    '.columns', 'main > .wrap.block', '.visit-layout', '.visit-travel',

    '.injection-compare', '.injection-principle', '.equipment-gallery', '.location-departments',
    '.condition-definition .inner', '.condition-section-lead', '.sub-disease-slider',
    '.sub-section-heading', '.sub-doctor-main',
    '.sub-editorial-split > *', '.sub-split > *', '.sub-care-intro-grid > *',
    '.sub-doctor-layout', '.equipment-intro-layout > *', '.equipment-features-layout > *',
    '.sub-point-grid', '.sub-feature-grid', '.sub-promise-list', '.related-links',
    '.sub-guide-grid > *', '.space-sliders', '.community-board',
    '.sub-section > .inner > h2', '.sub-section > .inner > p',
    '.condition-lead > .inner', '.condition-panel section > .inner > h2',
    '.condition-panel section > .inner > p', '.condition-panel section > .inner > figure',
    '.condition-context-grid', '.condition-assessment-grid',
    '.condition-treatment-grid', '.sub-vision-grid', '.sub-about-statement',
    '.iv-recommendations > ul',
  ].join(',');
  const photos = 'figure,.visit-layout,.focus-layout,.space-sliders,.equipment-gallery,.sub-disease-slider';
  const stagger = '.story-steps li,.promise-list li';
  function register() {
    document.querySelectorAll(targets).forEach(element => {
      if (element.closest('[data-aos],[hidden],[aria-hidden="true"],.condition-symptoms') ||
          !element.getClientRects().length) return;
      if (element.matches('.credential-card')) {
        element.dataset.aosDuration = '1000';
        element.dataset.aos = element.matches(':first-child') ? 'fade-right' : 'fade-left';
      } else {
        element.dataset.aos = element.matches(photos) ? 'fade' : 'fade-up';
      }
      if (element.matches(stagger)) {
        const index = [...element.parentElement.children].indexOf(element);
        element.dataset.aosDelay = String(Math.min(index, 3) * 100);
      }
    });
  }

  register();
  AOS.init({
    duration: 1300, easing: 'ease-in-out', offset: 0,
    once: false, mirror: false, disableMutationObserver: true,
  });
  document.documentElement.classList.add('aos-enabled');

  // Refresh positions after the footer mounts, images load or a tab opens.
  let frame;
  function refresh() {
    if (frame || reduced.matches) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      register();
      AOS.refreshHard();
    });
  }
  const observer = new MutationObserver(refresh);
  observer.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden']});
  window.addEventListener('load', refresh, {once:true});
  document.fonts?.ready.then(refresh);
  document.addEventListener('load', event => {
    if (event.target.tagName === 'IMG') refresh();
  }, true);
  document.addEventListener('focusin', event => {
    event.target.closest('[data-aos]')?.classList.add('aos-animate');
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('aos-enabled');
    }
  });
})();
