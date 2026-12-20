// Lantern carousel.js: arrow buttons for every .carousel on the page. No dependencies, under 1 KB.
//
//   <div class="carousel">
//     <ul class="carousel__track" aria-label="The latest" tabindex="0"><li class="carousel__item">…</li>…</ul>
//     <button class="carousel__btn carousel__btn--prev" type="button" aria-label="Previous" hidden>…</button>
//     <button class="carousel__btn carousel__btn--next" type="button" aria-label="Next" hidden>…</button>
//   </div>
//
// Swiping and the arrow keys work without this script. It shows each button only when there is more
// to see that way, and moves one card per click. Right to left works too.
//   Lantern.initCarousels(root)   runs it again for carousels added later
(() => {
  const init = (root = document) => {
    for (const c of root.querySelectorAll('.carousel:not([data-carousel-ready])')) {
      c.dataset.carouselReady = '';
      const track = c.querySelector('.carousel__track');
      const prev = c.querySelector('.carousel__btn--prev');
      const next = c.querySelector('.carousel__btn--next');
      if (!track) continue;
      const rtl = () => getComputedStyle(track).direction === 'rtl';
      const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        const at = Math.abs(track.scrollLeft);
        if (prev) prev.hidden = at <= 4;
        if (next) next.hidden = at >= max - 4;
      };
      const move = (dir) => {
        const first = track.firstElementChild;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const step = (first ? first.offsetWidth : track.clientWidth) + gap;
        track.scrollBy({ left: dir * step * (rtl() ? -1 : 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
      prev?.addEventListener('click', () => move(-1));
      next?.addEventListener('click', () => move(1));
      track.addEventListener('scroll', update, { passive: true });
      if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
      update();
    }
  };
  window.Lantern = Object.assign(window.Lantern || {}, { initCarousels: init });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
})();
