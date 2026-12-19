// Lantern community.js: shape avatars, word counts and Load more. No dependencies, about 2 KB.
//
//   Lantern.avatar('w:42')            the SVG for a seed (same seed, same avatar; FNV-1a hash)
//   <span data-avatar="w:42"></span>  filled with that avatar on load
//   <textarea data-words="40">        inside .paper with a .paper__count: "n / 40 words", is-over past it,
//                                     and a validity message (data-over="…{n}…" to word it yourself)
//   <a class="loadmore" href="/wall?after=…" data-loadmore="#wall">
//                                     fetches the link as JSON { html, next }, adds html to the list,
//                                     then points at next (or goes away). Without this script it is a link.
//   Lantern.initCommunity(root)       runs the above again for content added later
(() => {
  // Keep in step with scripts/gen-community.mjs (and any server that draws the same avatars).
  const colors = ['#d4613a', '#b8862f', '#6f8f5b', '#4f86a8', '#8a6fb0', '#b85c7a', '#4f8f88', '#8a7a4f'];
  const shapes = [
    '<circle cx="12" cy="12" r="4.2" fill="#fff"/>',
    '<circle cx="12" cy="12" r="4.4" fill="none" stroke="#fff" stroke-width="2.2"/>',
    '<path d="M12 6.5 17.5 12 12 17.5 6.5 12Z" fill="#fff"/>',
    '<path d="M12 7 17.2 16.5H6.8Z" fill="#fff"/>',
    '<rect x="7.8" y="7.8" width="8.4" height="8.4" rx="1.2" fill="#fff"/>',
    '<path d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4Z" fill="#fff"/>',
  ];
  const avatar = (seed, cls = '') => {
    let h = 2166136261;
    for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const n = h >>> 0;
    return `<svg class="av${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="${colors[n % colors.length]}"/>${shapes[Math.floor(n / colors.length) % shapes.length]}</svg>`;
  };

  const words = (s) => (s.trim().match(/\S+/g) || []).length;
  const counter = (box) => {
    if (box.dataset.lanternWords) return;
    box.dataset.lanternWords = '1';
    const max = Number(box.dataset.words);
    const out = box.closest('.paper')?.querySelector('.paper__count');
    const update = () => {
      const n = words(box.value);
      if (out) { out.textContent = `${n} / ${max} words`; out.classList.toggle('is-over', n > max); }
      box.setCustomValidity(n > max ? (box.dataset.over || 'Please keep it to {n} words or fewer.').replace('{n}', max) : '');
    };
    box.addEventListener('input', update);
    update();
  };

  const more = (link) => {
    if (link.dataset.lanternMore) return;
    link.dataset.lanternMore = '1';
    link.addEventListener('click', async (ev) => {
      const list = document.querySelector(link.dataset.loadmore);
      const href = link.getAttribute('href');
      if (!list || !href) return;
      ev.preventDefault();
      link.setAttribute('aria-busy', 'true');
      try {
        const res = await fetch(href, { headers: { 'x-requested-with': 'fetch' } });
        const data = await res.json();
        const first = list.children.length;
        list.insertAdjacentHTML('beforeend', data.html || '');
        run(list);
        list.children[first]?.querySelector('a, button')?.focus({ preventScroll: true });
        if (data.next) { link.setAttribute('href', data.next); link.removeAttribute('aria-busy'); } else link.remove();
      } catch {
        location.href = href;
      }
    });
  };

  const run = (root = document) => {
    root.querySelectorAll('[data-avatar]').forEach((el) => { if (!el.firstChild) el.innerHTML = avatar(el.dataset.avatar, el.dataset.avatarClass || ''); });
    root.querySelectorAll('textarea[data-words]').forEach(counter);
    root.querySelectorAll('a[data-loadmore]').forEach(more);
  };
  window.Lantern = Object.assign(window.Lantern || {}, { avatar, initCommunity: run });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => run());
  else run();
})();
