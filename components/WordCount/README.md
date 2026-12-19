# WordCount
A live "8 / 25 words" in the corner of a text box (`paper`, `paper__count`); `is-over` turns it `warn` and bold past the limit.

- Count words, not characters: people think in words. Keep a character cap on the server as a backstop.
- `community.js` drives every `textarea[data-words]` inside a `paper`: it updates the count as you type and sets a validity message past the limit, so the form explains itself before sending. Set `data-over` for your own message ("Please keep your reply to {n} words or fewer.").
- The count is `aria-live="polite"` only if you need it read out; most people only need it at the limit, which the validity message covers.
