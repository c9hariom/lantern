// Lantern loader.js: the slim loading bar at the very top of the page (TopLoader). No dependencies.
// Idea from outbid.lol (pattern only); written for Lantern.
//
//   Lantern.loader.start()   show it and creep towards 90%
//   Lantern.loader.set(0.4)  jump to a value between 0 and 1
//   Lantern.loader.done()    run to 100%, then fade out
//
// <script src="loader.js" data-auto defer></script> also starts it on clicks to links on the same
// site and on form submits, and finishes it when the next page shows (for server-rendered sites).
(() => {
  let el, bar, n = null, timer, hideT;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mount = () => {
    if (el) return;
    el = document.createElement('div');
    el.className = 'toploader';
    el.setAttribute('role', 'progressbar');
    el.setAttribute('aria-label', 'Loading');
    el.setAttribute('aria-valuemin', '0');
    el.setAttribute('aria-valuemax', '100');
    el.innerHTML = '<span class="toploader__bar"></span>';
    bar = el.firstChild;
    document.body.append(el);
  };
  const paint = () => {
    bar.style.transform = `translateX(${(n - 1) * 100}%)`;
    el.setAttribute('aria-valuenow', String(Math.round(n * 100)));
  };
  const set = (v) => {
    mount();
    clearTimeout(hideT);
    n = Math.min(Math.max(v, 0.08), 1);
    el.classList.add('is-on');
    el.classList.remove('is-done');
    paint();
  };
  const start = () => {
    if (n !== null && n < 1) return;
    set(0.08);
    clearInterval(timer);
    timer = setInterval(() => {
      // big steps early, smaller near the end, never past 0.9 on its own
      const step = n < 0.2 ? 0.1 : n < 0.5 ? 0.04 : n < 0.8 ? 0.02 : 0.005;
      if (n < 0.9) { n = Math.min(n + step * (0.6 + Math.random() * 0.8), 0.9); paint(); }
    }, reduce.matches ? 600 : 220);
  };
  const done = () => {
    if (n === null) return;
    clearInterval(timer);
    set(1);
    el.classList.add('is-done');
    hideT = setTimeout(() => { el.classList.remove('is-on', 'is-done'); n = null; bar.style.transform = 'translateX(-100%)'; }, 450);
  };
  const loader = { start, set, done, get value() { return n; } };
  window.Lantern = Object.assign(window.Lantern || {}, { loader });

  const auto = document.currentScript && document.currentScript.hasAttribute('data-auto');
  if (!auto) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download') || a.dataset.noloader !== undefined) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return; // same-page anchor
    start();
  });
  document.addEventListener('submit', (e) => { if (!e.defaultPrevented && !e.target.target) start(); });
  addEventListener('pageshow', () => { if (n !== null) done(); });
})();
