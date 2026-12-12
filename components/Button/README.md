# Button
Pill buttons in four kinds: primary (brand), ghost (white with a hairline), soft (brand tint, for an action repeated on every row) and small.

- **Primary** `btn btn--primary`: one per view, the main action. White on `brand` is 3.8:1 in light, so keep the label 15px semibold or larger (the default is 15.5px/600).
- **Ghost** `btn btn--ghost`: secondary action beside a primary.
- **Soft** `btn btn--soft`: the action repeated on rows. Disabled turns `fill` with `tx-3` text, and the label changes to the done state ("Liked").
- **Small** `btn--sm` in the top bar; `btn--block` for full-width form submits.
- A disabled primary turns `brand-soft` with `brand-2` text, so it still reads as "the action", just not ready.
- Icons are 18px Lucide strokes before the label. Press scales to .97.
