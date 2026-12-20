// Lantern menu.js: opens and closes every full-screen .menu. No dependencies, under 1 KB.
//
//   <button class="menubtn" type="button" aria-label="Open menu" aria-haspopup="dialog" data-menu-open="site-menu">…</button>
//   <dialog class="menu" id="site-menu" aria-label="Menu">
//     <div class="menu__head">…<button class="menubtn" type="button" aria-label="Close menu" data-menu-close>…</button></div>
//     <nav class="menu__links menu__fold">…</nav>
//     <section class="menu__sec menu__fold">…</section>
//   </dialog>
//
// It opens as a modal dialog (focus stays inside, Esc closes it) and the page behind stops scrolling
// (html.menu-open). The sheet drops from the top while each .menu__fold unfolds in turn; closing folds
// them back up first. No motion with reduced motion. data-menu-open with no value opens the first .menu.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const ready = (d) => {
    if (d.dataset.menuReady != null) return d;
    d.dataset.menuReady = '';
    const folds = d.querySelectorAll('.menu__fold');
    folds.forEach((f, i) => { if (!f.style.getPropertyValue('--i')) f.style.setProperty('--i', i); });
    d.style.setProperty('--n', folds.length);
    let timer = 0;
    const done = () => { clearTimeout(timer); d.classList.remove('is-closing'); if (d.open) d.close(); };
    d.lanternClose = () => {
      if (!d.open || d.classList.contains('is-closing')) return;
      if (still.matches) return done();
      d.classList.add('is-closing');
      timer = setTimeout(done, 700);
    };
    d.addEventListener('animationend', (e) => { if (e.target === d && d.classList.contains('is-closing')) done(); });
    d.addEventListener('cancel', (e) => { e.preventDefault(); d.lanternClose(); });
    d.addEventListener('close', () => document.documentElement.classList.remove('menu-open'));
    d.addEventListener('click', (e) => { if (e.target.closest('[data-menu-close]')) d.lanternClose(); });
    return d;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-menu-open]');
    if (!b) return;
    const d = b.dataset.menuOpen ? document.getElementById(b.dataset.menuOpen) : document.querySelector('dialog.menu');
    if (!d || d.open) return;
    ready(d).classList.remove('is-closing');
    d.showModal();
    document.documentElement.classList.add('menu-open');
  });
  window.Lantern = Object.assign(window.Lantern || {}, {
    closeMenu: (d = document.querySelector('dialog.menu[open]')) => d && ready(d).lanternClose(),
  });
})();
