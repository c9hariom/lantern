# ShelfHead
The heading over one section of a front page: a small uppercase kicker, a serif title, an "All …" link at the end, and a 2px line under it all in the section's colour.

- **Markup:** `shelfhead` holds a `<div>` with `shelfhead__kicker` and `shelfhead__title` (an `<h2>`), then the `shelfhead__all` link with an arrow.
- **Colour:** set the section's `--accent` (a hue) on the shelfhead or its section; the kicker and the line take it. Without one the kicker is `brand` and the line is `tx`.
- **Live dot:** `shelfhead__live` before the kicker's words pulses softly for "Just in" shelves; it stops with reduced motion.
- On phones the link's words hide and only a bigger arrow stays, so give it an `aria-label` if the words alone name it.
- For small headings in a side column, use `sechead` (see MostRead).
