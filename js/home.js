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

  // Hovering or focusing the hero is the only pause affordance, so it outranks any restart request.
  const start = () => {
    stop();

    if (reducedMotion.matches || hovered || focused) {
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
  reducedMotion.addEventListener("change", start);

  slider.classList.add("is-ready");
  render();
  start();
})();

(() => {
  const track = document.querySelector(".facility-track");
  const controls = document.querySelector(".facility-controls");
  const prev = document.querySelector("[data-facility-prev]");
  const next = document.querySelector("[data-facility-next]");
  if (!track || !controls || !prev || !next) {
    return;
  }

  const originals = Array.from(track.querySelectorAll(".facility-slide"));
  if (!originals.length) {
    return;
  }
  const count = originals.length;
  // Repeat the photos on either side so dragging and buttons can cross both ends.
  const cloneSlide = (slide) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.removeAttribute("aria-current");
    clone.inert = true;
    return clone;
  };
  if (count > 1) {
    track.prepend(...originals.map(cloneSlide));
    track.append(...originals.map(cloneSlide));
  }
  const slides = Array.from(track.querySelectorAll(".facility-slide"));
  const start = count > 1 ? count : 0;
  const logicalIndex = (index) => ((index - start) % count + count) % count;
  const desktop = window.matchMedia("(min-width: 921px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = start;
  let drag = null;
  let resizeFrame = 0;
  let settleTimer = 0;

  const slidePosition = (index) => {
    const slide = slides[index];
    const offset = desktop.matches ? (track.clientWidth - slide.offsetWidth) / 2 : 0;
    return Math.max(0, Math.min(slide.offsetLeft - offset, track.scrollWidth - track.clientWidth));
  };

  const nearestIndex = () => slides.reduce((nearest, slide, index) => (
    Math.abs(slidePosition(index) - track.scrollLeft) < Math.abs(slidePosition(nearest) - track.scrollLeft)
      ? index : nearest
  ), 0);

  const syncControls = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    controls.hidden = count <= 1 || maxScroll <= 1;
    prev.disabled = count <= 1;
    next.disabled = count <= 1;
    activeIndex = nearestIndex();
    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === activeIndex);
      if (index === start + logicalIndex(activeIndex)) {
        slide.setAttribute("aria-current", "true");
      } else {
        slide.removeAttribute("aria-current");
      }
    });
  };

  const goTo = (index, instant = false) => {
    const target = Math.max(0, Math.min(index, slides.length - 1));
    track.scrollTo({
      left: slidePosition(target),
      behavior: instant || reducedMotion.matches ? "instant" : "smooth",
    });
  };

  const normalizeLoop = () => {
    if (drag || count <= 1) return;
    const index = nearestIndex();
    const target = start + logicalIndex(index);
    if (index !== target) {
      // Preserve the exact visual offset while moving back to the middle copy.
      track.scrollTo({
        left: track.scrollLeft + slidePosition(target) - slidePosition(index),
        behavior: "instant",
      });
    }
    syncControls();
  };

  const move = (direction) => {
    normalizeLoop();
    goTo(activeIndex + direction);
  };

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("keydown", (event) => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      goTo(start + (event.key === "Home" ? 0 : count - 1), true);
    }
  });

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }
    drag = { id: event.pointerId, x: event.clientX, scrollLeft: track.scrollLeft };
    track.setPointerCapture(event.pointerId);
  });
  track.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) {
      return;
    }
    const distance = event.clientX - drag.x;
    if (Math.abs(distance) < 4 && !track.classList.contains("is-dragging")) {
      return;
    }
    track.classList.add("is-dragging");
    track.scrollLeft = drag.scrollLeft - distance;
  });
  const finishDrag = (event) => {
    if (!drag || event.pointerId !== drag.id) {
      return;
    }
    const wasDragging = track.classList.contains("is-dragging");
    const target = nearestIndex();
    drag = null;
    track.classList.remove("is-dragging");
    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
    if (wasDragging) {
      goTo(target);
    }
    syncControls();
  };
  track.addEventListener("pointerup", finishDrag);
  track.addEventListener("pointercancel", finishDrag);
  track.addEventListener("lostpointercapture", finishDrag);
  track.addEventListener("scroll", () => {
    syncControls();
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(normalizeLoop, 180);
  }, { passive: true });
  track.addEventListener("scrollend", normalizeLoop);
  window.addEventListener("resize", () => {
    const index = start + logicalIndex(activeIndex);
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => {
      goTo(index, true);
      syncControls();
    });
  });
  goTo(activeIndex, true);
  syncControls();
})();
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!window.AOS || reducedMotion.matches) {
    return;
  }

  window.AOS.init({
    duration: 650,
    easing: "ease-out-cubic",
    offset: 60,
    once: true,
    mirror: false,
  });
  document.documentElement.classList.add("aos-enabled");

  const refresh = () => window.requestAnimationFrame(() => window.AOS.refresh());
  window.addEventListener("load", refresh, { once: true });
  if (document.fonts) {
    document.fonts.ready.then(refresh);
  }
  document.addEventListener("focusin", (event) => {
    const animated = event.target.closest("[data-aos]");
    if (animated) {
      animated.classList.add("aos-animate");
    }
  });
})();
