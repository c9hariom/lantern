// Builds tokens.json for Lantern and checks text contrast in both themes.
import { writeFileSync, mkdirSync } from 'node:fs';
// Usage: node scripts/gen-tokens.mjs [outDir]  (writes outDir/tokens.json and prints contrast checks)
import { resolve as _res } from 'node:path';
import { pathToFileURL as _url } from 'node:url';
const out = process.argv[2] ? _url(_res(process.argv[2]) + '/') : new URL('./project/', import.meta.url);
mkdirSync(out, { recursive: true });

// [name, light (extracted from the original site), dark (made for Lantern), usage]
const C = [
  ['bg', '#faf7f2', '#16120f', 'Page background: warm off-white. Everything sits on it.'],
  ['card', '#ffffff', '#201b17', 'Cards, forms, rows, menus: white on the page, outlined by a hairline (line).'],
  ['fill', '#f3eee6', '#2a241f', 'Quiet filled controls: chips, option tiles, icon-button hover, secondary amount buttons.'],
  ['fill-2', '#ebe4d8', '#352e27', 'Hover of fill.'],
  ['line', '#ece5da', '#2f2822', 'Hairline around cards and rows (drawn as inset 0 0 0 1px), table rules, footer rule.'],
  ['line-2', '#ddd3c4', '#463c33', 'Stronger hairline: inputs, outline buttons, dashed empty states, row hover.'],
  ['tx', '#1d1a16', '#f4eee6', 'Main text and headings on bg, card and fill. Also the selected chip background.'],
  ['tx-2', '#5f574d', '#c9beb1', 'Secondary text: ledes, labels, meta that matters.'],
  ['tx-3', '#968c80', '#9a8f82', 'Tertiary text: timestamps, counts, footnotes. Light theme (source value) is 3.1:1 on bg and 3.3:1 on card: below 4.5:1, so only for non-essential text at 13px+; darken toward tx-2 if a page needs it.'],
  ['placeholder', '#a69c8f', '#7d7266', 'Input placeholder text.'],
  ['brand', '#d4613a', '#e3744c', 'The one warm accent: primary buttons, #1 places, focus rings, the "2" in the logo. White text on it is 3.8:1 in light (source value): keep button text 15px semibold or larger, or use brand-2.'],
  ['brand-2', '#bf5330', '#f08a64', 'Hover of brand; brand-coloured text and links (4.7:1 on card). On brand-soft it is 4.1:1 in light (source value): fine for the 14px semibold soft button, not for body text.'],
  ['brand-soft', '#fbede6', '#3a241b', 'Tint of brand: soft buttons, the #1 row wash, focus halo, selection.'],
  ['on-brand', '#ffffff', '#1d1a16', 'Text and icons on brand.'],
  ['ok', '#2f8a5b', '#5cba88', 'Success: check marks, "copied", trust lists. 4.3:1 on card in light (source value): icons and 14px+ semibold only.'],
  ['warn', '#c2552d', '#ef8a62', 'Over-limit counters, reported state, warnings.'],
  ['error-bg', '#fdf0eb', '#3a1f16', 'Form error box background.'],
  ['error-tx', '#9a3a1c', '#ffb59a', 'Form error box text.'],
  ['error-line', '#f3cfc0', '#5a2e20', 'Form error box border.'],
  ['glow', '#f2b04e', '#f2b04e', 'The "light" motif: hero lights, lit dots, toast dot, embers. Decoration only, never text.'],
  ['glow-soft', '#fff4dc', '#3b2e17', 'Brief highlight wash on a newly added row.'],
  ['ink-inverse', '#1d1a16', '#f4eee6', 'Toast and selected-chip background (inverse surface).'],
  ['on-inverse', '#ffffff', '#1d1a16', 'Text on ink-inverse.'],
  ['scrim', 'rgba(29,26,22,.36)', 'rgba(0,0,0,.6)', 'Backdrop behind sheets and dialogs.'],
  ['accent', '{brand}', '{brand}', 'Local accent: a section (for example one topic or community) sets accent/soft to one of the hue pairs below; defaults to brand.'],
  ['soft', '{brand-soft}', '{brand-soft}', 'Local tint paired with accent.'],
  ['hue-indigo', '#2c4c93', '#8ea8e6', 'Section hue. Its sign, chip and reading-card line and title only.'],
  ['hue-indigo-soft', '#eef2fa', '#1c2438', 'Tint of hue-indigo: icon tiles, dedication box.'],
  ['hue-oxblood', '#86362b', '#e39a8e', 'Section hue.'],
  ['hue-oxblood-soft', '#f7efe9', '#33201c', 'Tint of hue-oxblood.'],
  ['hue-teal', '#16675a', '#6cc7b4', 'Section hue.'],
  ['hue-teal-soft', '#ebf4f0', '#15302b', 'Tint of hue-teal.'],
  ['hue-rust', '#a93f18', '#f0956c', 'Section hue.'],
  ['hue-rust-soft', '#fbf0e8', '#36211a', 'Tint of hue-rust.'],
  ['hue-ochre', '#a26a00', '#e8b450', 'Section hue. 4.6:1 on card, 4.2:1 on its soft tint in light (source value): text on the tint at 18px+ only.'],
  ['hue-ochre-soft', '#fbf4e2', '#33290f', 'Tint of hue-ochre.'],
];

// --- contrast check ---
const hex = (h) => { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
const lum = (h) => { const [r, g, b] = hex(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const get = (n, t) => { const row = C.find((r) => r[0] === n); let v = row[t === 'light' ? 1 : 2]; if (v.startsWith('{')) return get(v.slice(1, -1), t); return v; };
const pairs = [['tx', 'bg'], ['tx-2', 'bg'], ['tx-3', 'bg'], ['tx-2', 'card'], ['tx-3', 'card'], ['tx', 'fill'], ['tx-2', 'fill'], ['brand-2', 'card'], ['brand-2', 'brand-soft'], ['on-brand', 'brand'], ['on-brand', 'brand-2'], ['on-inverse', 'ink-inverse'], ['error-tx', 'error-bg'], ['ok', 'card'], ['warn', 'card'],
  ...['indigo', 'oxblood', 'teal', 'rust', 'ochre'].flatMap((h) => [[`hue-${h}`, 'card'], [`hue-${h}`, `hue-${h}-soft`]])];
for (const t of ['light', 'dark']) {
  console.log(`--- ${t}`);
  for (const [f, b] of pairs) { const r = cr(get(f, t), get(b, t)); console.log(`${r < 4.5 ? '!!' : '  '} ${f} on ${b}: ${r.toFixed(2)}`); }
}

const tokens = {
  name: 'Lantern',
  version: 1,
  meta: { source: 'extracted', synced: '2026-12-12', note: 'Light theme extracted from a production site (Dec 2026); dark theme made for Lantern.' },
  color: {
    themes: [{ id: 'light', name: 'Light' }, { id: 'dark', name: 'Dark' }],
    tokens: C.map(([name, light, dark, usage]) => ({ name, value: { light, dark }, usage })),
  },
  type: {
    fonts: [
      { family: 'Figtree', file: 'fonts/figtree-latin-wght-normal.woff2', weight: '300 900', style: 'normal', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+20AC, U+2122, U+2212' },
      { family: 'Figtree', file: 'fonts/figtree-latin-ext-wght-normal.woff2', weight: '300 900', style: 'normal', unicodeRange: 'U+0100-024F, U+20A0-20CF' },
      { family: 'Marcellus', file: 'fonts/marcellus-latin-400-normal.woff2', weight: '400', style: 'normal', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215' },
      { family: 'Marcellus', file: 'fonts/marcellus-latin-ext-400-normal.woff2', weight: '400', style: 'normal', unicodeRange: 'U+0100-024F, U+0259, U+1E00-1EFF, U+20A0-20AB, U+20AD-20CF, U+2C60-2C7F, U+A720-A7FF' },
      { family: 'Amiri', file: 'fonts/amiri-arabic-400-normal.woff2', weight: '400', style: 'normal', unicodeRange: 'U+0600-06FF, U+0750-077F, U+FB50-FDFF, U+FE70-FEFF' },
    ],
    families: {
      text: '"Figtree", system-ui, -apple-system, "Segoe UI", sans-serif',
      serif: '"Marcellus", "Iowan Old Style", "Palatino Linotype", serif',
      arabic: '"Amiri", "Noto Naskh Arabic", "Geeza Pro", serif',
      deva: '"Tiro Devanagari Sanskrit", "Noto Serif Devanagari", "Kohinoor Devanagari", "Nirmala UI", "Mangal", serif',
      guru: '"Noto Serif Gurmukhi", "Noto Sans Gurmukhi", "Raavi", "Gurmukhi MN", "Nirmala UI", serif',
      urdu: '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Urdu Typesetting", "Amiri", serif',
    },
    groups: [
      { name: 'Display', family: 'text', styles: [
        { name: 'display', fontSize: '68px', lineHeight: 1.02, fontWeight: 700, letterSpacing: '-0.04em', sample: 'Light the way.', usage: 'Hero headline, centred. Fluid: clamp(40px, 5.6vw, 68px); 36–50px on phones. A second line in brand.' },
        { name: 'display-small', fontSize: '48px', lineHeight: 1.06, fontWeight: 700, letterSpacing: '-0.04em', sample: 'Your library', usage: 'Page hero on inner pages. clamp(32px, 4.4vw, 48px).' },
        { name: 'stat', fontSize: '28px', lineHeight: 1, fontWeight: 700, letterSpacing: '-0.03em', sample: '$17,006', usage: 'Prices and big numbers; tabular figures.' },
        { name: 'block-title', fontSize: '28px', lineHeight: 1.2, fontWeight: 650, letterSpacing: '-0.025em', sample: 'Today’s ranking', usage: 'Section titles. clamp(22px, 2.4vw, 28px).' },
        { name: 'card-title', fontSize: '20px', lineHeight: 1.25, fontWeight: 650, letterSpacing: '-0.02em', sample: 'Keep a space open', usage: 'Titles inside cards and forms.' },
        { name: 'side-title', fontSize: '19px', lineHeight: 1.25, fontWeight: 650, letterSpacing: '-0.02em', sample: 'Saved for later', usage: 'Column and list headings.' },
      ] },
      { name: 'Text', family: 'text', styles: [
        { name: 'lede', fontSize: '18.5px', lineHeight: 1.55, fontWeight: 400, sample: 'A calm, light system with one warm accent.', usage: 'Hero subline in tx-2, max 34em.' },
        { name: 'body', fontSize: '16px', lineHeight: 1.6, fontWeight: 400, sample: 'Every small light adds up.', usage: 'Default text; 15.5px under 720px.' },
        { name: 'button', fontSize: '15.5px', lineHeight: 1.2, fontWeight: 600, sample: 'Get started', usage: 'Button labels; 14–14.5px on small buttons.' },
        { name: 'label', fontSize: '14px', lineHeight: 1.4, fontWeight: 600, sample: 'Your message', usage: 'Form labels in tx-2.' },
        { name: 'meta', fontSize: '13px', lineHeight: 1.4, fontWeight: 400, sample: 'Asha · 41 liked this · 6 days left', usage: 'Row meta in tx-3; first item tx-2 600.' },
        { name: 'caption', fontSize: '12.5px', lineHeight: 1.5, fontWeight: 400, sample: 'Posts are removed after 7 days.', usage: 'Fine print, table headers, counters.' },
        { name: 'tab', fontSize: '11px', lineHeight: 1.2, fontWeight: 500, sample: 'Saved', usage: 'Bottom tab-bar labels only.' },
      ] },
      { name: 'Serif', family: 'serif', styles: [
        { name: 'reading-title', fontSize: '36px', lineHeight: 1.15, fontWeight: 400, sample: 'A quiet morning', usage: 'Title of a text to read, in accent. clamp(28px, 3vw, 36px).' },
        { name: 'quote-large', fontSize: '32px', lineHeight: 1.45, fontWeight: 400, sample: 'Small lights add up.', usage: 'A single quote shown alone.' },
        { name: 'reading', fontSize: '24px', lineHeight: 1.75, fontWeight: 400, sample: 'Slow down and let the words land.', usage: 'Long-form reading text. clamp(20px, 2.1vw, 24px).' },
        { name: 'quote', fontSize: '17.5px', lineHeight: 1.45, fontWeight: 400, sample: 'Thank you for keeping the lights on', usage: 'People’s own words in rows and cards: always the serif, so they read as distinct from the interface.' },
      ] },
      { name: 'Scripts', family: 'arabic', styles: [
        { name: 'arabic', family: 'arabic', fontSize: '36px', lineHeight: 1.9, fontWeight: 400, sample: 'أهلاً وسهلاً', usage: 'Arabic text (Amiri). clamp(28px, 3.4vw, 36px).' },
        { name: 'devanagari', family: 'deva', fontSize: '27px', lineHeight: 1.85, fontWeight: 400, sample: 'नमस्ते', usage: 'Hindi, Marathi, Sanskrit and more in Devanagari (system fonts).' },
        { name: 'gurmukhi', family: 'guru', fontSize: '27px', lineHeight: 1.85, fontWeight: 400, sample: 'ਜੀ ਆਇਆਂ ਨੂੰ', usage: 'Punjabi in Gurmukhi (system fonts).' },
        { name: 'urdu', family: 'urdu', fontSize: '23px', lineHeight: 2.1, fontWeight: 400, sample: 'خوش آمدید', usage: 'Urdu in Nastaliq (system fonts).' },
      ] },
    ],
  },
  spacing: { tokens: [
    ['space-4', '4px', 'Hairline gaps: between label and value in a stat.'],
    ['space-6', '6px', 'Chip rows, tight icon+text pairs.'],
    ['space-8', '8px', 'Gap between rows in a list; small inner gaps.'],
    ['space-10', '10px', 'Button groups, hero action rows.'],
    ['space-12', '12px', 'Card grids on phones; small card padding.'],
    ['space-14', '14px', 'Gap between the parts of a row (rank, text, actions).'],
    ['space-16', '16px', 'Row padding; form label top margin.'],
    ['space-22', '22px', 'Form and side-card padding; column gap.'],
    ['space-24', '24px', 'Card padding; layout gap.'],
    ['space-28', '28px', 'Page-side padding at desktop (fluid 16–28px); prose padding.'],
    ['space-48', '48px', 'Space above a section on phones.'],
    ['space-80', '80px', 'Space above a section on desktop (fluid 48–80px).'],
    ['wrap', '1120px', 'Max content width.'],
    ['tabbar-h', '64px', 'Height of the phone tab bar; pad the body by it.'],
  ].map(([name, value, usage]) => ({ name, value, usage })) },
  radius: { tokens: [
    ['r-xs', '8px', 'Rank badges, focus outlines, small inner tiles.'],
    ['r-sm', '12px', 'Inputs, icon tiles, pick tiles, error boxes.'],
    ['r-md', '16px', 'Rows, toasts, menus, tables, small cards.'],
    ['r', '20px', 'Cards: offers, space cards, forms, prose.'],
    ['r-lg', '26px', 'Hero cards: the main form, the reading card, sheets.'],
    ['pill', '999px', 'Buttons, chips, segmented controls, nav links.'],
  ].map(([name, value, usage]) => ({ name, value, usage })) },
  shadow: { tokens: [
    { name: 'shadow', value: { light: '0 1px 2px rgba(40,30,20,.04), 0 8px 24px -16px rgba(40,30,20,.18)', dark: '0 1px 2px rgba(0,0,0,.3), 0 8px 24px -16px rgba(0,0,0,.6)' }, usage: 'Raised selected segment; light lift.' },
    { name: 'shadow-2', value: { light: '0 2px 4px rgba(40,30,20,.04), 0 24px 48px -24px rgba(40,30,20,.28)', dark: '0 2px 4px rgba(0,0,0,.3), 0 24px 48px -24px rgba(0,0,0,.7)' }, usage: 'Hero form card and hovered cards. Cards at rest use only the hairline.' },
    { name: 'shadow-menu', value: { light: '0 24px 50px -18px rgba(40,30,20,.35)', dark: '0 24px 50px -18px rgba(0,0,0,.75)' }, usage: 'Menus and popovers (with the hairline).' },
    { name: 'shadow-toast', value: { light: '0 20px 40px -18px rgba(30,20,10,.5)', dark: '0 20px 40px -18px rgba(0,0,0,.8)' }, usage: 'Toasts.' },
    { name: 'shadow-fab', value: { light: '0 10px 20px -8px rgba(212,97,58,.6)', dark: '0 10px 20px -8px rgba(227,116,76,.5)' }, usage: 'The raised main button in the tab bar.' },
  ] },
};
writeFileSync(new URL('tokens.json', out), JSON.stringify(tokens, null, 2));
console.log('wrote tokens.json');
