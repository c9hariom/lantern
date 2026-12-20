// Lantern build: tokens.json -> tokens.css, and examples/index.html (every component, light and dark).
// Usage (from the repo root): node scripts/build.mjs
// Edit tokens in scripts/gen-tokens.mjs and components in components.css / scripts/gen-components.mjs, then run:
//   npm run build
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(resolve(root, 'tokens.json'), 'utf8'));
const themes = t.color.themes.map((x) => x.id);
const val = (v, th) => (typeof v === 'string' ? v : v[th] ?? v[themes[0]]);
const ref = (s) => (s.startsWith('{') ? `var(--${s.slice(1, -1)})` : s);

let css = `/* Lantern — generated from tokens.json by scripts/build.mjs. Do not edit by hand. */\n\n`;
for (const f of t.type.fonts) {
  css += `@font-face{font-family:"${f.family}";src:url(${f.file}) format("woff2");font-weight:${f.weight};font-style:${f.style || 'normal'};font-display:swap${f.unicodeRange ? `;unicode-range:${f.unicodeRange}` : ''}}\n`;
}
themes.forEach((th, i) => {
  css += `\n${i === 0 ? `:root, [data-theme="${th}"]` : `[data-theme="${th}"]`} {\n  color-scheme: ${th === 'dark' ? 'dark' : 'light'};\n`;
  for (const k of t.color.tokens) css += `  --${k.name}: ${ref(val(k.value, th))};\n`;
  for (const k of t.shadow.tokens) css += `  --${k.name}: ${val(k.value, th)};\n`;
  css += '}\n';
});
css += '\n:root {\n';
for (const f of ['spacing', 'radius']) for (const k of t[f].tokens) css += `  --${k.name}: ${k.value};\n`;
for (const [k, v] of Object.entries(t.type.families)) css += `  --font-${k}: ${v};\n`;
css += '}\n\n/* text styles */\n';
for (const g of t.type.groups) for (const s of g.styles) {
  const fam = s.family || g.family;
  css += `.${s.name}{font-family:var(--font-${fam});font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight}${s.letterSpacing ? `;letter-spacing:${s.letterSpacing}` : ''}}\n`;
}
writeFileSync(resolve(root, 'tokens.css'), css);

// examples page
const dir = resolve(root, 'components');
const comps = readdirSync(dir).filter((d) => existsSync(resolve(dir, d, 'preview.html')) && d !== 'Cover').sort();
const body = (d) => readFileSync(resolve(dir, d, 'preview.html'), 'utf8').replace(/^<!--.*-->\n/, '');
const cover = existsSync(resolve(dir, 'Cover/preview.html')) ? body('Cover') : '';
mkdirSync(resolve(root, 'examples'), { recursive: true });
writeFileSync(resolve(root, 'examples/index.html'), `<!doctype html>
<html lang="en" data-theme="light">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lantern — components</title>
<link rel="stylesheet" href="../tokens.css">
<link rel="stylesheet" href="../components.css">
<style>
  body{margin:0}
  .ex-bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;padding:12px 20px;background:var(--bg);border-bottom:1px solid var(--line)}
  .ex-bar strong{margin-inline-end:auto;font:700 18px var(--font-text);letter-spacing:-.02em}
  .ex{max-width:1000px;margin:0 auto;padding:20px}
  .ex-cover{overflow-x:auto;border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line);margin-bottom:24px}
  .ex-card{margin:0 0 20px;border-radius:var(--r);background:var(--bg);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}
  .ex-card>h2{margin:0;padding:10px 16px;border-bottom:1px solid var(--line);font:600 13px var(--font-text);color:var(--tx-2)}
  .ex-card>h2 span{color:var(--tx-3);font-weight:500;margin-inline-start:8px}
</style>
<body>
<div class="ex-bar"><strong>Lantern</strong>
  <button class="btn btn--ghost btn--sm" type="button" aria-pressed="false" onclick="const r=document.documentElement;r.dir=r.dir==='rtl'?'ltr':'rtl';this.setAttribute('aria-pressed',String(r.dir==='rtl'))">Right to left</button>
  <button class="btn btn--ghost btn--sm" type="button" onclick="Lantern.loader.start();setTimeout(Lantern.loader.done,1800)">Test top loader</button>
  <div class="themetoggle" role="group" aria-label="Theme"><button aria-pressed="true" data-t="light" aria-label="Light"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><button aria-pressed="false" data-t="dark" aria-label="Dark"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></button></div>
</div>
<main class="ex">
${cover ? `<div class="ex-cover">${cover}</div>` : ''}
${comps.map((d) => { const g = (readFileSync(resolve(dir, d, 'preview.html'), 'utf8').match(/group="([^"]+)"/) || [])[1] || ''; return `<section class="ex-card" id="${d}"><h2>${d}<span>${g}</span></h2>${body(d)}</section>`; }).join('\n')}
</main>
<script src="../share.js" defer></script>
<script src="../loader.js" defer></script>
<script src="../community.js" defer></script>
<script src="../carousel.js" defer></script>
<script src="../menu.js" defer></script>
<script>
  const b = document.querySelectorAll('[data-t]');
  const set = (t) => { document.documentElement.dataset.theme = t; b.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.t === t))); localStorage.setItem('lantern-theme', t); };
  b.forEach((x) => x.addEventListener('click', () => set(x.dataset.t)));
  set(localStorage.getItem('lantern-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
</script>
</body>
</html>
`);
console.log('tokens.css and examples/index.html written;', comps.length, 'components');
