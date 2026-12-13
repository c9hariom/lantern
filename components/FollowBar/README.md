# FollowBar
Links to the site's own social accounts: pill buttons with the service's mark and a label, under one short line. Use ShareBar to share a page, and FollowBar to follow the people who publish it.

- **Markup:** `follow` holds an optional `follow__label` (one line, such as "Get our stories in your feed") and a `follow__list` of `follow__btn` links, each a brand mark and a label ("Follow on X", or just "X" in tight places).
- **Plain links, no widgets.** The services' own follow buttons load heavy scripts and track readers. A link opens the profile in a new tab (`target="_blank" rel="me noopener"`); on phones it usually opens the app, where following is one tap. `rel="me"` also tells some services the account belongs to the site.
- **Styles:** default; `follow--sm` for footers; `follow--center` for end-of-page cards; `follow--inverse` on an inverse (`ink-inverse`) background, where the label turns light. Set `--follow-label` to give the label another colour.
- **Where:** the footer, the end of a story (under the ShareBar), and the "you're caught up" card at the end of a list.
- Each link has an `aria-label` that names the service and, where it helps, the handle. The marks are decorative (`aria-hidden`).
- List the same accounts in schema.org `sameAs` on the home page, and the X handle in `twitter:site`.
