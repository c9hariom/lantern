// Writes components/<Comp>/preview.html + README.md for Lantern, and the icon SVGs in assets/Icons/.
// Usage: node scripts/gen-components.mjs [outDir] [iconsDir]   (defaults: ./project, assets/Icons)
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const { icon } = await import(new URL('icons.mjs', import.meta.url).href);
const out = resolve(process.argv[2] || resolve(here, 'project'));
const put = (p, s) => { const f = resolve(out, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const I = (n) => icon(n);
// Lucide-style extras drawn for Lantern.
const extra = {
  search: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  sun: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  globe: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  cookie: '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5z"/><path d="M8.5 9.5h.01M15.5 15.5h.01M10 15h.01M12.5 12h.01"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
};
// Five sample sections, each with its own hue pair.
const hues = [['indigo', 'Design'], ['oxblood', 'Writing'], ['teal', 'Health'], ['rust', 'Cooking'], ['ochre', 'Travel']];
const hv = (h) => `--accent:var(--hue-${h});--soft:var(--hue-${h}-soft)`;
const dot = '<span class="glyph"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/></svg></span>';

const C = {};
const comp = (name, group, height, html, readme) => { C[name] = { group, height, html, readme }; };

// ---------------- Actions ----------------
comp('Button', 'Actions', 150, `<div class="ds-stage">
  <button class="btn btn--primary">${I('plus')} New post</button>
  <button class="btn btn--ghost">See all topics</button>
  <button class="btn btn--primary btn--sm">Claim #1</button>
  <button class="btn btn--soft">Like</button>
  <button class="btn btn--soft" disabled>Liked</button>
  <button class="btn btn--primary" disabled>Claim rank</button>
</div>`, `# Button
Pill buttons in four kinds: primary (brand), ghost (white with a hairline), soft (brand tint, for an action repeated on every row) and small.

- **Primary** \`btn btn--primary\`: one per view, the main action. White on \`brand\` is 3.8:1 in light, so keep the label 15px semibold or larger (the default is 15.5px/600).
- **Ghost** \`btn btn--ghost\`: secondary action beside a primary.
- **Soft** \`btn btn--soft\`: the action repeated on rows. Disabled turns \`fill\` with \`tx-3\` text, and the label changes to the done state ("Liked").
- **Small** \`btn--sm\` in the top bar; \`btn--block\` for full-width form submits.
- A disabled primary turns \`brand-soft\` with \`brand-2\` text, so it still reads as "the action", just not ready.
- Icons are 18px Lucide strokes before the label. Press scales to .97.`);

comp('IconButton', 'Actions', 90, `<div class="ds-stage">
  <button class="iconbtn" aria-label="Share">${extra.share}</button>
  <button class="iconbtn" aria-label="Report">${I('flag')}</button>
  <button class="iconbtn is-done" aria-label="Reported" disabled>${I('flag')}</button>
  <button class="iconbtn iconbtn--filled" aria-label="Close">${I('x')}</button>
  <button class="playbtn" aria-label="Play">${I('play')}</button>
  <button class="playbtn is-on" style="${hv('teal')}" aria-label="Pause">${I('pause')}</button>
</div>`, `# IconButton
Round 38px icon-only buttons for row actions (share, report, download), plus a filled 36px variant for close, and a play button.

- Always give an \`aria-label\` and a \`title\`.
- \`is-done\` tints the icon \`warn\` (for example, after reporting).
- \`playbtn is-on\` fills with the local \`accent\` and a soft halo: the one place a section's hue shows on a control.`);

comp('LinkActions', 'Actions', 80, `<div class="ds-stage">
  <a class="seeall" href="#">See all posts ${I('arrow-right')}</a>
  <button class="linkbtn">Not now</button>
  <button class="sharebtn sharebtn--outline">${extra.share} Share</button>
  <button class="sharebtn">${extra.share} Share this page</button>
</div>`, `# LinkActions
Quiet text actions: "See all →" (the arrow nudges right on hover), an underlined link button, and the share button, plain or outlined. Use these for anything that isn't the main action on screen.`);

// ---------------- Navigation ----------------
comp('TopBar', 'Navigation', 140, `<header>
  <div class="top__in">
    <a class="brand" href="#"><span>Lan<b>t</b>ern</span></a>
    <nav class="top__nav"><a href="#">Board</a><a href="#">Topics</a><a href="#" aria-current="page">Saved</a><a href="#">Support</a></nav>
    <button class="iconbtn" type="button" aria-label="Play music">${I('music-2')}</button>
    <details class="langmenu"><summary class="langmenu__btn" aria-label="Language: English">${I('languages')}<span class="langmenu__code">EN</span></summary><ul class="langmenu__list" aria-label="Language"><li><a href="#" aria-current="true"><span lang="en">English</span>${I('check')}</a></li><li><a href="#"><span lang="es">Español</span></a></li><li><a href="#"><span lang="hi">हिन्दी</span></a></li><li><a href="#"><span lang="ar" dir="rtl">العربية</span></a></li><li><a href="#"><span lang="zh">中文</span></a></li></ul></details>
    <a class="btn btn--primary btn--sm" href="#">${I('plus')} New post</a>
  </div>
  <nav class="subnav">${hues.map(([h, n], i) => `<a href="#" style="${hv(h)}"${i === 2 ? ' aria-current="page"' : ''}>${dot}${n}</a>`).join('')}</nav>
</header>`, `# TopBar
A sticky bar: the wordmark (one letter in \`brand\`), up to four text links, one primary button, and a row of section chips (\`subnav\`) under it.

- The background is \`bg\` at 86% with a 14px blur; the bottom border appears once the page scrolls.
- Up to two icons sit just before the primary button, such as sound and the LangMenu. They stay on phones.
- Below 1024px the links hide and the TabBar takes over. Keep one more icon at the top right for the link the tab bar doesn't hold.
- Each section chip shows a sign in its own hue. The current one is inverse (\`ink-inverse\`).
- The wordmark is plain type: Figtree 700 21px, -.03em tracking, one letter in \`brand\`. Swap in your own.`);

comp('TabBar', 'Navigation', 110, `<nav class="tabbar" style="margin-top:30px">
  <a class="tab" href="#"><span class="tab__icon">${I('house')}</span>Home</a>
  <a class="tab" href="#"><span class="tab__icon">${I('trending-up')}</span>Board</a>
  <a class="tab" href="#"><span class="tab__fab">${I('plus')}</span>New</a>
  <a class="tab" href="#"><span class="tab__icon">${I('layout-grid')}</span>Topics</a>
  <a class="tab" href="#" aria-current="page"><span class="tab__icon">${I('feather')}</span>Saved</a>
</nav>`, `# TabBar
Phone and tablet navigation (below 1024px): five tabs with the main action raised in the middle as a brand-coloured disc.

- Fixed to the bottom. Pad the body by \`tabbar-h\` plus the bottom safe-area inset.
- Labels are 11px. The current tab turns \`tx\` and semibold.
- The raised button sits on a 4px \`card\` ring so it cuts out of the bar.`);

comp('Chips', 'Navigation', 120, `<div class="ds-col">
  <div class="chips"><a class="chip" href="#" aria-current="page">All</a>${hues.slice(0, 4).map(([h, n]) => `<a class="chip" href="#" style="${hv(h)}">${dot}${n}</a>`).join('')}</div>
  <div class="periods"><a href="#">Today</a><a href="#" aria-current="page">This week</a><a href="#">All time</a></div>
</div>`, `# Chips
Filter chips (filled \`fill\`; the current one inverse) and a segmented control for choosing a time period (\`periods\`, the current segment raised on \`card\` with \`shadow\`).

- Chips can carry a 16px sign in their section's hue (set \`--accent\` on the chip).
- On phones, put the period choice behind a filter button with a small menu, and turn the chips into 42px icon-only circles.`);

comp('Segmented', 'Navigation', 80, `<div class="ds-stage"><nav class="seg"><a href="#" aria-current="page">${I('sparkles')} All-time</a><a href="#"><span class="livedot"></span> Today</a></nav></div>`, `# Segmented
A two-way switch on a white pill with a hairline. The chosen side is filled \`brand\`. The idea comes from outbid.lol.

- Use it for exactly two views of the same list. For three or more, use \`periods\` (Chips).
- A small live dot (\`livedot\`) marks a view that changes in real time.`);

comp('CategoryTray', 'Navigation', 80, `<div class="ds-col"><nav class="tray">
  <a href="#" aria-current="page">${I('layout-grid')} All</a><a href="#">${I('trending-up')} Trending</a><a href="#">${I('heart')} Wellbeing</a><a href="#">${I('sparkles')} Ideas</a><a href="#">${I('clock')} Habits</a><a href="#">${I('feather')} Writing</a>
  <a class="tray__end" href="#">${I('layout-grid')} Explore</a>
</nav></div>`, `# CategoryTray
A row of category links inside one soft rounded band that scrolls sideways, with "Explore" pinned at the end. The idea comes from outbid.lol.

- Icons are \`brand\` and the current item fills \`brand\`. Use it for many categories (more than six). For a handful of sections, use Chips.
- Hover lifts an item onto \`card\`. The scrollbar is hidden, so let the last visible item be cut off to show the row scrolls.`);

comp('SearchBar', 'Navigation', 80, `<div class="ds-col"><label class="searchbar">${extra.search}<input placeholder="Search posts and topics…"><kbd>/</kbd></label></div>`, `# SearchBar
A search field that drops under the top bar when the search icon is pressed, drawn with a \`brand\` ring and a \`brand-soft\` halo. The idea comes from outbid.lol.

- Open it focused, close it on Escape, and let \`/\` open it from anywhere.
- Keep the query out of page titles and analytics.`);

comp('ThemeToggle', 'Navigation', 80, `<div class="ds-stage"><div class="themetoggle" role="group" aria-label="Theme"><button aria-pressed="true" aria-label="Light">${extra.sun}</button><button aria-pressed="false" aria-label="Dark">${extra.moon}</button></div></div>`, `# ThemeToggle
Switches between the Light and Dark themes: set \`data-theme="dark"\` on \`<html>\` and remember the choice in localStorage.

Default to the system preference (\`prefers-color-scheme\`) until the person chooses.`);

// ---------------- Hero ----------------
comp('Hero', 'Hero', 330, `<section class="hero">
  <i class="light" style="--x:12%;--y:30%"></i><i class="light" style="--x:22%;--y:70%;--sz:7px"></i><i class="light" style="--x:84%;--y:24%"></i><i class="light" style="--x:90%;--y:64%;--sz:4px"></i><i class="light" style="--x:70%;--y:86%"></i>
  <span class="eyebrow">${I('sparkles')} A calm place to share small things</span>
  <h1 class="display">Light the way.<span>Share a little.</span></h1>
  <p class="lede">Write it in a few words. For a week, people read it and add their own light.</p>
  <ul class="proof"><li><strong>180</strong> posts this week</li><li><strong>3,613</strong> likes</li><li>no sign-up needed</li></ul>
</section>`, `# Hero
Centred words on the plain page: an eyebrow pill, the display headline (second line in \`brand\`), a lede in \`tx-2\`, and a row of live numbers. A few warm lights (\`glow\`) sit faintly around it.

- No picture or scene behind the words: the lights are the only decoration. Keep them under a dozen, small and still.
- Display: Figtree 700, clamp(40px, 5.6vw, 68px), tracking -.04em, leading 1.02.
- The proof row uses real numbers only.`);

comp('AmountStepper', 'Hero', 110, `<div class="ds-col" style="justify-items:center">
  <h2 class="stepper">Claim #1 for <button class="stepper__btn" aria-label="One dollar less">−</button><label class="stepper__amt">$<input value="17006" inputmode="numeric" aria-label="Amount in dollars"></label><button class="stepper__btn" aria-label="One dollar more">+</button></h2>
</div>`, `# AmountStepper
A price set inside a headline, nudged by one with − and + discs. The idea comes from outbid.lol's "Claim #1 for $X".

- The amount is a real text input (\`inputmode="numeric"\`). Its minimum is the price to beat plus one, and − stops there.
- Pair it with a full-width primary button that names the result ("Claim #1"). The button stays disabled (\`brand-soft\`) until the form is valid.
- Numbers use tabular figures so the headline doesn't jitter.`);

// ---------------- Forms ----------------
comp('FormCard', 'Forms', 470, `<div class="ds-col" style="max-width:620px"><form class="formcard">
  <h2 class="formcard__title">Share something small</h2>
  <fieldset class="picker"><legend>Topic</legend>${hues.map(([h, n], i) => `<label class="tilepick" style="${hv(h)}"><input type="radio" name="f"${i === 0 ? ' checked' : ''}>${dot}<span>${n}</span></label>`).join('')}</fieldset>
  <label class="field"><span>Your message</span><div class="paper"><textarea class="textarea" placeholder="A few words are enough"></textarea><span class="paper__count">0 / 25 words</span></div></label>
  <label class="field"><span>Name to show <span class="optional">optional</span></span><input class="input" placeholder="Anonymous"></label>
  <button class="btn btn--primary btn--block" style="margin-top:18px">Post it</button>
  <p class="formcard__note">${I('shield-check')} Anonymous. Removed after 7 days.</p>
</form></div>`, `# FormCard
A one-step form card: a picker drawn as tiles, a short text box with a word counter, an optional name, a full-width primary button and a reassurance line.

- The card is \`card\` with \`r-lg\`, \`shadow-2\` and a hairline. The same card works inside a Sheet.
- Tiles (\`tilepick\`) are radios. The checked one turns white with a 2px ring in its own hue, drawn by the input itself, so Firefox needs no \`:has()\`.
- Text boxes have fixed heights (88px). The counter turns \`warn\` past the limit.`);

comp('Fields', 'Forms', 330, `<div class="ds-col">
  <label class="field"><span>Your name <span class="optional">optional</span></span><input class="input" placeholder="Anonymous"></label>
  <label class="inputicon">${extra.globe}<input class="input" placeholder="Your link or @handle"></label>
  <div class="amountin"><span>$</span><input value="8" aria-label="Amount"></div>
  <label class="check"><input type="checkbox" checked> Show my name with this</label>
  <p class="formerror">Please keep it to 25 words.</p>
</div>`, `# Fields
Inputs on \`card\` with a \`line-2\` border and \`r-sm\` corners. Focus turns the border \`brand\` and adds a 4px \`brand-soft\` halo. Labels are 14px semibold in \`tx-2\`, with "optional" in \`tx-3\`.

- \`inputicon\`: a pill input with a leading icon in a small \`fill\` disc.
- \`amountin\`: the currency sign fixed to the left of a number.
- Checkboxes and radios use \`accent-color: brand\`.
- Errors appear above the form in the \`error-*\` box. Never rely on colour alone: say what to fix.`);

// ---------------- Content ----------------
comp('TopicCard', 'Content', 260, `<div class="ds-stage" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr))">${hues.slice(0, 3).map(([h, n], i) => `<a class="topic" href="#" style="${hv(h)}"><span class="topic__icon">${dot}</span><span class="topic__name">${n}</span><span class="topic__line">Today: note ${i + 12} of 100</span><span class="topic__count">${[42, 31, 27][i]} posts this week</span></a>`).join('')}</div>`, `# TopicCard
A white card for one section: its sign on a tile in its own tint, the name, one line, and a count.

- The section hue appears only on the icon tile. The card itself stays neutral.
- On hover it lifts 3px and gains \`shadow-2\`. On phones the row scrolls sideways at 70% card width.`);

comp('OfferCard', 'Content', 300, `<div class="ds-stage" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr))">
  <article class="offer"><div class="offer__top"><span class="offer__icon">${I('hand-heart')}</span><p class="offer__price">from <strong>$2</strong></p></div><h3 class="offer__title">Feature a post</h3><p class="offer__what">Pin your post at the top of one topic for today.</p><div class="picks">${hues.slice(0, 3).map(([h, n], i) => `<a class="pick" href="#" style="${hv(h)}">${dot}<span>${n}</span><em>${i ? 'Be the first today' : '3 today'}</em></a>`).join('')}</div></article>
  <article class="offer is-full"><div class="offer__top"><span class="offer__icon">${I('heart-handshake')}</span><p class="offer__price">from <strong>$1</strong></p></div><h3 class="offer__title">Keep a space open</h3><p class="offer__what">Full this week. Opens again on Monday.</p></article>
</div>`, `# OfferCard
A paid offer: an icon tile in \`brand-soft\`, the price at the top right, title, one sentence, and a row of pick tiles (one per section) that tint to the section on hover.

- Prices are real and shown up front. \`is-full\` turns the card into a dashed outline.
- Pick tiles show availability under the name in \`tx-3\` ("3 today", "Be the first today").`);

comp('Steps', 'Content', 190, `<div class="ds-col" style="max-width:none"><ol class="steps"><li><span>1</span><strong>Write it</strong>In 25 words or fewer.</li><li><span>2</span><strong>Pick a topic</strong>It joins today’s board.</li><li><span>3</span><strong>People respond</strong>For 7 days, then it is removed.</li></ol></div>`, `# Steps
Three numbered cards that explain a flow. The numbers sit in \`brand-soft\` discs. Use one line per step, and stack them on phones.`);

comp('ReadingCard', 'Content', 500, `<div class="ds-col" style="max-width:680px"><article class="reading" style="${hv('indigo')}">
  <p class="reading__kicker">Today’s reading · 12 of 100</p>
  <h2 class="reading__title">A quiet morning</h2>
  <p class="reading__text">Slow down. Read the whole sentence, and let the words land before the next one.</p>
  <p class="reading__text reading__text--arabic" dir="rtl" lang="ar">أهلاً وسهلاً</p>
  <p class="reading__source">Short note, written for this example</p>
  <div class="highlight"><div class="highlight__top"><p>Today’s reading is shared for <strong>my team</strong>, from Ravi</p><span class="highlight__amt">$8</span></div><p class="highlight__others">Also shared by <a href="#">Asha, Tom, Leah &amp; 4 more</a></p><div class="highlight__actions"><a class="btn btn--primary btn--sm" href="#">Top spot for $9</a><a href="#">or add yours</a></div></div>
</article></div>`, `# ReadingCard
A white card for a text to read slowly: a short line in the section hue at the top, the title in the serif in \`accent\`, the text in the serif at 20–24px with 1.75 leading, then its source.

- Scripts get their own families and sizes: \`reading__text--arabic\` (Amiri), plus the Devanagari, Gurmukhi and Urdu stacks (see Typography). Set \`dir\` and \`lang\`.
- \`highlight\` under it: the top entry in full with its amount, others by name, then the next price. Its wash and border use \`brand\`.`);

// ---------------- Lists ----------------
comp('ItemRow', 'Lists', 260, `<div class="ds-col"><ol class="items">
  <li class="item"><span class="item__light is-lit"></span><div><p class="item__text">Thank you for keeping the lights on</p><p class="item__meta"><span>Grace</span><span>41 said thank you</span><span>7 days left</span></p></div><div class="item__actions"><button class="btn btn--soft" disabled>Liked</button><button class="iconbtn" aria-label="Share">${extra.share}</button></div></li>
  <li class="item"><span class="item__light"></span><div><p class="item__text">A good week starts with one small thing</p><p class="item__meta"><span>Asha</span><span>12 said thank you</span><span>Last day here</span></p></div><div class="item__actions"><button class="btn btn--soft">Like</button><button class="iconbtn" aria-label="Share">${extra.share}</button></div></li>
  <li class="item item--new"><span class="item__light"></span><div><p class="item__text">Coffee with an old friend today</p><p class="item__meta"><span>Anonymous</span><span>Just now</span></p></div><div class="item__actions"><button class="btn btn--soft">Like</button></div></li>
</ol></div>`, `# ItemRow
One person's words in a row: a small light (lit in \`glow\` once you've acted on it), the words in the serif, a meta line, and the row's actions.

- People's words are always set in the serif (\`quote\` style) and interface text in Figtree, so the two never blur.
- Meta: the first item (name) is \`tx-2\` semibold, the rest \`tx-3\`.
- A just-added row washes \`glow-soft\`. In a narrow column (under 460px) the actions drop under the text.`);

comp('RankList', 'Lists', 250, `<div class="ds-col"><ol class="items">${[['1', 'Thank you for keeping the lights on', '41'], ['2', 'A good week starts with one small thing', '33'], ['3', 'Coffee with an old friend today', '29'], ['4', 'Finished my first 10k', '18']].map(([r, t, n]) => `<li class="item rank__row"><span class="rank__num">${r}</span><p class="item__text" style="margin:0">${t}</p><p class="rank__count"><strong>${n}</strong> likes today</p><div class="item__actions"><button class="btn btn--soft">Like</button></div></li>`).join('')}</ol></div>`, `# RankList
A ranked board of people's words: the rank number (the top three in \`brand\`), the words in the serif, a count, and an action. Row #1 gets a \`brand-soft\` wash from the left. On phones the count and action fall under the words.`);

comp('Podium', 'Lists', 380, `<div class="ds-col"><ol class="podium">${[['1', 'Northwind Notes', 'Plain notes that sync everywhere.', '$17,001', 'sparkles'], ['2', 'Fieldday', 'Plan a team day in ten minutes.', '$16,000', 'trending-up'], ['3', 'Kettle', 'A timer that knows your recipes.', '$14,028', 'heart-handshake'], ['4', 'Postmark Studio', 'Send letters from your browser.', '$13,005', 'clock']].map(([r, t, s, a, ic]) => `<li class="podium__row"><span class="podium__icon">${I(ic)}</span><p class="podium__title"><b>#${r}</b>${t}</p><span class="podium__amt">${a}</span><p class="podium__sub">${s}</p><p class="podium__meta"><strong>Tools</strong><span>3 months ago</span><span>12,048 clicks</span><span>see details</span></p></li>`).join('')}</ol>
<div class="rankdiv"><span>Top 20</span></div></div>`, `# Podium
A ranked list where #1, #2 and #3 sit on \`brand\` washes that fade with rank (22%, 13%, 7%), and #4 onward become plain rows with a hairline. The rank and amount are in \`brand-2\`. The idea comes from outbid.lol's leaderboard.

- Title and description truncate to one line each. The meta line holds category (bold), age, count, and a details link.
- \`rankdiv\` marks a milestone in a long list ("Top 20") with a pill on a tinted hairline.
- Use it for paid or competitive rankings. For people's words, use RankList, which keeps them in the serif.`);

comp('Places', 'Lists', 230, `<div class="ds-col"><div class="places__track">
  <figure class="place is-first"><span class="place__rank">#1</span><div><p class="place__quote">“For everyone starting something new”</p><p class="place__by">Ravi</p></div><span class="place__amt">$25</span></figure>
  <figure class="place"><span class="place__rank">#2</span><div><p class="place__quote">“Keep going, it adds up”</p><p class="place__by">Leah</p></div><span class="place__amt">$12</span></figure>
</div><div class="places__dots"><button class="places__dot" aria-current="true"></button><button class="places__dot"></button><button class="places__dot"></button></div>
<div class="places__claim"><a class="btn btn--primary btn--sm" href="#">Claim #1 for $26</a><p>or <a href="#">support this space</a></p></div></div>`, `# Places
A sideways carousel of up to five places (#1 to #5). #1 has a \`brand\` border, wash and badge, and the next card peeks in from the right. A "Claim #1 for (top + 1)" offer sits below.

- Let people opt in to each field (words, name, amount). A hidden amount shows an eye-off disc instead of the number.
- Dots: the current one stretches to 18px in \`tx\`.`);

comp('Ticker', 'Lists', 220, `<div class="ds-col"><div class="sechead"><h3>Latest activity</h3><a href="#">See all ${I('arrow-right')}</a></div>
<div class="ticker"><div class="ticker__item"><p>A new post joined Health</p><small>at <b>#1766</b> · 5 min ago</small></div><div class="ticker__item"><p>Someone featured today’s reading</p><small><b>$8</b> · 12 min ago</small></div><div class="ticker__item"><p>3 people liked a post</p><small>1 hour ago</small></div><div class="ticker__fade"><button class="ticker__more">Show more</button></div></div></div>`, `# Ticker
The latest few events in one soft \`fill\` card, each on a white strip, fading out into a "Show more" button. It comes with a section head (\`sechead\`): a live dot, the title, and "See all". The idea comes from outbid.lol.

- Show three to five items. Newest first, times relative.
- Describe actions; don't quote people's words in a feed that is easy to screenshot.`);

comp('RankTable', 'Lists', 250, `<div class="ds-col"><div class="tablewrap"><table class="ranktable"><thead><tr><th>Place</th><th>Supporter</th><th>Topic</th><th style="text-align:right">Gift</th><th><span class="vh">Claim</span></th></tr></thead><tbody>
<tr class="is-podium"><td class="ranktable__rank">#1</td><td class="ranktable__who">Ravi</td><td>Cooking</td><td class="ranktable__amt">$25</td><td><a class="ranktable__btn" href="#">Claim <span>$26</span></a></td></tr>
<tr class="is-podium"><td class="ranktable__rank">#2</td><td class="ranktable__who">Leah</td><td>Design</td><td class="ranktable__amt">$12</td><td><a class="ranktable__btn" href="#">Claim <span>$13</span></a></td></tr>
<tr><td class="ranktable__rank">#4</td><td class="ranktable__who">Anonymous</td><td>Health</td><td class="ranktable__amt" style="color:var(--tx-3)">hidden</td><td><a class="ranktable__btn" href="#">Claim <span>$9</span></a></td></tr>
</tbody></table></div></div>`, `# RankTable
A ranked table on a white card with a hairline. Header text is 12.5px \`tx-3\`, rows are separated by \`line\`, and the first row is washed \`brand-soft\`.

- Numbers are tabular and right-aligned. Each row ends with a pill action showing its price in \`brand-2\`.
- Under 560px, tighten the padding and show a section's sign only.`);

comp('EmptyState', 'Lists', 100, `<div class="ds-col"><p class="empty">Nothing saved this week. <a href="#">Share something</a> and it will be listed here.</p></div>`, `# EmptyState
A dashed \`line-2\` box with one sentence saying what will appear here, and a link to make it happen.`);

// ---------------- Feedback ----------------
comp('Toast', 'Feedback', 140, `<div class="ds-col"><div class="toast">Saved. Thank you. <button class="toast__close" aria-label="Close">×</button></div><div class="toast toast--warn">Slow down a little, then try again. <button class="toast__close" aria-label="Close">×</button></div></div>`, `# Toast
A short message in an inverse pill at the bottom centre (above the tab bar on phones). A \`glow\` dot leads it, or \`warn\` for problems. It leaves by itself after a few seconds and has a close button.`);

comp('ShareMenu', 'Feedback', 220, `<div class="ds-stage"><div class="sharemenu"><a href="#"><span class="dot" style="background:var(--ok)"></span>WhatsApp</a><a href="#"><span class="dot" style="background:var(--hue-indigo)"></span>Facebook</a><a href="#"><span class="dot" style="background:var(--tx)"></span>X</a><button class="copied">${I('check')} Link copied</button></div></div>`, `# ShareMenu
A small menu that opens from a share button: one row per destination, each with a coloured dot, then "Copy link", which confirms in \`ok\`. Use the system share sheet (\`navigator.share\`) where the browser has one, and this menu otherwise.`);

comp('Sheet', 'Feedback', 300, `<div class="backdrop"><div class="sheet"><button class="sheet__close" aria-label="Close">${I('x')}</button><div class="formcard" style="box-shadow:var(--shadow-2)"><h2 class="formcard__title">New post</h2><label class="field"><span>Your message</span><textarea class="textarea" placeholder="A few words"></textarea></label><button class="btn btn--primary btn--block" style="margin-top:16px">Post it</button></div></div></div>`, `# Sheet
A \`<dialog>\` that holds a form card: centred on desktop, a bottom sheet on phones (top corners only, sliding up). The backdrop is \`scrim\` with a 4px blur. Close on Escape, on a backdrop click, or with the round close button.`);

comp('Consent', 'Feedback', 190, `<div class="ds-stage"><div class="consent"><div class="consent__head">${extra.cookie}<div><h4>This site uses cookies</h4><p>Only to count visits, never for ads. <a href="#">Privacy</a></p></div></div><div class="consent__actions"><button>${I('x')} Reject</button><button>${I('check')} Accept</button></div></div></div>`, `# Consent
A small card at the bottom left with two equal buttons, Reject first. The layout idea comes from outbid.lol.

- Equal weight is the point: no brand-coloured Accept.
- Until the person chooses, analytics run in denied mode.`);

// ---------------- Languages (0.4) ----------------
comp('LangMenu', 'Navigation', 300, `<div class="ds-stage" style="align-items:flex-start">
  <details class="langmenu" open><summary class="langmenu__btn" aria-label="Language: English">${I('languages')}<span class="langmenu__code">EN</span></summary><ul class="langmenu__list langmenu__list--static" aria-label="Language"><li><a href="#" aria-current="true"><span lang="en">English</span>${I('check')}</a></li><li><a href="#"><span lang="es">Español</span></a></li><li><a href="#"><span lang="hi">हिन्दी</span></a></li><li><a href="#"><span lang="ar" dir="rtl">العربية</span></a></li><li><a href="#"><span lang="zh">中文</span></a></li></ul></details>
</div>`, `# LangMenu
A language switch for the TopBar: the Lucide \`languages\` icon and a two-letter code in a round button, which opens a list of languages, each written in its own language. The current one is bold with a \`brand\` tick.

- Built on \`<details>\`/\`<summary>\`, so it opens without script. Close it on Escape and on a click outside if you add script.
- Each name sits in a span with \`lang\` (and \`dir="rtl"\` for right-to-left languages) so screen readers say the name properly.
- Below 1024px the code hides and only the icon shows.
- The list opens toward the inline end and stays inside the page in both directions.
- For a page that is not translated, say so with a Note in the visitor's language.`);

comp('Prompt', 'Feedback', 200, `<div class="ds-stage"><div class="prompt prompt--static" role="dialog" aria-label="Language"><p class="prompt__q" lang="es">¿Ver este sitio en español?</p><p class="prompt__sub">See this site in Spanish?</p><div class="prompt__actions"><button class="btn btn--primary btn--sm" lang="es">Sí, en español</button><button class="prompt__no">No, gracias<small>Keep English</small></button></div></div></div>`, `# Prompt
A small card that slides up into the bottom corner (inline end) to offer one choice: the visitor's own language, an app, a new version. A question, a quieter line under it, a primary button and a plain "no".

- Show it once, after the page has settled, and remember the answer. Never stack two.
- When it offers a language, write the question in that language and the line under it in the current one.
- It slides 12px up and fades in (add \`is-in\`); no motion with reduced motion. On phones it spans the width above the TabBar.
- \`prompt--static\` places it in the page flow (for previews).`);

comp('Note', 'Feedback', 110, `<div class="ds-stage" style="max-width:560px"><p class="note">Esta página solo está disponible en inglés.</p></div>`, `# Note
One quiet line on a \`fill\` background, for something worth knowing but not a warning: "This page is only in English", "Prices include tax". Keep it to a sentence.`);

// ---------------- Footer and Sources (0.5) ----------------
comp('Footer', 'Navigation', 330, `<footer class="foot" style="padding-inline:20px">
  <div class="foot__grid">
    <div class="foot__about">
      <a class="brand" href="#"><span>Lan<b>t</b>ern</span></a>
      <p>Small notes on design, writing and health, every weekday.</p>
    </div>
    <nav class="foot__col" aria-labelledby="f-sections"><h2 id="f-sections">Sections</h2><ul>${hues.slice(0, 4).map(([, n]) => `<li><a href="#">${n}</a></li>`).join('')}</ul></nav>
    <nav class="foot__col" aria-labelledby="f-more"><h2 id="f-more">More</h2><ul><li><a href="#">Podcast</a></li><li><a href="#">Newsletter</a></li><li><a href="#">RSS</a></li></ul></nav>
    <nav class="foot__col" aria-labelledby="f-about"><h2 id="f-about">About</h2><ul><li><a href="#">About us</a></li><li><a href="#">Corrections</a></li><li><a href="#">Contact</a></li><li><a href="#">Privacy</a></li></ul></nav>
  </div>
  <div class="foot__base"><small>© 2026 Lantern. Free to read.</small><a href="#">Terms</a></div>
</footer>`, `# Footer
The end of every page: the wordmark with one line about the site, then up to four columns of links, and a base line for the copyright.

- \`foot\` sits on \`bg\` with a hairline on top. Inside, wrap it in your page width.
- \`foot__about\` holds the wordmark and one sentence (36 characters a line at most).
- Each \`foot__col\` is a \`<nav>\` with a short sentence-case heading in \`tx-3\` and a list of links in \`tx-2\` that turn \`tx\` and underline on hover.
- Below 720px the about block spans the width and the columns sit two by two.
- \`foot__base\` holds the copyright and one or two small links, in \`tx-3\`.
- With a TabBar, add \`foot--tabbar\` so the last line clears the bar on phones.`);

comp('Sources', 'News', 360, `<div class="ds-col" style="max-width:640px">
  <p class="sources__text">Most city heat plans have no budget. <a class="cite" href="#source-1">Dozens of cities have written one<sup><span class="vh">source </span>1</sup></a>, but <a class="cite" href="#source-2">few set money aside to run it<sup><span class="vh">source </span>2</sup></a>.</p>
  <section class="sources" aria-labelledby="src-h">
    <h2 id="src-h">Sources</h2>
    <p>Where every fact in this story comes from.</p>
    <ol>
      <li id="source-1"><a href="#">Heat action plans: a national review</a><small>Example Institute, 2026</small></li>
      <li id="source-2" class="is-focus"><a href="#">What heat plans cost, city by city</a><small>Example Research</small></li>
    </ol>
  </section>
</div>`, `# Sources
Show where facts come from: a fact with a source gets a quiet dotted underline and a small number, and the story ends with a numbered list of its sources.

- **In the text:** \`cite\` is a link around the fact, with \`<sup>\` holding the number (and a visually hidden "source" for screen readers). Dotted \`tx-3\` underline; solid \`brand\` on hover. Link it to the matching \`#source-n\`, or to the source itself.
- **The list:** \`sources\` holds a heading, one line under it, and an \`<ol>\`. Each item is the source's title as a link, with the publisher in a \`<small>\` under it. Give each item \`id="source-n"\`.
- The item a reader jumped to (\`:target\`, or \`is-focus\` from script) gets a \`fill\` background.
- The same list works inside a Sheet, for showing a story's sources without leaving the page.
- Call it "Sources", not a clever name: readers should know what it is at a glance.`);

// ---------------- News, Podcast, Sharing (0.2) ----------------
const { default: addNews } = await import(new URL('gen-news.mjs', import.meta.url).href);
addNews({ comp, I, extra, hv });

// ---------------- Community (0.7) ----------------
const { default: addCommunity } = await import(new URL('gen-community.mjs', import.meta.url).href);
addCommunity({ comp, I, extra, hv });
const { default: addNav } = await import(new URL('gen-nav.mjs', import.meta.url).href);
addNav({ comp, I, extra, hv });

for (const [name, c] of Object.entries(C)) {
  put(`components/${name}/preview.html`, `<!-- @dsCard group="${c.group}" height=${c.height} -->\n<div class="ds-root">\n${c.html}\n</div>\n`);
  put(`components/${name}/README.md`, c.readme + '\n');
}

// ---------------- icons as files (ink #1d1a16; inline them in code with currentColor) ----------------
const names = ['house', 'list', 'play', 'pause', 'volume-x', 'info', 'plus', 'hand-heart', 'flag', 'x', 'heart-handshake', 'sparkles', 'chevron-up', 'trending-up', 'layout-grid', 'heart', 'shield-check', 'clock', 'arrow-right', 'feather', 'list-filter', 'check', 'eye-off', 'volume-2', 'music-2', 'languages'];
for (const n of names) {
  const svg = icon(n).replace('class="ui-icon" ', 'xmlns="http://www.w3.org/2000/svg" width="24" height="24" ').replace('stroke="currentColor"', 'stroke="#1d1a16"').replace(/ aria-hidden="true" focusable="false"/, '');
  put(`${process.argv[3] || 'assets/Icons'}/${n}.svg`, svg + '\n');
}
// more Lucide icons and the brand marks (in their own colours) as files
const { brands, lucideMore } = await import(new URL('brand-icons.mjs', import.meta.url).href);
const iconDir = process.argv[3] || 'assets/Icons';
for (const [n, p] of Object.entries(lucideMore)) put(`${iconDir}/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1d1a16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>
`);
for (const [n, b] of Object.entries(brands)) put(`${iconDir}/brands/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><title>${b.title}</title><path fill="#${b.hex}" fill-rule="evenodd" d="${b.d}"/></svg>
`);
console.log(Object.keys(C).length, 'components;', names.length, 'icons ->', out);
