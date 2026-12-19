# Thread
Anonymous replies under a post, one level deep.

- **One level:** a reply to a reply goes under its top-level reply (`reply__kids`, `reply--kid`), so a thread never turns into a staircase on a phone.
- Each reply: a ShapeAvatar, a name line (`reply__op` "Original poster" in `brand`; `reply__you` "You" in `tx-3`), the words in the serif, then Reply and the IconButtons (report; delete for the writer; hide for the poster).
- **Hidden replies** with answers under them keep their place: `reply--gone` with an empty avatar (`av--gone`) and "This reply was hidden." in italic `tx-3`, so the answers still make sense.
- **Turned off** (`replies--closed`): one quiet line, no replies and no count. Show the same line however replies were turned off (by the poster, or on a made-up sample post), so the two look alike.
- The form: a text box with a WordCount, "Replying to a reply · Cancel" (`replyform__to`, hidden until used), one kind line, and a small primary button. Keep the reply's own anti-abuse check (such as Turnstile) inside the form, and drop it once it has passed.
- "Show more replies" is a LoadMore. New replies wash `glow-soft` (`reply--new`).
- Ask for kindness in the hint, and back it with a check on the server: replies speak to a person, so they need a stricter check than posts.
