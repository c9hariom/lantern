# LoadMore
"Show more" under a list: a real link to the next part (`/wall?after=<cursor>`) that `community.js` turns into a fetch.

- Give the link `data-loadmore` with a selector for the list (an id, such as `#wall`). The script asks for JSON (`x-requested-with: fetch`), expects `{ html, next }`, adds `html` to the list, and points the link at `next` or removes it when `next` is empty. Without the script, the link opens a plain page with the next part.
- Use a cursor (the last item's time and id), not a page number: new posts arriving meanwhile then never shift what you see.
- `aria-busy="true"` while loading shows three soft dots and blocks a second click.
- Cap it (1000 items is plenty) and say what the button adds ("Show more wishes", not "More").
- For ranked lists where people jump around, use the Pager instead.
