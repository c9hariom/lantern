# Carousel
A row of cards that scrolls sideways: swipe on phones, arrow buttons on wider screens. Use it for "The latest" or "More from this show", where people browse rather than read in order.

- **Markup:** `carousel` holds a `carousel__track` (a list, with an `aria-label` and `tabindex="0"` so arrow keys scroll it) of `carousel__item`s, and two `carousel__btn`s (`--prev`, `--next`) that start `hidden`.
- **carousel.js** (in this package) shows each button only when there is more to see that way, and moves one card per click. Without it, swiping and the keyboard still work. `Lantern.initCarousels(root)` wires carousels added later.
- **Sizes:** three cards across, two below 900px; on phones each card takes 82% so the next one peeks in. `carousel--2` and `carousel--4` change the count; set `--carousel-gap` for the space between.
- **Buttons** sit half outside the row's edges, so leave about 24px either side. They hide on phones and touch screens, where people swipe.
- **No autoplay.** Nothing moves unless the reader moves it. Cards snap to the start edge; smooth scrolling turns off with reduced motion.
- Any card works inside: StoryCard, VideoCard, EpisodeCard. Mark the arrows `ui-icon--dir` so they mirror in right to left.
