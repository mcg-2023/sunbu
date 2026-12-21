(() => {
  const slider = document.querySelector("[data-hero-slider]");

  if (!slider) {
    return;
  }

  const slides = Array.from(slider.querySelectorAll("[data-hero-slide]"));
  const dotsWrap = slider.querySelector("[data-hero-dots]");
  const prev = slider.querySelector("[data-hero-prev]");
  const next = slider.querySelector("[data-hero-next]");

  if (slides.length < 2 || !dotsWrap || !prev || !next) {
    return;
  }

  const INTERVAL = 6000;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let timer = 0;
  let hovered = false;
  let focused = false;

  const render = () => {
    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
    });

    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", String(isActive));
    });
  };

  const goTo = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    render();
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };

  let paused = reducedMotion.matches;
  const pause = document.querySelector('#pause');
  const updatePause = () => {
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? '자동 재생 시작' : '자동 재생 정지');
  };
  updatePause();
  pause.onclick = () => {
    paused = !paused;
    updatePause();
    start();
  };
  const start = () => {
    stop();

    if (paused || document.hidden || hovered || focused) {
      return;
    }

    timer = window.setInterval(() => goTo(activeIndex + 1), INTERVAL);
  };

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "hero-dot";
    dot.setAttribute("aria-label", `${index + 1}번 슬라이드 보기`);
    dot.addEventListener("click", () => {
      goTo(index);
      start();
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  prev.addEventListener("click", () => {
    goTo(activeIndex - 1);
    start();
  });

  next.addEventListener("click", () => {
    goTo(activeIndex + 1);
    start();
  });

  let touchStart = null;
  slider.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) { touchStart = null; return; }
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    stop();
  }, { passive: true });
  slider.addEventListener("touchend", (event) => {
    if (touchStart && event.changedTouches.length) {
      const dx = event.changedTouches[0].clientX - touchStart.x;
      const dy = event.changedTouches[0].clientY - touchStart.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        goTo(activeIndex + (dx < 0 ? 1 : -1));
      }
    }
    touchStart = null;
    start();
  }, { passive: true });
  slider.addEventListener("touchcancel", () => { touchStart = null; start(); }, { passive: true });

  slider.addEventListener("mouseenter", () => {
    hovered = true;
    stop();
  });

  slider.addEventListener("mouseleave", () => {
    hovered = false;
    start();
  });

  // Only keyboard focus holds the slider; a mouse click leaves focus on the button it hit,
  // which would otherwise freeze autoplay until the visitor clicked somewhere else.
  slider.addEventListener("focusin", (event) => {
    focused = event.target.matches(":focus-visible");

    if (focused) {
      stop();
    }
  });

  slider.addEventListener("focusout", () => {
    focused = false;
    start();
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reducedMotion.addEventListener("change", () => { paused = reducedMotion.matches; updatePause(); start(); });

  slider.classList.add("is-ready");
  render();
  start();
})();

const menu = document.getElementById('menu');
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('header')) menu.setAttribute('aria-expanded', 'false');
});
