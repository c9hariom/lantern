# LangMenu
A language switch for the TopBar: the Lucide `languages` icon and a two-letter code in a round button, which opens a list of languages, each written in its own language. The current one is bold with a `brand` tick.

- Built on `<details>`/`<summary>`, so it opens without script. Close it on Escape and on a click outside if you add script.
- Each name sits in a span with `lang` (and `dir="rtl"` for right-to-left languages) so screen readers say the name properly.
- Below 1024px the code hides and only the icon shows.
- The list opens toward the inline end and stays inside the page in both directions.
- For a page that is not translated, say so with a Note in the visitor's language.
