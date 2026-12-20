# Lantern

[![npm](https://img.shields.io/npm/v/@c9hariom/lantern)](https://www.npmjs.com/package/@c9hariom/lantern) [![licence](https://img.shields.io/badge/licence-MIT-d4613a)](LICENSE) [![demo](https://img.shields.io/badge/demo-light%20%26%20dark-1d1a16)](https://c9hariom.github.io/lantern/)

A calm, light design system: a warm off-white page, white cards with hairline borders, near-black text and one warm accent, with a matching dark theme. Plain CSS, no framework, no build step.

**See every component, light and dark:** https://c9hariom.github.io/lantern/

## Quick start

```sh
npm i @c9hariom/lantern
```

Then link `node_modules/@c9hariom/lantern/tokens.css` and `components.css` (the fonts load from beside `tokens.css`). Or use a CDN with no install:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@c9hariom/lantern@0.1/tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@c9hariom/lantern@0.1/components.css">
```

Or copy the files in:

```html
<html data-theme="light">            <!-- or "dark" -->
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">

<button class="btn btn--primary">Get started</button>
```

- `tokens.css`: every colour (both themes), font, size, space, radius and shadow as CSS custom properties, plus the `@font-face` rules. It's generated from `tokens.json`.
- `components.css`: the components, built only from those tokens.
- `fonts/`: Figtree, Marcellus and Amiri (SIL Open Font License). Self-host them next to `tokens.css`.
- `icons/`: the Lucide icons used in the examples (ISC licence), and `icons/brands/` with the share and podcast marks in their own colours (Simple Icons, CC0).
- `loader.js`: the slim loading bar at the top of the page: `Lantern.loader.start()` / `.done()`, or `data-auto` to run it on every page change of a server-rendered site.
- `share.js`: wires up every ShareBar: the native share sheet where the browser has one, links for each service, and copy link. About 1 KB, no dependencies.
- `community.js`: shape avatars, word counts and Load more for the community components. About 2 KB, no dependencies.
- `carousel.js`: arrow buttons for the Carousel, shown only when there is more to see. Under 1 KB, no dependencies.
- `menu.js`: opens and closes the full-screen Menu, with its paper fold. Under 1 KB, no dependencies.
- `examples/index.html`: every component in both themes. Open it in a browser.

To give one part of a page its own colour, set `--accent` and `--soft` to a hue pair: `style="--accent:var(--hue-teal);--soft:var(--hue-teal-soft)"`.

## What it feels like

- **Quiet first.** Most of every screen is `bg`, `card` and text. Colour is earned: one accent (`brand`) for the main action and for first place, nothing else loud.
- **Hairlines, not shadows.** Cards rest on a 1px `line` drawn as `box-shadow: inset 0 0 0 1px var(--line)`. Shadows (`shadow-2`) appear only on the hero form and on hover.
- **Round and soft.** Buttons, chips and controls are pills (`pill`). Cards use `r` (20px), hero cards `r-lg` (26px), rows `r-md` (16px).
- **People's words in a serif.** Anything a person wrote (a post, a quote, a dedication) is set in Marcellus (`--font-serif`). Interface text is Figtree (`--font-text`). The two never swap.
- **Small warm lights.** The one motif: tiny `glow` dots, used sparingly around hero words and as "lit" markers on rows. Decoration only, never information.
- **Centred heroes.** Plain words on the page: an eyebrow pill, a heavy display headline with its second line in `brand`, a lede in `tx-2`, real numbers under it. No hero images.

## Colour

| Role | Tokens | Rule |
| --- | --- | --- |
| Ground | `bg`, `card`, `fill`, `fill-2` | Page on `bg`; content on `card`; quiet controls on `fill` (hover `fill-2`). |
| Lines | `line`, `line-2` | `line` around cards and rows; `line-2` for inputs, outline buttons and dashed empty states. |
| Text | `tx`, `tx-2`, `tx-3`, `placeholder` | Headings and body `tx`; ledes, labels and secondary text `tx-2`; meta and timestamps `tx-3`. |
| Accent | `brand`, `brand-2`, `brand-soft`, `on-brand` | Primary buttons and #1 places on `brand`; brand-coloured text and links in `brand-2`; tints and halos in `brand-soft`. |
| Status | `ok`, `warn`, `error-bg`, `error-tx`, `error-line` | Checks and "copied" in `ok`; over-limit and reported in `warn`; form errors in the error box. |
| Inverse | `ink-inverse`, `on-inverse`, `scrim` | Toasts and the selected chip; `scrim` behind dialogs. |
| Motif | `glow`, `glow-soft` | Lights and the brief wash on a new row. |
| Sections | `accent` + `soft`, set from a `hue-*` pair | A section sets `--accent`/`--soft` to its pair. Only its sign, its chip and its reading card take the hue. |

Section hues: `hue-indigo`, `hue-oxblood`, `hue-teal`, `hue-rust`, `hue-ochre`, each with a `-soft` tint. A component shows one section's hue, never several.

**Contrast.** Every text pair in the dark theme passes 4.5:1. Five light-theme values come from the original site and fall below it; each one's usage note says where it's safe:

- `tx-3`: 3.1:1 on `bg`
- white on `brand`: 3.8:1, so use 15px semibold or larger
- `brand-2` on `brand-soft`: 4.1:1
- `ok` on `card`: 4.3:1
- `hue-ochre` on its tint: 4.2:1

## Type

- **Figtree** (variable, 300–900) for the interface. Headings are heavy (650–700) with tight tracking: `display` at -.04em, titles at -.02 to -.025em.
- **Marcellus** (400) for people's words and long reading: `quote` (17.5px), `reading` (24px, leading 1.75), `reading-title`, `quote-large`.
- **Scripts** have their own stacks and generous leading: Amiri for Arabic (included), and system Devanagari, Gurmukhi and Nastaliq fonts (`--font-deva`, `--font-guru`, `--font-urdu`). Never fake a script in the Latin serif.
- Big type is fluid: `display` clamp(40px, 5.6vw, 68px), `display-small` clamp(32px, 4.4vw, 48px), `block-title` clamp(22px, 2.4vw, 28px). Body drops to 15.5px under 720px.
- Numbers that change (prices, counts, ranks) use `font-variant-numeric: tabular-nums`.

## Space and layout

- Content width `wrap` (1120px). Page sides fluid 16–28px.
- Sections start 48–80px apart (`space-48` → `space-80`). Lists use 8px gaps, rows pad 16px, cards 22–24px.
- Grid columns that hold text are always `minmax(0, 1fr)`; nothing long is `nowrap`. Check every layout down to 320px.
- Below 1024px, links leave the top bar and the bottom TabBar appears (pad the body by `tabbar-h`). Below 720px, card grids become one column or a sideways scroller.

## Motion

Calm and short:

- Ease: `cubic-bezier(.2,.7,.2,1)`.
- Hovers and presses: 150–300ms. Buttons scale to .97 on press; cards lift 3px.
- A hero's words rise in over up to 700ms.
- Respect `prefers-reduced-motion`: remove the animation and keep the end state.

## Iconography

Lucide icons (ISC licence): 24px grid, 2px round strokes, drawn in `currentColor` at 15–21px. Icons sit before labels. An icon-only button always has an `aria-label`. Section signs are filled shapes or single characters in the section's hue.

## Right to left

Lantern works in right-to-left languages such as Arabic and Hebrew: set `dir="rtl"` on `<html>` and the layout mirrors, because the components use start and end rather than left and right. Icons that point a direction (arrows, chevrons) need the `ui-icon--dir` class to mirror with it; play buttons, logos and numbers stay as they are. The top loader runs from the right. The examples page has a Right to left switch.

## Voice

Short, warm and plain. Write sentences people can read in one breath: "Write it in a few words." "Saved. Thank you."

- Name actions by what they do: "Get started", "Claim #1 for $26".
- Show prices and limits up front.
- No exclamation marks, no hype, no guilt.

## Components

| Group | Components |
| --- | --- |
| Actions | Button, IconButton, LinkActions |
| Navigation | TopBar, TabBar, Menu (with `menu.js`), Chips, Segmented\*, CategoryTray\*, SearchBar\*, ThemeToggle, LangMenu, Footer, NewsDot |
| Hero | Hero, AmountStepper\* |
| Forms | FormCard, Fields, WordCount |
| Content | TopicCard, OfferCard, Steps, ReadingCard |
| Lists | ItemRow, RankList, Podium\*, Places, Ticker\*, RankTable, EmptyState, LoadMore |
| Feedback | Toast, ShareMenu, Sheet, Consent\*, TopLoader\* (with `loader.js`), Prompt, Note, HelpBox |
| News | StoryCard, StoryLead, StoryRow, FrontPage, Carousel (with `carousel.js`), ShelfHead, MostRead, BreakingBar, ArticleHeader, ArticleBody, Sources, AuthorCard, MediaCard, Newsletter, Pager |
| Podcast | ShowHeader, EpisodeCard, EpisodeList, VideoCard, AudioPlayer, Chapters |
| Sharing | ShareBar (with `share.js`), FollowBar |
| Community | ShapeAvatar, Reactions, Thread (with `community.js`) |

\* The idea comes from outbid.lol (see Credits).

## Releasing

Bump `version` in `package.json`, commit, then create a GitHub release tagged `v<version>`. The `Publish to npm` workflow publishes it with provenance (npm trusted publishing, no token stored).

## News, podcasts and sharing

Added in 0.2 for news sites:

- **Stories:** a card, a lead, compact rows, a front-page section, Most read, a breaking bar, pagination and a newsletter sign-up. Pictures go in `.thumb` (any `<img>`); without one it draws soft art in the section's hue.
- **Articles:** a header (breadcrumbs, headline, dek, byline, share, picture with caption), the body in `.prose` (drop cap, pull quote, Read next, tags), an author box and a reading progress bar. The body is in Figtree because articles need bold and italic; deks and pull quotes stay in Marcellus.
- **Podcasts:** a show header with Listen on Apple Podcasts / Spotify / YouTube / RSS, episode cards and a list, a full player and a mini player, and chapters.
- **ShareBar:** a horizontal row with the native Share button, WhatsApp, X, Facebook, LinkedIn, Telegram, Reddit (Threads, Bluesky), Email and Copy link, in three styles. Add the script:

```html
<ul class="sharebar" data-url="https://example.com/story" data-title="Headline">…</ul>
<script src="share.js" defer></script>
```

## Community

Added in 0.7, from Wish2God and Confess2God, for sites where strangers post and answer without accounts:

- **ShapeAvatar:** seed it per post (the post for its writer, a hash of post and device for each replier), so a person looks the same within one thread and different everywhere else.
- **Reactions:** one main action and one main number; hearts and replies stay small, hide at zero, and never rank a list.
- **Thread:** replies one level deep, a placeholder for hidden replies, and one quiet line when replies are off.
- **LoadMore**, **WordCount** and **NewsDot** for the pieces around them, and **HelpBox** for answers that must reach someone now.

```html
<span data-avatar="w:42"></span>
<div class="paper"><textarea class="textarea" data-words="40"></textarea><span class="paper__count"></span></div>
<a class="btn btn--ghost btn--sm loadmore" href="/wall?after=…" data-loadmore="#wall">Show more</a>
<script src="community.js" defer></script>
```

## Menu and carousel

Added in 0.8, from genznews:

- **Menu:** on phones and tablets the TopBar keeps the wordmark and a `menubtn`; the Menu holds the rest. Don't repeat a section as a topic chip, and leave Home out.
- **Carousel:** for browsing a row of cards. No autoplay; the arrows only show when there is more to see.
- **ShelfHead:** one per front-page section, in that section's colour.

```html
<button class="menubtn" type="button" aria-label="Open menu" aria-haspopup="dialog" data-menu-open="site-menu">…</button>
<dialog class="menu" id="site-menu" aria-label="Menu">…</dialog>
<script src="carousel.js" defer></script>
<script src="menu.js" defer></script>
```

## Licence

- Code and CSS: MIT (see `LICENSE`).
- Fonts: SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Icons: Lucide, ISC (`icons/LICENSE`). Brand marks: Simple Icons, CC0 (LinkedIn drawn for Lantern). Brand names and marks belong to their owners; use each only to link to its service.

## Credits

- **[Wish2God](https://wish2god.com):** Lantern was first extracted from its light design in December 2026: the colours, type, spacing and the first components.
- **[Confess2God](https://confess2god.com):** its sister site, built on Lantern; the community components in 0.7 (avatars, hearts, replies) were made for both.
- **[outbid.lol](https://outbid.lol):** the ideas behind the components marked \* above (AmountStepper, Podium, Ticker, CategoryTray, Segmented, SearchBar, Consent, TopLoader) and the rank divider and section head styles. Only the patterns were borrowed; no code or assets were copied.
- **Fonts:** Figtree (Erik Kennedy), Marcellus (Astigmatic), Amiri (Khaled Hosny), via Fontsource.
- **Icons:** [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org).
