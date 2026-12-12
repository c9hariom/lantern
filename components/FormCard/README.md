# FormCard
A one-step form card: a picker drawn as tiles, a short text box with a word counter, an optional name, a full-width primary button and a reassurance line.

- The card is `card` with `r-lg`, `shadow-2` and a hairline. The same card works inside a Sheet.
- Tiles (`tilepick`) are radios. The checked one turns white with a 2px ring in its own hue, drawn by the input itself, so Firefox needs no `:has()`.
- Text boxes have fixed heights (88px). The counter turns `warn` past the limit.
