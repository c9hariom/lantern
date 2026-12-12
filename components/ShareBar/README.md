# ShareBar
A horizontal row of round share buttons. It wraps to a second line on narrow screens rather than scrolling.

- **Order:** the native **Share** button first (it opens the phone's own share sheet), then WhatsApp, X, Facebook, LinkedIn, Telegram, Reddit (Threads and Bluesky optional), then Email and Copy link.
- **Styles:** default (grey circles that fill with the brand colour on hover), `sharebar--brand` (always in brand colours, for the end of an article), `sharebar--outline` (white with a hairline, for quiet places), and `sharebar--sm` (34px).
- **share.js** (in this package) wires it up: it builds each service's link from `data-url` / `data-title` on the `<ul>`, shows the native button only where `navigator.share` works, copies the link (with a fallback) and turns the copy button green for two seconds, and fires a `lantern:share` event you can count.
- Every button has an `aria-label` ("Share on WhatsApp") and a `title`. The marks are decorative (`aria-hidden`).
- Brand marks come from Simple Icons (CC0); LinkedIn is drawn for Lantern. Use each mark only to link to its service, in its own colour or in one neutral colour.
- In dark mode, X and Threads turn white instead of black.
