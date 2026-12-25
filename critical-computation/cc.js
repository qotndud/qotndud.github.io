(() => {
  const reel = document.querySelector('[data-cc-reel]');
  if (!reel) return;

  const pin = reel.querySelector('[data-cc-pin]');
  const carousel = reel.querySelector('[data-cc-carousel]');
  const slides = [...carousel.querySelectorAll('.cc-slide')];
  const counter = reel.querySelector('[data-cc-counter]');
  const bar = reel.querySelector('[data-cc-bar]');
  const total = String(slides.length).padStart(2, '0');
  const canPin = matchMedia('(min-width: 768px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)');
  let pinned = false;
  let current = -1;

  const travel = () => carousel.scrollWidth - carousel.clientWidth;
  const pinStart = () => reel.getBoundingClientRect().top + window.scrollY;

  const movePage = (top, glide = false) => {
    const lenis = window.portfolioLenis;
    if (lenis) lenis.scrollTo(top, glide ? { duration: 0.6 } : { immediate: true });
    else window.scrollTo({ top, behavior: 'instant' });
  };

  const update = () => {
    if (pinned) carousel.scrollLeft = Math.min(travel(), Math.max(0, window.scrollY - pinStart()));
    const progress = travel() > 0 ? carousel.scrollLeft / travel() : 0;
    const next = Math.round(progress * (slides.length - 1));
    bar.style.setProperty('--p', progress.toFixed(4));
    if (next === current) return;
    current = next;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${total}`;
  };

  const setUp = () => {
    pinned = canPin.matches;
    reel.classList.toggle('is-pinned', pinned);
    reel.style.height = '';
    if (pinned) reel.style.height = `${pin.offsetHeight + travel()}px`;
    update();
  };

  addEventListener('scroll', update, { passive: true });
  carousel.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', setUp);
  addEventListener('load', setUp);
  canPin.addEventListener('change', setUp);
  setUp();

  carousel.addEventListener('wheel', e => {
    if (!pinned || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    movePage(window.scrollY + e.deltaX);
  }, { passive: false });

  carousel.addEventListener('focusin', e => {
    if (!pinned || !e.target.matches(':focus-visible')) return;
    const index = slides.indexOf(e.target.closest('.cc-slide'));
    if (index < 0) return;
    movePage(pinStart() + (index / (slides.length - 1)) * travel());
  });

  carousel.addEventListener('keydown', e => {
    if (e.target !== carousel || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const index = Math.min(slides.length - 1, Math.max(0, current + step));
    const left = (index / (slides.length - 1)) * travel();
    if (pinned) movePage(pinStart() + left, true);
    else carousel.scrollTo({ left, behavior: 'smooth' });
  });

  let dragStart = null;
  let dragged = false;
  let speed = 0;
  let last = null;

  const clampPage = top => Math.min(pinStart() + travel(), Math.max(pinStart(), top));

  carousel.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragStart = { x: e.clientX, page: window.scrollY, scroll: carousel.scrollLeft };
    last = { x: e.clientX, time: e.timeStamp };
    speed = 0;
    dragged = false;
  });

  addEventListener('pointermove', e => {
    if (!dragStart) return;
    const moved = e.clientX - dragStart.x;
    if (Math.abs(moved) > 5) {
      dragged = true;
      carousel.classList.add('is-dragging');
    }
    if (!dragged) return;
    const elapsed = e.timeStamp - last.time;
    if (elapsed > 0) speed = (e.clientX - last.x) / elapsed;
    last = { x: e.clientX, time: e.timeStamp };
    if (pinned) movePage(clampPage(dragStart.page - moved));
    else carousel.scrollLeft = dragStart.scroll - moved;
  });

  const endDrag = e => {
    const flicked = dragStart && dragged && e.timeStamp - last.time < 60 && Math.abs(speed) > 0.1;
    if (flicked && pinned) movePage(clampPage(window.scrollY - Math.max(-300, Math.min(300, speed * 250))), true);
    dragStart = null;
    carousel.classList.remove('is-dragging');
  };

  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);

  carousel.addEventListener('click', e => {
    if (dragged) e.preventDefault();
    dragged = false;
  }, true);
  carousel.addEventListener('dragstart', e => e.preventDefault());
})();
