# StoryCard
The basic news card: a 16:9 picture, a kicker (the section, in its hue), a headline, an optional dek (up to three lines), and a meta line. The whole card is one link: the headline's `<a>` stretches over the card, so keep only one link inside.

- `.story` in a `.storygrid` (auto-fill columns, min 230px). For other sizes see StoryLead and StoryRow.
- `.thumb` holds an `<img>` (object-fit cover). Without one it shows soft art in the section's hue, so pages never show a broken box while pictures load.
- Kicker: 12.5px uppercase, 0.06em tracking, the section's `accent`. Headline: Figtree 700, 20px, -0.02em, balanced wrap. The hover underline is `brand`.
- Meta: `tx-3` items with `·` separators; the author in `tx-2` semibold. Use `<time datetime>`.
