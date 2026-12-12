// Lantern share.js: wires up every .sharebar on the page. No dependencies, ~1 KB.
// <ul class="sharebar" data-url="https://…" data-title="Headline" data-text="Optional summary">
//   <li><button class="share share--native" hidden>…Share</button></li>
//   <li><a class="share share--whatsapp" data-service="whatsapp" aria-label="Share on WhatsApp">…</a></li>
//   <li><button class="share share--copy" data-service="copy" aria-label="Copy link">…</button></li>
// </ul>
// Without data-url the page's canonical URL (or location.href) is used.
// Each click fires a "lantern:share" event ({ service, url }) on the bar, for your own counting.
(() => {
  const links = {
    whatsapp: (u, t) => `https://wa.me/?text=${enc(t ? `${t} ${u}` : u)}`,
    x: (u, t) => `https://x.com/intent/post?url=${enc(u)}${t ? `&text=${enc(t)}` : ''}`,
    facebook: (u) => `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}`,
    linkedin: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(u)}`,
    telegram: (u, t) => `https://t.me/share/url?url=${enc(u)}${t ? `&text=${enc(t)}` : ''}`,
    reddit: (u, t) => `https://www.reddit.com/submit?url=${enc(u)}${t ? `&title=${enc(t)}` : ''}`,
    threads: (u, t) => `https://www.threads.net/intent/post?text=${enc(t ? `${t} ${u}` : u)}`,
    bluesky: (u, t) => `https://bsky.app/intent/compose?text=${enc(t ? `${t} ${u}` : u)}`,
    email: (u, t) => `mailto:?subject=${enc(t || '')}&body=${enc(u)}`,
  };
  const enc = encodeURIComponent;
  const canonical = () => document.querySelector('link[rel="canonical"]')?.href || location.href;

  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  };

  const init = (bar) => {
    if (bar.dataset.ready) return; bar.dataset.ready = '1';
    const url = bar.dataset.url || canonical();
    const title = bar.dataset.title || document.title;
    const text = bar.dataset.text || '';
    const tell = (service) => bar.dispatchEvent(new CustomEvent('lantern:share', { bubbles: true, detail: { service, url } }));

    const native = bar.querySelector('.share--native');
    if (native) {
      const data = { url, title, ...(text && { text }) };
      if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
        native.hidden = false;
        native.closest('li')?.removeAttribute('hidden');
        native.addEventListener('click', async () => {
          try { await navigator.share(data); tell('native'); } catch (e) { if (e.name !== 'AbortError') console.warn(e); }
        });
      } else { native.hidden = true; native.closest('li')?.setAttribute('hidden', ''); }
    }

    bar.querySelectorAll('[data-service]').forEach((el) => {
      const s = el.dataset.service;
      if (links[s]) {
        if (el.tagName === 'A') {
          el.href = links[s](url, title);
          if (s !== 'email') { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
        }
        el.addEventListener('click', () => tell(s));
      } else if (s === 'copy') {
        const label = el.getAttribute('aria-label') || 'Copy link';
        el.addEventListener('click', async () => {
          if (!(await copy(url))) return;
          el.classList.add('is-copied'); el.setAttribute('aria-label', 'Link copied');
          tell('copy');
          setTimeout(() => { el.classList.remove('is-copied'); el.setAttribute('aria-label', label); }, 2000);
        });
      }
    });
  };

  const run = () => document.querySelectorAll('.sharebar').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.Lantern = Object.assign(window.Lantern || {}, { initShare: run });
})();
