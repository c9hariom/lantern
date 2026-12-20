# Menu
A full-screen menu for phones and tablets, opened by a `menubtn` (three lines) at the end of the TopBar. Everything the TopBar can't fit lives here: the sections, the topics, language, theme and follow links. Keep the TabBar for the four or five places people go most.

- **Markup:** a `<dialog class="menu">` with a `menu__head` (the wordmark and a close `menubtn` with `data-menu-close`), then `menu__links` (the sections as big tiles in two columns; the current one has `aria-current="page"` and turns inverse) and `menu__sec` sections, each with a small `<h2>`. `menu__row` puts the heading and a control (Segmented, ThemeToggle) on one line.
- **Opening:** `menu.js` (in this package) opens the dialog from any `[data-menu-open="id"]` as a modal: focus stays inside, Esc closes it, and `html.menu-open` stops the page behind from scrolling. `Lantern.closeMenu()` closes it from code.
- **Motion:** the sheet drops from the top while each `menu__fold` unfolds downward in turn, hinged at its top edge like folded paper, with a crease shadow that fades as it flattens. Closing folds them back up from the bottom, then lifts the sheet. Under reduced motion it opens and closes at once.
- **Don't repeat yourself:** a topic that has a tile in `menu__links` shouldn't come back as a chip below it. Leave Home out too: the wordmark goes home.
- Show the `menubtn` below 1024px and the TopBar's links above it. `menu--static` draws it inside a box, for previews.
