// Navigation and front-page components for Lantern 0.8: Carousel, ShelfHead and Menu.
// Taken from genznews. Imported by gen-components.mjs.
import { lucideMore, brand } from './brand-icons.mjs';

export default function addNav({ comp, I, extra, hv }) {
  const L = (n, cls = '') => `<svg class="ui-icon${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${lucideMore[n]}</svg>`;
  const dot = '<span class="glyph"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/></svg></span>';
  const card = (h, kicker, title) => `<li class="carousel__item"><article class="story"><span class="thumb" style="${hv(h)}"></span><p class="kicker" style="${hv(h)}">${kicker}</p><h3 class="story__title"><a href="#">${title}</a></h3><p class="meta"><time>2h ago</time><span>3 min read</span></p></article></li>`;

  // ---------------- Carousel ----------------
  comp('Carousel', 'News', 470, `<div class="ds-col" style="max-width:900px;padding-inline:24px"><div class="carousel">
  <ul class="carousel__track" aria-label="The latest" tabindex="0">
    ${card('teal', 'Climate', 'River towns plan for a wetter decade')}
    ${card('indigo', 'Technology', 'The quiet return of the small, cheap phone')}
    ${card('ochre', 'Travel', 'Night trains are back, and they are full')}
    ${card('rust', 'Food', 'Why millet came back to the city table')}
    ${card('oxblood', 'Writing', 'Five letters that changed a small town')}
    ${card('teal', 'Health', 'The heat plan is a lovely PDF')}
  </ul>
  <button class="carousel__btn carousel__btn--prev" type="button" aria-label="Previous" hidden>${L('chevron-left', 'ui-icon--dir')}</button>
  <button class="carousel__btn carousel__btn--next" type="button" aria-label="Next" hidden>${L('chevron-right', 'ui-icon--dir')}</button>
</div></div>`, `# Carousel
A row of cards that scrolls sideways: swipe on phones, arrow buttons on wider screens. Use it for "The latest" or "More from this show", where people browse rather than read in order.

- **Markup:** \`carousel\` holds a \`carousel__track\` (a list, with an \`aria-label\` and \`tabindex="0"\` so arrow keys scroll it) of \`carousel__item\`s, and two \`carousel__btn\`s (\`--prev\`, \`--next\`) that start \`hidden\`.
- **carousel.js** (in this package) shows each button only when there is more to see that way, and moves one card per click. Without it, swiping and the keyboard still work. \`Lantern.initCarousels(root)\` wires carousels added later.
- **Sizes:** three cards across, two below 900px; on phones each card takes 82% so the next one peeks in. \`carousel--2\` and \`carousel--4\` change the count; set \`--carousel-gap\` for the space between.
- **Buttons** sit half outside the row's edges, so leave about 24px either side. They hide on phones and touch screens, where people swipe.
- **No autoplay.** Nothing moves unless the reader moves it. Cards snap to the start edge; smooth scrolling turns off with reduced motion.
- Any card works inside: StoryCard, VideoCard, EpisodeCard. Mark the arrows \`ui-icon--dir\` so they mirror in right to left.`);

  // ---------------- ShelfHead ----------------
  comp('ShelfHead', 'News', 260, `<div class="ds-col" style="max-width:820px">
  <div class="shelfhead"><div><p class="shelfhead__kicker"><span class="shelfhead__live" aria-hidden="true"></span>Just in</p><h2 class="shelfhead__title">The latest</h2></div><a class="shelfhead__all" href="#">See all ${I('arrow-right').replace('ui-icon"', 'ui-icon ui-icon--dir"')}</a></div>
  <div class="shelfhead" style="${hv('indigo')}"><div><p class="shelfhead__kicker">Politics</p><h2 class="shelfhead__title">Power, plainly</h2></div><a class="shelfhead__all" href="#">All politics ${I('arrow-right').replace('ui-icon"', 'ui-icon ui-icon--dir"')}</a></div>
</div>`, `# ShelfHead
The heading over one section of a front page: a small uppercase kicker, a serif title, an "All …" link at the end, and a 2px line under it all in the section's colour.

- **Markup:** \`shelfhead\` holds a \`<div>\` with \`shelfhead__kicker\` and \`shelfhead__title\` (an \`<h2>\`), then the \`shelfhead__all\` link with an arrow.
- **Colour:** set the section's \`--accent\` (a hue) on the shelfhead or its section; the kicker and the line take it. Without one the kicker is \`brand\` and the line is \`tx\`.
- **Live dot:** \`shelfhead__live\` before the kicker's words pulses softly for "Just in" shelves; it stops with reduced motion.
- On phones the link's words hide and only a bigger arrow stays, so give it an \`aria-label\` if the words alone name it.
- For small headings in a side column, use \`sechead\` (see MostRead).`);

  // ---------------- Menu ----------------
  const menuBody = (cls = '', id = '') => `<dialog class="menu ${cls}"${id ? ` id="${id}"` : ' open'} aria-label="Menu">
    <div class="menu__head"><a class="brand" href="#" style="font:700 19px var(--font-text);letter-spacing:-.03em;color:var(--tx);text-decoration:none">lantern</a><button class="menubtn" type="button" aria-label="Close menu" data-menu-close>${I('x')}</button></div>
    <nav class="menu__links menu__fold" aria-label="Sections"><a href="#" aria-current="page">World</a><a href="#">India</a><a href="#">Podcast</a><a href="#">Trending</a><a href="#">Culture</a><a href="#">About</a></nav>
    <section class="menu__sec menu__fold"><h2>Topics</h2><div class="chips">${[['indigo', 'Design'], ['oxblood', 'Writing'], ['teal', 'Health'], ['rust', 'Cooking'], ['ochre', 'Travel']].map(([h, n]) => `<a class="chip" href="#" style="${hv(h)}">${dot}${n}</a>`).join('')}</div></section>
    <section class="menu__sec menu__row menu__fold"><h2>Language</h2><nav class="seg"><a href="#" aria-current="page">English</a><a href="#" lang="hi">हिन्दी</a></nav></section>
    <section class="menu__sec menu__row menu__fold"><h2>Theme</h2><div class="themetoggle" role="group" aria-label="Theme"><button type="button" aria-pressed="true" aria-label="Light">${extra.sun}</button><button type="button" aria-pressed="false" aria-label="Dark">${extra.moon}</button></div></section>
    <section class="menu__sec menu__fold"><div class="follow follow--sm"><p class="follow__label">Follow us</p><ul class="follow__list"><li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on X">${brand('x')}<span>X</span></a></li><li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on Facebook">${brand('facebook')}<span>Facebook</span></a></li></ul></div></section>
  </dialog>`;
  comp('Menu', 'Navigation', 700, `<div class="ds-col" style="max-width:420px">
  <p style="margin:0;display:flex;align-items:center;gap:10px;color:var(--tx-2);font-size:14.5px"><button class="menubtn" type="button" aria-label="Open menu" aria-haspopup="dialog" data-menu-open="demo-menu" style="margin:0;box-shadow:inset 0 0 0 1px var(--line)">${L('menu')}</button>Open the real one: it unfolds from the top.</p>
  <div style="border-radius:var(--r-lg);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden">${menuBody('menu--static')}</div>
  ${menuBody('', 'demo-menu')}
</div>`, `# Menu
A full-screen menu for phones and tablets, opened by a \`menubtn\` (three lines) at the end of the TopBar. Everything the TopBar can't fit lives here: the sections, the topics, language, theme and follow links. Keep the TabBar for the four or five places people go most.

- **Markup:** a \`<dialog class="menu">\` with a \`menu__head\` (the wordmark and a close \`menubtn\` with \`data-menu-close\`), then \`menu__links\` (the sections as big tiles in two columns; the current one has \`aria-current="page"\` and turns inverse) and \`menu__sec\` sections, each with a small \`<h2>\`. \`menu__row\` puts the heading and a control (Segmented, ThemeToggle) on one line.
- **Opening:** \`menu.js\` (in this package) opens the dialog from any \`[data-menu-open="id"]\` as a modal: focus stays inside, Esc closes it, and \`html.menu-open\` stops the page behind from scrolling. \`Lantern.closeMenu()\` closes it from code.
- **Motion:** the sheet drops from the top while each \`menu__fold\` unfolds downward in turn, hinged at its top edge like folded paper, with a crease shadow that fades as it flattens. Closing folds them back up from the bottom, then lifts the sheet. Under reduced motion it opens and closes at once.
- **Don't repeat yourself:** a topic that has a tile in \`menu__links\` shouldn't come back as a chip below it. Leave Home out too: the wordmark goes home.
- Show the \`menubtn\` below 1024px and the TopBar's links above it. \`menu--static\` draws it inside a box, for previews.`);
}
