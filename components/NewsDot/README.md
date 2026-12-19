# NewsDot
An 8px `brand` dot at the top corner of a link, when there is something new behind it (prayers, hearts or replies on your own posts).

- Add `has-news` to the link and a `vh` note ("new activity") for screen readers. In the TabBar the dot sits by the icon.
- Decide in the browser: keep the counts you last saw in `localStorage` and compare. Nothing needs storing on the server.
- Clear it when the person opens the page it points to. One dot, never a number: it invites a look, it doesn't nag.
