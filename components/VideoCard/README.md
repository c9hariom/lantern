# VideoCard
One episode or video, the way video sites show them: a 16:9 thumbnail with a play button in the corner and the length, then the title and two lines of summary. The whole card is one link.

- **Markup:** `videocard` holds `videocard__thumb` (an `<img>`, or an icon while there is none), `videocard__play` (bottom start, a `brand` circle with a soft halo that grows on hover), `videocard__len` (bottom end, a dark badge with tabular numbers), then `videocard__body` with an optional `videocard__kicker`, the `videocard__title` link and `videocard__text`.
- **One link:** the title's `<a>` stretches over the card (`::after`), so the whole card is tappable and screen readers hear one link. The play circle is decorative; a focus ring goes round the card.
- **Text:** the title and the summary each stop at two lines. The kicker takes the local `accent` (a section hue) or `brand`.
- **Grid:** `videogrid` lays cards in columns of at least 280px, one column on phones.
- **Images:** 16:9 at 1600×900, shown with `srcset` (a 640px copy for cards) and `loading="lazy"`. Keep text inside the middle of the image, clear of the play button and the badge.
