# Changelog

## 0.8.0 (20 Dec 2026)

Navigation and front-page pieces, from genznews.

- Menu: a full-screen menu for phones and tablets, opened by a three-line `menubtn`. The sections sit in two columns of big tiles, then topics, language, theme and follow links. The sheet drops from the top while each `menu__fold` unfolds like folded paper, and folds back up to close; nothing moves with reduced motion. The new `menu.js` opens it as a modal dialog (focus stays inside, Esc closes it, the page stops scrolling).
- Carousel: a row of cards that scrolls sideways, three across, two below 900px, and 82% wide on phones so the next one peeks in. The new `carousel.js` shows the arrow buttons only when there is more to see that way. No autoplay; works right to left.
- ShelfHead: a front-page section heading, with a small kicker (and an optional pulsing live dot), a serif title, an "All …" link, and a line in the section's colour.
- Icons: `menu`.

## 0.7.0 (19 Dec 2026)

Community components, from Wish2God and Confess2God: what people say to each other, kept kind and anonymous.

- ShapeAvatar: a coloured circle with one plain white mark, seeded per post so one browser can't be followed across a site. No faces, letters or signs. `Lantern.avatar(seed)` and `data-avatar` in the new `community.js`.
- Reactions: a heart button (`heartbtn`, filled with a small pop when `is-on`) and small icon-and-number counts (`count`) with screen-reader words, hidden at zero.
- Thread: anonymous replies one level deep, with "Original poster" and "You" tags, a "This reply was hidden" placeholder that keeps its answers, a reply form, and the "Replies are turned off" line.
- WordCount: `community.js` now drives the existing `paper__count` for any `textarea[data-words]`, with a validity message past the limit.
- NewsDot: `has-news` puts a small dot on a link (TopBar or TabBar) when there is something new behind it.
- LoadMore: a real link to the next part that `community.js` turns into a fetch (`{ html, next }`), with a busy state.
- HelpBox: a warm box that stays on the page for helplines and urgent help.
- Pager: `pager--compact` (Previous · Page n · Next) for ranked lists.
- ItemRow example: "said thank you" instead of "liked this".

## 0.6.0 (14 Dec 2026)

- FollowBar: links to the site's own social accounts, as pill buttons with the service's mark and a label; `follow--sm` for footers, `follow--center` and `follow--inverse` for end-of-page cards. Plain links, no widgets or tracking scripts.
- VideoCard: a 16:9 thumbnail with a play button in the corner and the length, then a two-line title and a two-line summary; the whole card is one link. `videogrid` lays them out in columns of at least 280px.

## 0.5.0 (13 Dec 2026)

- Footer: the wordmark and one line, up to four link columns, and a base line; two columns on phones; `foot--tabbar` clears the TabBar.
- Sources: `cite` puts a dotted underline and a number on a fact with a source; `sources` is the numbered list at the end of a story (works inside a Sheet too).

## 0.4.0 (13 Dec 2026)

- LangMenu: a language switch for the TopBar (the Lucide `languages` icon and a two-letter code, opening a list; no script needed).
- Prompt: a small card in the bottom corner that offers one choice, such as the visitor's own language.
- Note: one quiet line on a fill background.
- Right to left: components.css uses start and end instead of left and right, so `dir="rtl"` mirrors the layout; `ui-icon--dir` mirrors arrow icons; the top loader runs from the right. The examples page has a Right to left switch.
- TopBar: up to two icons before the primary button (such as sound and language).
- Icons: `languages`, `volume-2` and `music-2` as files.

## 0.3.0 (12 Dec 2026)

- TopLoader: a 3px loading bar at the very top of the page, and loader.js (`Lantern.loader.start()`, `.set()`, `.done()`, or `data-auto` for server-rendered sites).
- README: credits moved to a Credits section at the end.

## 0.2.0 (12 Dec 2026)

- News: StoryCard, StoryLead, StoryRow, FrontPage, MostRead, BreakingBar, ArticleHeader, ArticleBody, AuthorCard, MediaCard, Newsletter, Pager, and a reading progress bar.
- Podcast: ShowHeader, EpisodeCard, EpisodeList, AudioPlayer (full and mini), Chapters.
- Sharing: ShareBar in three styles, and share.js (native share, service links, copy link, a lantern:share event).
- Icons: more Lucide icons, and brand marks in icons/brands/ (Simple Icons, CC0).
- Grids that hold text use minmax(0, 1fr), so nothing spills past 320px.

## 0.1.0 (12 Dec 2026)

- First release: tokens (light and dark), 29 components, fonts, icons, examples.
