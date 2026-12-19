# ShapeAvatar
A coloured circle with one plain white mark, for people who post without an account. It tells people apart in a thread without a name or a photo.

- **Seed it per post, not per person.** Use the post for its writer (`w:<post id>`) and a hash of post and device for each replier. The same person then looks the same within one thread and different on every other post, so nobody can follow one browser across the site.
- Shapes only: no faces, figures, letters or religious signs, so it suits every audience.
- `Lantern.avatar(seed)` in `community.js` returns the SVG; `<span data-avatar="w:42"></span>` is filled in on load. Draw it on the server with the same hash (FNV-1a) to avoid a flash; the code is short.
- Sizes: `av--sm` 22px (replies to replies), default 28px, `av--lg` 42px. `who` sets the avatar beside a name.
- It is decoration (`aria-hidden`): the name next to it ("Anonymous") is what screen readers hear.
