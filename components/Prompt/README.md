# Prompt
A small card that slides up into the bottom corner (inline end) to offer one choice: the visitor's own language, an app, a new version. A question, a quieter line under it, a primary button and a plain "no".

- Show it once, after the page has settled, and remember the answer. Never stack two.
- When it offers a language, write the question in that language and the line under it in the current one.
- It slides 12px up and fades in (add `is-in`); no motion with reduced motion. On phones it spans the width above the TabBar.
- `prompt--static` places it in the page flow (for previews).
