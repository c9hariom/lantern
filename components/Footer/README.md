# Footer
The end of every page: the wordmark with one line about the site, then up to four columns of links, and a base line for the copyright.

- `foot` sits on `bg` with a hairline on top. Inside, wrap it in your page width.
- `foot__about` holds the wordmark and one sentence (36 characters a line at most).
- Each `foot__col` is a `<nav>` with a short sentence-case heading in `tx-3` and a list of links in `tx-2` that turn `tx` and underline on hover.
- Below 720px the about block spans the width and the columns sit two by two.
- `foot__base` holds the copyright and one or two small links, in `tx-3`.
- With a TabBar, add `foot--tabbar` so the last line clears the bar on phones.
