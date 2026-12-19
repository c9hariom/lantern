# Reactions
A heart button and small counts beside a post's main number.

- **HeartButton** `iconbtn heartbtn`: an outline heart; `is-on` fills it in `brand` with a small pop (none with reduced motion). Set `aria-pressed` and change the label ("Send love" / "Love sent"). One per person per post.
- **Count** `count`: a 13px icon and a number in `tx-3`, with the word in `vh` for screen readers. `count__icon--fill` fills the icon. `count--link` makes it a link (to the replies).
- **Hide a count at zero** (`hidden`): a new post should never show a row of zeros.
- Keep one main action and one main number (here, prayers). Hearts and replies are smaller and in `tx-3`, and lists never rank by them.
- Name the heart for what it means to your people ("Send love", "Thank"), not "Like": it is warmth for a person, not approval of what they wrote.
