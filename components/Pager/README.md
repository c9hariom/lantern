# Pager
Page numbers as pills (the current page in the inverse colour) with previous/next arrows, and an optional "Load more" button. Use real links so pages can be crawled; "Load more" can fetch the next page and fall back to the link.

- **Compact** `pager--compact`: Previous · Page 3 · Next across the width, for ranked lists where counting every page costs a query (fetch one row more than a page to know there is a next). Leave out Previous on page 1 and Next on the last, keeping an empty `<span>` so "Page n" stays centred. Mark page 2 onwards `noindex` if page 1 is the one people should find.
