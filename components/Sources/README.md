# Sources
Show where facts come from: a fact with a source gets a quiet dotted underline and a small number, and the story ends with a numbered list of its sources.

- **In the text:** `cite` is a link around the fact, with `<sup>` holding the number (and a visually hidden "source" for screen readers). Dotted `tx-3` underline; solid `brand` on hover. Link it to the matching `#source-n`, or to the source itself.
- **The list:** `sources` holds a heading, one line under it, and an `<ol>`. Each item is the source's title as a link, with the publisher in a `<small>` under it. Give each item `id="source-n"`.
- The item a reader jumped to (`:target`, or `is-focus` from script) gets a `fill` background.
- The same list works inside a Sheet, for showing a story's sources without leaving the page.
- Call it "Sources", not a clever name: readers should know what it is at a glance.
