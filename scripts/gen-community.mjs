// Community components for Lantern 0.7: what people say to each other, kept kind and anonymous.
// Taken from Wish2God and Confess2God (hearts, replies, avatars). Imported by gen-components.mjs.
import { lucideMore } from './brand-icons.mjs';

// The shape avatar, drawn the same way as community.js (keep the two in step): a coloured circle with a
// plain white mark, both picked from a hash of the seed.
const avColors = ['#d4613a', '#b8862f', '#6f8f5b', '#4f86a8', '#8a6fb0', '#b85c7a', '#4f8f88', '#8a7a4f'];
const avShapes = [
  '<circle cx="12" cy="12" r="4.2" fill="#fff"/>',
  '<circle cx="12" cy="12" r="4.4" fill="none" stroke="#fff" stroke-width="2.2"/>',
  '<path d="M12 6.5 17.5 12 12 17.5 6.5 12Z" fill="#fff"/>',
  '<path d="M12 7 17.2 16.5H6.8Z" fill="#fff"/>',
  '<rect x="7.8" y="7.8" width="8.4" height="8.4" rx="1.2" fill="#fff"/>',
  '<path d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4Z" fill="#fff"/>',
];
export function avatar(seed, cls = '') {
  let h = 2166136261;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const n = h >>> 0;
  return `<svg class="av${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="${avColors[n % avColors.length]}"/>${avShapes[Math.floor(n / avColors.length) % avShapes.length]}</svg>`;
}

export default function addCommunity({ comp, I }) {
  const L = (n) => `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${lucideMore[n]}</svg>`;
  const heart = I('heart');
  const flag = I('flag');
  const stat = (icon, n, label, link = false) => `<${link ? 'a href="#replies"' : 'span'} class="count${link ? ' count--link' : ''}" title="${label}">${icon}<span>${n}</span><span class="vh"> ${label}</span></${link ? 'a' : 'span'}>`;
  const heartStat = (n) => stat(heart.replace('class="ui-icon"', 'class="ui-icon count__icon count__icon--fill"'), n, 'sent love');
  const replyStat = (n) => stat(L('message-circle').replace('class="ui-icon"', 'class="ui-icon count__icon"'), n, 'replies', true);
  const heartBtn = (on) => `<button class="iconbtn heartbtn${on ? ' is-on' : ''}" type="button" aria-label="${on ? 'Love sent' : 'Send love'}" aria-pressed="${on}">${heart}</button>`;

  comp('ShapeAvatar', 'Community', 170, `<div class="ds-stage">
  ${['w:1', 'w:2', 'w:3', 'w:4', 'w:5', 'w:6', 'w:7', 'w:8'].map((s) => avatar(s, 'av--lg')).join('')}
</div>
<div class="ds-stage">
  <span class="who">${avatar('w:12')}Anonymous</span>
  <span class="who">${avatar('w:40')}Priya</span>
  <span class="who">${avatar('r:9f2', 'av--sm')}Small, in a reply</span>
</div>`, `# ShapeAvatar
A coloured circle with one plain white mark, for people who post without an account. It tells people apart in a thread without a name or a photo.

- **Seed it per post, not per person.** Use the post for its writer (\`w:<post id>\`) and a hash of post and device for each replier. The same person then looks the same within one thread and different on every other post, so nobody can follow one browser across the site.
- Shapes only: no faces, figures, letters or religious signs, so it suits every audience.
- \`Lantern.avatar(seed)\` in \`community.js\` returns the SVG; \`<span data-avatar="w:42"></span>\` is filled in on load. Draw it on the server with the same hash (FNV-1a) to avoid a flash; the code is short.
- Sizes: \`av--sm\` 22px (replies to replies), default 28px, \`av--lg\` 42px. \`who\` sets the avatar beside a name.
- It is decoration (\`aria-hidden\`): the name next to it ("Anonymous") is what screen readers hear.`);

  comp('Reactions', 'Community', 190, `<div class="ds-col"><ol class="items">
  <li class="item"><span class="item__light is-lit"></span><div><p class="item__text">Strength for my mother's surgery on Monday</p><p class="item__meta"><span class="who">${avatar('w:21')}Asha</span><span>41 prayed with this</span>${heartStat(12)}${replyStat(3)}</p></div><div class="item__actions">${heartBtn(true)}<button class="iconbtn" type="button" aria-label="Report">${flag}</button></div></li>
  <li class="item"><span class="item__light"></span><div><p class="item__text">A calm week for everyone sitting exams</p><p class="item__meta"><span class="who">${avatar('w:22')}Anonymous</span><span>2 prayed with this</span></p></div><div class="item__actions">${heartBtn(false)}<button class="iconbtn" type="button" aria-label="Report">${flag}</button></div></li>
</ol></div>`, `# Reactions
A heart button and small counts beside a post's main number.

- **HeartButton** \`iconbtn heartbtn\`: an outline heart; \`is-on\` fills it in \`brand\` with a small pop (none with reduced motion). Set \`aria-pressed\` and change the label ("Send love" / "Love sent"). One per person per post.
- **Count** \`count\`: a 13px icon and a number in \`tx-3\`, with the word in \`vh\` for screen readers. \`count__icon--fill\` fills the icon. \`count--link\` makes it a link (to the replies).
- **Hide a count at zero** (\`hidden\`): a new post should never show a row of zeros.
- Keep one main action and one main number (here, prayers). Hearts and replies are smaller and in \`tx-3\`, and lists never rank by them.
- Name the heart for what it means to your people ("Send love", "Thank"), not "Like": it is warmth for a person, not approval of what they wrote.`);

  const reply = ({ seed, who, text, op = false, you = false, kid = false, kids = '' }) => `<li class="reply${kid ? ' reply--kid' : ''}">${avatar(seed, kid ? 'av--sm' : '')}<div class="reply__main"><p class="reply__who"><span>${who}</span>${op ? '<span class="reply__op">Original poster</span>' : ''}${you ? '<span class="reply__you">You</span>' : ''}</p><p class="reply__text">${text}</p><div class="reply__actions"><a class="replybtn" href="#reply">Reply</a><button class="iconbtn" type="button" aria-label="Report this reply">${flag}</button></div>${kid ? '' : `<ol class="reply__kids">${kids}</ol>`}</div></li>`;
  comp('Thread', 'Community', 640, `<div class="ds-col" style="max-width:720px">
<section class="replies" aria-labelledby="th-h">
  <div class="replies__head"><h2 id="th-h" class="side-title">Replies <span class="replies__n">4</span></h2></div>
  <ol class="replies__list">
    ${reply({ seed: 'r:a1', who: 'Anonymous', text: 'Praying for your mother. Hospitals are hard; I hope Monday is gentle.', kids: reply({ seed: 'w:21', who: 'Asha', text: 'Thank you, that means a lot.', op: true, kid: true }) + reply({ seed: 'r:c3', who: 'Anonymous', text: 'Amen to that.', kid: true }) })}
    <li class="reply reply--gone"><span class="av av--gone" aria-hidden="true"></span><div class="reply__main"><p class="reply__text reply__text--gone">This reply was hidden.</p><ol class="reply__kids">${reply({ seed: 'r:d4', who: 'Anonymous', text: 'Sending strength from far away.', you: true, kid: true })}</ol></div></li>
  </ol>
  <div class="replies__more"><a class="btn btn--ghost btn--sm loadmore" href="#">Show more replies</a></div>
  <form class="replyform" id="reply">
    <label class="field"><span>Your reply</span><div class="paper"><textarea class="textarea" data-words="40" placeholder="Something kind is enough"></textarea><span class="paper__count">0 / 40 words</span></div></label>
    <p class="replyform__to">Replying to a reply · <a href="#">Cancel</a></p>
    <p class="hint">Be kind: someone who is hoping will read this. Replies are anonymous.</p>
    <button class="btn btn--primary btn--sm">Send reply</button>
  </form>
</section>
<section class="replies replies--closed" aria-labelledby="th-off"><h2 id="th-off" class="side-title">Replies</h2><p class="replies__off">Replies are turned off for this post.</p></section>
</div>`, `# Thread
Anonymous replies under a post, one level deep.

- **One level:** a reply to a reply goes under its top-level reply (\`reply__kids\`, \`reply--kid\`), so a thread never turns into a staircase on a phone.
- Each reply: a ShapeAvatar, a name line (\`reply__op\` "Original poster" in \`brand\`; \`reply__you\` "You" in \`tx-3\`), the words in the serif, then Reply and the IconButtons (report; delete for the writer; hide for the poster).
- **Hidden replies** with answers under them keep their place: \`reply--gone\` with an empty avatar (\`av--gone\`) and "This reply was hidden." in italic \`tx-3\`, so the answers still make sense.
- **Turned off** (\`replies--closed\`): one quiet line, no replies and no count. Show the same line however replies were turned off (by the poster, or on a made-up sample post), so the two look alike.
- The form: a text box with a WordCount, "Replying to a reply · Cancel" (\`replyform__to\`, hidden until used), one kind line, and a small primary button. Keep the reply's own anti-abuse check (such as Turnstile) inside the form, and drop it once it has passed.
- "Show more replies" is a LoadMore. New replies wash \`glow-soft\` (\`reply--new\`).
- Ask for kindness in the hint, and back it with a check on the server: replies speak to a person, so they need a stricter check than posts.`);

  comp('WordCount', 'Forms', 210, `<div class="ds-col" style="max-width:520px">
  <label class="field"><span>Your wish</span><div class="paper"><textarea class="textarea" data-words="25">Peace and good health for my whole family</textarea><span class="paper__count">8 / 25 words</span></div></label>
  <label class="field"><span>Too long</span><div class="paper"><textarea class="textarea" data-words="5">Please keep it short, a few words are enough</textarea><span class="paper__count is-over">9 / 5 words</span></div></label>
</div>`, `# WordCount
A live "8 / 25 words" in the corner of a text box (\`paper\`, \`paper__count\`); \`is-over\` turns it \`warn\` and bold past the limit.

- Count words, not characters: people think in words. Keep a character cap on the server as a backstop.
- \`community.js\` drives every \`textarea[data-words]\` inside a \`paper\`: it updates the count as you type and sets a validity message past the limit, so the form explains itself before sending. Set \`data-over\` for your own message ("Please keep your reply to {n} words or fewer.").
- The count is \`aria-live="polite"\` only if you need it read out; most people only need it at the limit, which the validity message covers.`);

  comp('NewsDot', 'Navigation', 190, `<div class="ds-col">
  <nav class="top__nav"><a href="#">Board</a><a href="#">Spaces</a><a class="has-news" href="#">My wishes<span class="vh"> (new activity)</span></a></nav>
  <nav class="tabbar"><a class="tab" href="#"><span class="tab__icon">${I('house')}</span>Home</a><a class="tab" href="#"><span class="tab__icon">${I('trending-up')}</span>Board</a><a class="tab" href="#"><span class="tab__fab">${I('plus')}</span>Wish</a><a class="tab" href="#"><span class="tab__icon">${I('layout-grid')}</span>Spaces</a><a class="tab has-news" href="#"><span class="tab__icon">${I('heart')}</span>Mine<span class="vh"> (new activity)</span></a></nav>
</div>`, `# NewsDot
An 8px \`brand\` dot at the top corner of a link, when there is something new behind it (prayers, hearts or replies on your own posts).

- Add \`has-news\` to the link and a \`vh\` note ("new activity") for screen readers. In the TabBar the dot sits by the icon.
- Decide in the browser: keep the counts you last saw in \`localStorage\` and compare. Nothing needs storing on the server.
- Clear it when the person opens the page it points to. One dot, never a number: it invites a look, it doesn't nag.`);

  comp('LoadMore', 'Lists', 170, `<div class="ds-col">
  <ol class="items" id="wall"><li class="item item--plain"><div><p class="item__text">A safe journey home for my father</p><p class="item__meta"><span>Anonymous</span></p></div></li></ol>
  <div class="loadwrap"><a class="btn btn--ghost btn--sm loadmore" href="#" data-loadmore="#wall">Show more wishes</a><a class="btn btn--ghost btn--sm loadmore" href="#" aria-busy="true">Show more wishes</a></div>
</div>`, `# LoadMore
"Show more" under a list: a real link to the next part (\`/wall?after=<cursor>\`) that \`community.js\` turns into a fetch.

- Give the link \`data-loadmore\` with a selector for the list (an id, such as \`#wall\`). The script asks for JSON (\`x-requested-with: fetch\`), expects \`{ html, next }\`, adds \`html\` to the list, and points the link at \`next\` or removes it when \`next\` is empty. Without the script, the link opens a plain page with the next part.
- Use a cursor (the last item's time and id), not a page number: new posts arriving meanwhile then never shift what you see.
- \`aria-busy="true"\` while loading shows three soft dots and blocks a second click.
- Cap it (1000 items is plenty) and say what the button adds ("Show more wishes", not "More").
- For ranked lists where people jump around, use the Pager instead.`);

  comp('HelpBox', 'Feedback', 200, `<div class="ds-col" style="max-width:560px"><div class="helpbox" role="note"><h2>You don't have to carry this alone</h2><p>If you are thinking of harming yourself, please talk to someone today. In India, call Tele-MANAS on <a href="tel:14416">14416</a>, free, any time. Elsewhere, find a free helpline at <a href="https://findahelpline.com">findahelpline.com</a>.</p></div></div>`, `# HelpBox
A warm box that stays on the page, for help someone may need now: helplines, emergency numbers. Note is too quiet for this and a Toast goes away.

- A short heading that speaks to the person, one paragraph, and the numbers as \`tel:\` links in bold.
- \`glow-soft\` background with a \`glow\` hairline; text stays \`tx\` (never \`warn\`: this is care, not an error).
- Show it in place of what the person was doing (instead of posting their words), and keep their words private.
- Write it with someone who knows the subject, and check the numbers for each country you serve.`);
}
