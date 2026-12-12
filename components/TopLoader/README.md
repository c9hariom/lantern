# TopLoader
A 3px `brand` bar fixed to the very top edge of the window while the next page or data loads, with a soft glow at its leading end. It moves quickly at first, slows near 90% and waits there, then runs to the end and fades out when the load finishes. The idea comes from outbid.lol.

- **loader.js** (in this package) adds the bar for you: `Lantern.loader.start()`, `.set(0.4)` and `.done()`. Call them around `fetch` or route changes in an app.
- For server-rendered sites, load it with `data-auto`: `<script src="loader.js" data-auto defer></script>`. It starts on clicks to links on the same site and on form submits, and finishes when the next page shows (including back/forward). Add `data-noloader` to a link to skip it.
- It sits above everything (`z-index: 9999`), never takes clicks, and is a `progressbar` with `aria-valuenow`. Under reduced motion it jumps instead of sliding.
- `toploader--thick` makes it 4px; `toploader--static` places it inside a box (for previews).
