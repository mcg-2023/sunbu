(() => {
  const cards = [...document.querySelectorAll('.focus-card')];
  const detail = document.querySelector('#focus-detail');
  const list = document.querySelector('.focus-list');
  const mobile = matchMedia('(max-width: 700px)');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let selected = cards[0];

  function placeDetail() {
    (mobile.matches ? selected : list).after(detail);
  }
  function select(card) {
    if (!card || card === selected) return;
    selected.setAttribute('aria-pressed', 'false');
    selected = card;
    card.setAttribute('aria-pressed', 'true');
    const image = detail.querySelector('img');
    image.src = card.dataset.image;
    image.alt = card.querySelector('span').textContent + ' 통증 부위';
    detail.querySelector('h3').textContent = card.dataset.title;
    detail.querySelector('strong').textContent = card.dataset.subtitle;
    detail.querySelector('p').textContent = card.dataset.desc;
    const link = detail.querySelector('.focus-link');
    link.href = card.dataset.page;
    link.textContent = card.querySelector('span').textContent + ' 상세 보기';
    if (mobile.matches) placeDetail();
    if (motion.matches) detail.animate([{opacity:.65},{opacity:1}], {duration:240});
  }
  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      select(card);
      if (mobile.matches) card.scrollIntoView({block:'start'});
    });
    card.addEventListener('keydown', event => {
      const target = { ArrowDown:index+1, ArrowUp:index-1, Home:0, End:cards.length-1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      const next = cards[(target + cards.length) % cards.length];
      select(next);
      next.focus();
    });
  });
  mobile.addEventListener('change',placeDetail);
  placeDetail();
})();
