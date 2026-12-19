// News, podcast and sharing components for Lantern 0.2. Imported by gen-components.mjs.
import { brand, lucideMore } from './brand-icons.mjs';

export default function addNews({ comp, I, extra, hv }) {
  const shareIcon = extra.share.replace('<svg ', '<svg class="ui-icon" ');
  const L = (n) => `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${lucideMore[n]}</svg>`;
  const thumb = (h, cls = '', inner = '', style = '') => `<span class="thumb ${cls}" style="${style}${hv(h)}">${inner}</span>`;

  // one share row, reused by several cards
  const services = [['whatsapp', 'WhatsApp'], ['x', 'X'], ['facebook', 'Facebook'], ['linkedin', 'LinkedIn'], ['telegram', 'Telegram'], ['reddit', 'Reddit']];
  const shareRow = ({ cls = '', label = true, native = true, list = services, email = true, copy = true, url = 'https://example.com/story', title = 'River towns plan for a wetter decade' } = {}) =>
    `<ul class="sharebar ${cls}" data-url="${url}" data-title="${title}">` +
    (label ? `<li><span class="sharebar__label">Share</span></li>` : '') +
    (native ? `<li><button class="share share--native" type="button">${shareIcon}Share</button></li>` : '') +
    list.map(([s, n]) => `<li><a class="share share--${s}" data-service="${s}" href="#" aria-label="Share on ${n}" title="${n}">${brand(s)}</a></li>`).join('') +
    (email ? `<li><a class="share share--email" data-service="email" href="#" aria-label="Share by email" title="Email">${L('mail')}</a></li>` : '') +
    (copy ? `<li><button class="share share--copy" data-service="copy" type="button" aria-label="Copy link" title="Copy link">${L('link')}</button></li>` : '') +
    `</ul>`;

  // ---------------- News ----------------
  comp('StoryCard', 'News', 470, `<div class="ds-col" style="max-width:820px"><div class="storygrid">
  <article class="story">${thumb('teal')}<p class="kicker" style="${hv('teal')}">Climate</p><h3 class="story__title"><a href="#">River towns plan for a wetter decade</a></h3><p class="story__dek">Councils along the valley are moving homes, not walls, after three floods in five years.</p><p class="meta"><strong>Asha Rao</strong><time>2h ago</time><span>6 min read</span></p></article>
  <article class="story">${thumb('indigo')}<p class="kicker" style="${hv('indigo')}">Technology</p><h3 class="story__title"><a href="#">The quiet return of the small, cheap phone</a></h3><p class="story__dek">Sales of basic handsets rose for the first time in a decade.</p><p class="meta"><strong>Tom Okafor</strong><time>5h ago</time></p></article>
  <article class="story">${thumb('ochre')}<p class="kicker" style="${hv('ochre')}">Travel</p><h3 class="story__title"><a href="#">Night trains are back, and they are full</a></h3><p class="meta"><time>Yesterday</time><span>4 min read</span></p></article>
</div></div>`, `# StoryCard
The basic news card: a 16:9 picture, a kicker (the section, in its hue), a headline, an optional dek (up to three lines), and a meta line. The whole card is one link: the headline's \`<a>\` stretches over the card, so keep only one link inside.

- \`.story\` in a \`.storygrid\` (auto-fill columns, min 230px). For other sizes see StoryLead and StoryRow.
- \`.thumb\` holds an \`<img>\` (object-fit cover). Without one it shows soft art in the section's hue, so pages never show a broken box while pictures load.
- Kicker: 12.5px uppercase, 0.06em tracking, the section's \`accent\`. Headline: Figtree 700, 20px, -0.02em, balanced wrap. The hover underline is \`brand\`.
- Meta: \`tx-3\` items with \`·\` separators; the author in \`tx-2\` semibold. Use \`<time datetime>\`.`);

  comp('StoryLead', 'News', 360, `<div class="ds-col" style="max-width:900px"><article class="story story--lead">${thumb('rust', '', '', 'aspect-ratio:4/3;')}<div class="story__body"><p class="kicker" style="${hv('rust')}">Food</p><h2 class="story__title"><a href="#">The farmers who brought millet back to the city table</a></h2><p class="story__dek">Ten years ago nobody in town sold it. Now three markets run out by noon.</p><p class="meta"><strong>Meera Iyer</strong><time>Today, 7:10</time><span>9 min read</span></p></div></article></div>`, `# StoryLead
The top story: picture and words side by side on wide screens, stacked when there's no room (an auto-fit grid, no media query). The headline is clamp(26px, 3.2vw, 38px) at -0.03em; the dek is in Marcellus at 18px.

- One per page section. Use a 4:3 or 3:2 picture here.
- Put \`fetchpriority="high"\` on the lead picture and lazy-load the rest.`);

  comp('StoryRow', 'News', 380, `<div class="ds-col" style="max-width:520px"><div class="frontpage__side">
  <article class="story story--row"><div class="story__body"><p class="kicker" style="${hv('indigo')}">Science</p><h3 class="story__title"><a href="#">A cheaper test for dengue passes its first trial</a></h3><p class="meta"><time>1h ago</time></p></div>${thumb('indigo')}</article>
  <article class="story story--row"><div class="story__body"><p class="kicker" style="${hv('teal')}">Health</p><h3 class="story__title"><a href="#">Walking after meals: what the new study does and doesn't show</a></h3><p class="meta"><time>3h ago</time><span>5 min read</span></p></div>${thumb('teal')}</article>
  <article class="story story--text"><p class="kicker kicker--live">Live</p><h3 class="story__title"><a href="#">Election count: results from the coast</a></h3><p class="meta"><time>Updated 4 min ago</time></p></article>
</div></div>`, `# StoryRow
Compact stories for side columns and "Latest" lists: words left, a square thumbnail right (112px), a hairline between rows. \`story--text\` drops the picture.

- \`kicker--live\` swaps the dot for a slow pulse in \`brand\`. Use it only while a story is really being updated.
- Put rows inside \`.frontpage__side\` (the first row has no top line) or any list.`);

  comp('FrontPage', 'News', 520, `<div class="ds-col" style="max-width:980px"><div class="sechead"><h3>Top stories</h3><a href="#">All news ${I('arrow-right')}</a></div><div class="frontpage">
  <article class="story">${thumb('oxblood', '', '', 'aspect-ratio:3/2;')}<p class="kicker" style="${hv('oxblood')}">Culture</p><h2 class="story__title" style="font-size:28px;line-height:1.15;letter-spacing:-.03em"><a href="#">A library that lends tools, seeds and sewing machines</a></h2><p class="story__dek">It started with one shelf of drills. Now it has a waiting list.</p><p class="meta"><strong>Leah Kim</strong><time>40 min ago</time></p></article>
  <div class="frontpage__side">
    <article class="story story--row"><div class="story__body"><p class="kicker" style="${hv('indigo')}">Business</p><h3 class="story__title"><a href="#">Why corner shops are adding cafés</a></h3><p class="meta"><time>1h ago</time></p></div>${thumb('indigo')}</article>
    <article class="story story--row"><div class="story__body"><p class="kicker" style="${hv('teal')}">Climate</p><h3 class="story__title"><a href="#">Heat maps show which streets need trees first</a></h3><p class="meta"><time>2h ago</time></p></div>${thumb('teal')}</article>
    <article class="story story--row"><div class="story__body"><p class="kicker" style="${hv('ochre')}">Sport</p><h3 class="story__title"><a href="#">The village team that keeps beating the city</a></h3><p class="meta"><time>3h ago</time></p></div>${thumb('ochre')}</article>
  </div></div></div>`, `# FrontPage
A section of the home page: a section head (SectionHead), one large story and a column of StoryRows beside it. Two columns from about 680px wide, one column below.

- Order of a home page: BreakingBar, FrontPage, a StoryCard grid per section, MostRead and Newsletter in the side column, Podcast episodes, Pager.
- Each section's kicker takes that section's hue; the page itself stays neutral.`);

  comp('MostRead', 'News', 330, `<div class="ds-col" style="max-width:420px"><div class="sechead"><h3>Most read</h3></div><ol class="mostread">
  <li><div><a href="#">The quiet return of the small, cheap phone</a><p class="meta"><span>Technology</span></p></div></li>
  <li><div><a href="#">Night trains are back, and they are full</a><p class="meta"><span>Travel</span></p></div></li>
  <li><div><a href="#">Five questions to ask before you rent</a><p class="meta"><span>Money</span></p></div></li>
  <li><div><a href="#">What a four-day week did to one small firm</a><p class="meta"><span>Work</span></p></div></li>
</ol></div>`, `# MostRead
A numbered list for the side column. Big tabular numbers in \`tx-3\`, the first one in \`brand\`. Hairlines between items; headlines at 16px semibold.

- Show 5 to 10. Rank by reads in the last 24 hours, never by paid placement.`);

  comp('BreakingBar', 'News', 150, `<div class="ds-col" style="max-width:760px"><a class="breaking" href="#"><span class="breaking__tag">Breaking</span><span class="breaking__text">Bridge on the coast road closed after landslide; buses diverted through the hills</span><time class="breaking__time">2 min ago</time></a><a class="breaking" href="#"><span class="breaking__tag">Live</span><span class="breaking__text">Budget day: every announcement as it happens</span></a></div>`, `# BreakingBar
A single pill above the page for real breaking news or a live page. A \`brand\` tag with a slow blink, the headline (up to two lines), and how long ago.

- One at a time. Remove it when the story is no longer breaking.
- The blink stops under reduced motion.`);

  comp('ArticleHeader', 'News', 640, `<div class="ds-col" style="max-width:820px"><div class="progress" style="--p:38%"><span></span></div><header class="arthead">
  <ol class="crumbs"><li><a href="#">News</a></li><li><a href="#">Climate</a></li></ol>
  <h1 class="arthead__title">River towns plan for a wetter decade</h1>
  <p class="arthead__dek">Councils along the valley are moving homes, not walls, after three floods in five years.</p>
  <div class="arthead__bar"><div class="byline"><span class="avatar" style="${hv('teal')}">AR</span><div class="byline__text"><a class="byline__name" href="#">Asha Rao</a><p class="meta"><time>12 Dec 2026, 7:10</time><span>6 min read</span></p></div></div>${shareRow({ cls: 'sharebar--sm', label: false, list: services.slice(0, 3), email: false })}</div>
  <figure class="figure">${thumb('teal', 'thumb--wide')}<figcaption>Water reached the market square for the third time in five years. <b>Photo: A. Rao</b></figcaption></figure>
</header></div>`, `# ArticleHeader
The top of an article: breadcrumbs, headline, dek, a bar with the byline and a small share row, then the main picture with a caption.

- Headline: Figtree 700, clamp(30px, 4.6vw, 52px), -0.035em, balanced. Dek: Marcellus clamp(19px, 2vw, 22px) in \`tx-2\`.
- The bar has hairlines above and below. Byline: an avatar (initials on the section's tint until there's a photo), name, date and read time.
- Captions: 13.5px \`tx-3\`, with the credit in \`tx-2\` bold.
- A ReadingProgress bar (\`.progress.progress--top\`) sits sticky at the very top while reading; set \`--p\` from scroll.`);

  comp('ArticleBody', 'News', 860, `<div class="ds-col" style="max-width:760px"><div class="prose prose--dropcap">
  <p>When the river rose for the third time in five years, the council in Kallur stopped talking about higher walls. Instead it started buying houses, at fair prices, from the families who lived closest to the water.</p>
  <p>"We kept building the wall higher and the river kept finding a way around it," said the town's engineer. The <a href="#">full plan is online</a>, and it is short.</p>
  <h2>What changes this year</h2>
  <ul><li>Forty homes in the lowest streets will be bought and turned into a park that can flood.</li><li>New buildings must sit at least a metre above the 2024 water line.</li><li>A text alert goes out when the gauge upstream passes the warning mark.</li></ul>
  <blockquote class="pullquote"><p>We kept building the wall higher and the river kept finding a way around it.</p><cite>Town engineer, Kallur</cite></blockquote>
  <a class="related" href="#"><div><div class="related__label">Read next</div><div class="related__title">Heat maps show which streets need trees first</div></div>${thumb('teal')}</a>
  <p>Not everyone is convinced. Some families have lived on the riverbank for <strong>four generations</strong>, and say a fair price is not the same as a home.</p>
  <hr>
  <p>Reporting by Asha Rao. Additional reporting by Tom Okafor.</p>
</div><ul class="tags"><li><a href="#">floods</a></li><li><a href="#">climate</a></li><li><a href="#">local government</a></li></ul></div>`, `# ArticleBody
Long-form text in \`.prose\`: Figtree 18px with 1.75 leading at most 680px wide (about 70 characters). The body is in Figtree, not Marcellus, because articles need bold and italic.

- \`prose--dropcap\`: the first letter of the first paragraph in Marcellus, \`brand-2\`.
- Links are \`tx\` with a 2px \`brand\` underline. List markers are \`brand\`.
- **Pull quote** \`.pullquote\`: Marcellus clamp(22px, 2.6vw, 28px) with a 3px \`brand\` rule on the left.
- **Read next** \`.related\`: one inline card, at most one every six paragraphs.
- \`<hr>\` draws three dots. Tags (\`.tags\`) close the article.`);

  comp('AuthorCard', 'News', 230, `<div class="ds-col" style="max-width:640px"><div class="author"><span class="avatar avatar--lg" style="${hv('teal')}">AR</span><div><h3 class="author__name">Asha Rao</h3><p class="author__role">Climate reporter, Bengaluru</p><p class="author__bio">Asha covers rivers, heat and the towns learning to live with both. Before that she spent six years on the city desk.</p><div class="author__actions"><a class="btn btn--ghost btn--sm" href="#">All stories</a>${shareRow({ cls: 'sharebar--sm sharebar--outline', label: false, native: false, list: [['x', 'X'], ['linkedin', 'LinkedIn'], ['bluesky', 'Bluesky']], email: true, copy: false }).replace(/Share on /g, 'Asha Rao on ')}</div></div></div></div>`, `# AuthorCard
The writer's box at the end of an article: a large avatar, name, role, a two-line bio, a link to their stories and their profiles (the outline share style, labelled "<name> on X").`);

  comp('MediaCard', 'News', 330, `<div class="ds-col" style="max-width:820px"><div class="storygrid">
  <a class="story" href="#">${thumb('indigo', '', `<span class="thumb__play">${I('play')}</span><span class="thumb__badge">${I('play')} 4:12</span>`)}<p class="kicker" style="${hv('indigo')}">Video</p><h3 class="story__title">Inside the tool library, in four minutes</h3></a>
  <a class="story" href="#">${thumb('rust', '', `<span class="thumb__badge">${L('headphones').replace('ui-icon', 'ui-icon" style="fill:none;stroke:currentColor')} 38 min</span>`)}<p class="kicker" style="${hv('rust')}">Podcast</p><h3 class="story__title">Ep. 42: Why millet came back</h3></a>
</div></div>`, `# MediaCard
A StoryCard for video and audio: a centred white play button over the picture and a dark badge with the length in the corner. The play button grows a little on hover.

- Say what it is in the kicker (Video, Podcast). The length uses tabular numbers.`);

  comp('Newsletter', 'News', 290, `<div class="ds-col" style="max-width:640px"><div class="newsletter"><h3>The morning brief</h3><p>Five stories worth your time, every weekday at 7. Free.</p><form onsubmit="return false"><label class="vh" for="nl">Email</label><input class="input" id="nl" type="email" placeholder="you@example.com" autocomplete="email"><button class="btn btn--primary">Sign up</button></form><small>One email a day. Unsubscribe with one click.</small></div></div>`, `# Newsletter
A sign-up card on a \`brand-soft\` field: a title, one line on what you get and how often, an email field and a button side by side (stacked when narrow), and one line on unsubscribing.

- Ask for the email only. Say the frequency up front.`);

  comp('Pager', 'News', 150, `<div class="ds-col"><nav class="pager" aria-label="Pages"><a href="#" aria-label="Previous page">${L('chevron-left').replace('ui-icon', 'ui-icon ui-icon--dir')}</a><a href="#">1</a><span aria-current="page">2</span><a href="#">3</a><span>…</span><a href="#">12</a><a href="#" aria-label="Next page">${L('chevron-right').replace('ui-icon', 'ui-icon ui-icon--dir')}</a><div class="pager__more"><button class="btn btn--ghost">Load more stories</button></div></nav>
<nav class="pager pager--compact" aria-label="Pages"><a href="#" rel="prev">${L('chevron-left').replace('ui-icon', 'ui-icon ui-icon--dir')}Previous</a><span class="pager__at">Page 3</span><a href="#" rel="next">Next${L('chevron-right').replace('ui-icon', 'ui-icon ui-icon--dir')}</a></nav></div>`, `# Pager
Page numbers as pills (the current page in the inverse colour) with previous/next arrows, and an optional "Load more" button. Use real links so pages can be crawled; "Load more" can fetch the next page and fall back to the link.

- **Compact** \`pager--compact\`: Previous · Page 3 · Next across the width, for ranked lists where counting every page costs a query (fetch one row more than a page to know there is a next). Leave out Previous on page 1 and Next on the last, keeping an empty \`<span>\` so "Page n" stays centred. Mark page 2 onwards \`noindex\` if page 1 is the one people should find.`);

  // ---------------- Podcast ----------------
  comp('ShowHeader', 'Podcast', 330, `<div class="ds-col" style="max-width:900px"><div class="show"><span class="cover cover--lg" style="${hv('rust')}"><b>Slow<br>Food</b></span><div><p class="kicker" style="${hv('rust')}">Podcast · Weekly</p><h1 class="show__title">Slow Food</h1><p class="show__host">with Meera Iyer</p><p class="show__about">Stories of what we eat and who grows it. New episodes every Friday.</p><div class="show__actions"><button class="btn btn--primary btn--sm">${I('plus')} Follow</button><a class="listen" href="#" style="--c:#9933CC">${brand('applepodcasts')}Apple Podcasts</a><a class="listen" href="#" style="--c:#1ED760">${brand('spotify')}Spotify</a><a class="listen" href="#" style="--c:#FF0000">${brand('youtube')}YouTube</a><a class="listen" href="#" style="--c:var(--brand)">${L('rss')}RSS</a></div></div></div></div>`, `# ShowHeader
The top of a podcast page: cover art, a kicker, the show name, the host, one line about it, and where to listen.

- **Cover** \`.cover\`: a square with soft corners; without artwork it draws the show name on its hue with a warm light. Sizes \`cover--sm\` (48), default (72), \`cover--lg\` (184; 140 on phones).
- **Listen on** \`.listen\`: white pills with the service's mark in its own colour (\`--c\`). Apple Podcasts, Spotify, YouTube, Pocket Casts and an RSS link; the marks come from Simple Icons.
- Follow is the one primary button.`);

  comp('EpisodeCard', 'Podcast', 420, `<div class="ds-col" style="max-width:700px">
  <article class="episode"><span class="cover" style="${hv('rust')}"><b>SF</b></span><div><p class="meta"><span>Ep. 42</span><time>12 Dec</time></p><h3 class="episode__title"><a href="#">Why millet came back</a></h3><p class="episode__sum">Meera visits three farms and one very busy market stall to find out how an old grain got its place back.</p><div class="episode__foot"><button class="listenbtn"><span class="listenbtn__icon">${I('play')}</span>38 min</button><span class="minibar" style="--p:0%"><span></span></span>${shareRow({ cls: 'sharebar--sm', label: false, native: true, list: [], email: false, copy: true })}</div></div></article>
  <article class="episode"><span class="cover" style="${hv('indigo')}"><b>SF</b></span><div><p class="meta"><span>Ep. 41</span><time>5 Dec</time></p><h3 class="episode__title"><a href="#">The last salt pans</a></h3><p class="episode__sum">On the coast, a family keeps the old way going for one more season.</p><div class="episode__foot"><button class="listenbtn is-playing"><span class="listenbtn__icon">${I('pause')}</span>21 min left</button><span class="minibar" style="--p:46%"><span></span></span></div></div></article>
</div>`, `# EpisodeCard
One episode: cover, episode number and date, title, a two-line summary, then a listen button with the length (or the time left), a progress bar, and share.

- \`listenbtn\`: a grey pill with a round \`brand\` play icon; \`is-playing\` adds a soft halo and shows pause and time left.
- \`.minibar\` shows how much has been heard (\`--p\`). Keep progress per device, in localStorage.`);

  comp('EpisodeList', 'Podcast', 330, `<div class="ds-col" style="max-width:700px"><ul class="eplist">
  <li><button class="playbtn" aria-label="Play Why millet came back">${I('play')}</button><div><a class="eplist__title" href="#">Why millet came back</a><p class="meta"><span>Ep. 42</span><time>12 Dec</time></p></div><div class="eplist__end">38 min</div></li>
  <li><button class="playbtn is-on" style="--accent:var(--brand)" aria-label="Pause The last salt pans">${I('pause')}</button><div><a class="eplist__title" href="#">The last salt pans</a><p class="meta"><span>Ep. 41</span><time>5 Dec</time></p></div><div class="eplist__end">21 min left<span class="minibar" style="--p:46%"><span></span></span></div></li>
  <li class="is-played"><button class="playbtn" aria-label="Play Breakfast in six cities">${I('play')}</button><div><a class="eplist__title" href="#">Breakfast in six cities</a><p class="meta"><span>Ep. 40</span><time>28 Nov</time></p></div><div class="eplist__end"><span class="played">${I('check')} Played</span></div></li>
</ul></div>`, `# EpisodeList
All episodes in one white card: a play button, the title (two lines at most), episode number and date, and on the right the length, the time left with a bar, or "Played" in \`ok\`.`);

  comp('AudioPlayer', 'Podcast', 560, `<div class="ds-col" style="max-width:520px">
  <div class="player"><div class="player__top"><span class="cover" style="${hv('rust')}"><b>SF</b></span><div class="player__text"><h3 class="player__title">Why millet came back</h3><span class="player__show">Slow Food · Ep. 42</span></div></div>
  <div class="scrub"><label class="vh" for="scrub">Position</label><input id="scrub" type="range" min="0" max="2280" value="912"><div class="scrub__times"><span>15:12</span><span>-22:48</span></div></div>
  <div class="controls"><button class="ctrl ctrl--text" aria-label="Playback speed">1×</button><button class="ctrl" aria-label="Back 15 seconds">${L('rotate-ccw')}<small>15</small></button><button class="ctrl ctrl--main" aria-label="Pause">${I('pause')}</button><button class="ctrl" aria-label="Forward 30 seconds">${L('rotate-cw')}<small>30</small></button><button class="ctrl" aria-label="Share">${shareIcon}</button></div></div>
  <div class="miniplayer"><span class="cover cover--sm" style="${hv('rust')}"><b>SF</b></span><div class="miniplayer__text"><span class="miniplayer__title">Why millet came back</span><span class="miniplayer__sub">15:12 / 38:00</span></div><div class="miniplayer__ctrls"><button class="ctrl" aria-label="Back 15 seconds">${L('rotate-ccw')}</button><button class="ctrl ctrl--main" aria-label="Pause">${I('pause')}</button></div><span class="miniplayer__bar" style="--p:40%"><span></span></span></div>
</div>`, `# AudioPlayer
Two sizes around one \`<audio>\` element.

- **Player** \`.player\`: cover, title and show, a range scrubber in \`brand\` with elapsed and remaining time, then speed (1×, 1.25×, 1.5×, 2×), back 15 s, a 60px play button, forward 30 s, and share.
- **Mini player** \`.miniplayer\`: an inverse bar that sticks above the bottom TabBar (or the page bottom) while audio plays on any page, with a thin progress line along its bottom edge. Tapping its text opens the full player.
- Wire it to the Media Session API so lock screens and headphones control it. Every control has an \`aria-label\`; the scrubber is a real range input, so keys work.`);

  comp('Chapters', 'Podcast', 290, `<div class="ds-col" style="max-width:560px"><div class="sechead"><h3>Chapters</h3></div><ol class="chapters">
  <li><button><time>0:00</time>Why millet disappeared</button></li>
  <li><button><time>6:40</time>The first farm</button></li>
  <li class="is-now"><button><time>14:05</time>Market day</button></li>
  <li><button><time>27:30</time>Cooking it at home</button></li>
</ol></div>`, `# Chapters
Time-stamped chapters under the player; a tap jumps there. The current chapter is washed \`brand-soft\` and marked "Now". The same rows work for a transcript.`);

  // ---------------- Sharing ----------------
  comp('ShareBar', 'Sharing', 330, `<div class="ds-col" style="max-width:760px">
  ${shareRow()}
  ${shareRow({ cls: 'sharebar--brand', label: false, list: [...services, ['threads', 'Threads'], ['bluesky', 'Bluesky']] })}
  ${shareRow({ cls: 'sharebar--outline sharebar--sm', label: false, native: false })}
</div>`, `# ShareBar
A horizontal row of round share buttons. It wraps to a second line on narrow screens rather than scrolling.

- **Order:** the native **Share** button first (it opens the phone's own share sheet), then WhatsApp, X, Facebook, LinkedIn, Telegram, Reddit (Threads and Bluesky optional), then Email and Copy link.
- **Styles:** default (grey circles that fill with the brand colour on hover), \`sharebar--brand\` (always in brand colours, for the end of an article), \`sharebar--outline\` (white with a hairline, for quiet places), and \`sharebar--sm\` (34px).
- **share.js** (in this package) wires it up: it builds each service's link from \`data-url\` / \`data-title\` on the \`<ul>\`, shows the native button only where \`navigator.share\` works, copies the link (with a fallback) and turns the copy button green for two seconds, and fires a \`lantern:share\` event you can count.
- Every button has an \`aria-label\` ("Share on WhatsApp") and a \`title\`. The marks are decorative (\`aria-hidden\`).
- Brand marks come from Simple Icons (CC0); LinkedIn is drawn for Lantern. Use each mark only to link to its service, in its own colour or in one neutral colour.
- In dark mode, X and Threads turn white instead of black.`);
  comp('FollowBar', 'Sharing', 330, `<div class="ds-col" style="max-width:760px">
  <div class="follow"><p class="follow__label">Get our stories in your feed</p><ul class="follow__list">
    <li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on X (@lantern)">${brand('x')}<span>Follow on X</span></a></li>
    <li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on Facebook">${brand('facebook')}<span>Follow on Facebook</span></a></li>
  </ul></div>
  <div class="follow follow--sm"><p class="follow__label">Follow us</p><ul class="follow__list">
    <li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on X">${brand('x')}<span>X</span></a></li>
    <li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on Facebook">${brand('facebook')}<span>Facebook</span></a></li>
    <li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on YouTube">${brand('youtube')}<span>YouTube</span></a></li>
  </ul></div>
  <div style="padding:26px 20px;border-radius:24px;background:var(--ink-inverse);color:var(--on-inverse)"><div class="follow follow--center follow--inverse"><p class="follow__label">Follow us to catch the next update first</p><ul class="follow__list">
    <li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on X">${brand('x')}<span>Follow on X</span></a></li>
    <li><a class="follow__btn" href="#" target="_blank" rel="me noopener" aria-label="Follow on Facebook">${brand('facebook')}<span>Follow on Facebook</span></a></li>
  </ul></div></div>
</div>`, `# FollowBar
Links to the site's own social accounts: pill buttons with the service's mark and a label, under one short line. Use ShareBar to share a page, and FollowBar to follow the people who publish it.

- **Markup:** \`follow\` holds an optional \`follow__label\` (one line, such as "Get our stories in your feed") and a \`follow__list\` of \`follow__btn\` links, each a brand mark and a label ("Follow on X", or just "X" in tight places).
- **Plain links, no widgets.** The services' own follow buttons load heavy scripts and track readers. A link opens the profile in a new tab (\`target="_blank" rel="me noopener"\`); on phones it usually opens the app, where following is one tap. \`rel="me"\` also tells some services the account belongs to the site.
- **Styles:** default; \`follow--sm\` for footers; \`follow--center\` for end-of-page cards; \`follow--inverse\` on an inverse (\`ink-inverse\`) background, where the label turns light. Set \`--follow-label\` to give the label another colour.
- **Where:** the footer, the end of a story (under the ShareBar), and the "you're caught up" card at the end of a list.
- Each link has an \`aria-label\` that names the service and, where it helps, the handle. The marks are decorative (\`aria-hidden\`).
- List the same accounts in schema.org \`sameAs\` on the home page, and the X handle in \`twitter:site\`.`);

  // ---------------- Video card ----------------
  const vthumb = (h, len, title) => `<span class="videocard__thumb" style="${hv(h)}"><span class="videocard__play" aria-hidden="true">${I('play')}</span><span class="videocard__len"><span class="vh">Length </span>${len}</span></span>`;
  comp('VideoCard', 'Podcast', 470, `<div class="ds-col" style="max-width:820px"><ul class="videogrid">
  <li class="videocard">${vthumb('rust', '4:12')}<div class="videocard__body"><p class="videocard__kicker">India</p><h3 class="videocard__title"><a href="#">Why millet came back to the city table</a></h3><p class="videocard__text">Meera visits three farms and one very busy market stall, and asks why a grain nobody sold ten years ago now runs out by noon.</p></div></li>
  <li class="videocard">${vthumb('teal', '38:05')}<div class="videocard__body"><p class="videocard__kicker" style="${hv('teal')}">Health</p><h3 class="videocard__title"><a href="#">The heat plan is a lovely PDF</a></h3><p class="videocard__text">Cities wrote plans for 45°C summers. Few put money behind them.</p></div></li>
  <li class="videocard"><span class="videocard__thumb">${L('headphones').replace('ui-icon"', 'ui-icon" style="fill:none;stroke:currentColor"')}</span><div class="videocard__body"><h3 class="videocard__title"><a href="#">An episode without a thumbnail yet</a></h3><p class="videocard__text">The thumbnail falls back to a quiet icon on the fill colour.</p></div></li>
</ul></div>`, `# VideoCard
One episode or video, the way video sites show them: a 16:9 thumbnail with a play button in the corner and the length, then the title and two lines of summary. The whole card is one link.

- **Markup:** \`videocard\` holds \`videocard__thumb\` (an \`<img>\`, or an icon while there is none), \`videocard__play\` (bottom start, a \`brand\` circle with a soft halo that grows on hover), \`videocard__len\` (bottom end, a dark badge with tabular numbers), then \`videocard__body\` with an optional \`videocard__kicker\`, the \`videocard__title\` link and \`videocard__text\`.
- **One link:** the title's \`<a>\` stretches over the card (\`::after\`), so the whole card is tappable and screen readers hear one link. The play circle is decorative; a focus ring goes round the card.
- **Text:** the title and the summary each stop at two lines. The kicker takes the local \`accent\` (a section hue) or \`brand\`.
- **Grid:** \`videogrid\` lays cards in columns of at least 280px, one column on phones.
- **Images:** 16:9 at 1600×900, shown with \`srcset\` (a 640px copy for cards) and \`loading="lazy"\`. Keep text inside the middle of the image, clear of the play button and the badge.`);

  // ---------------- Top loader ----------------
  comp('TopLoader', 'Feedback', 230, `<style>@keyframes lt-demo{0%{transform:translateX(-100%)}10%{transform:translateX(-80%)}45%{transform:translateX(-42%)}75%{transform:translateX(-14%)}88%{transform:translateX(0)}100%{transform:translateX(0)}}@keyframes lt-demo-fade{0%,86%{opacity:1}96%,100%{opacity:0}}.lt-demo .toploader{opacity:1;animation:lt-demo-fade 3.2s infinite}.lt-demo .toploader__bar{animation:lt-demo 3.2s cubic-bezier(.3,.6,.4,1) infinite}</style>
<div class="ds-col" style="max-width:760px">
  <div style="position:relative;border-radius:var(--r-md);overflow:hidden;box-shadow:inset 0 0 0 1px var(--line);background:var(--bg)"><div class="toploader toploader--static is-on" style="opacity:1"><span class="toploader__bar" style="transform:translateX(-36%)"></span></div><div style="display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line);font:700 17px var(--font-text);letter-spacing:-.02em">Lantern<span style="margin-left:auto;font:500 13px var(--font-text);color:var(--tx-3)">64%</span></div><div style="padding:16px;color:var(--tx-3);font-size:14px">Loading the next page…</div></div>
  <div class="lt-demo" style="position:relative;border-radius:var(--r-md);overflow:hidden;box-shadow:inset 0 0 0 1px var(--line);background:var(--bg)"><div class="toploader toploader--static"><span class="toploader__bar"></span></div><div style="padding:14px 16px;font:500 13px var(--font-text);color:var(--tx-3)">Animated: start → creep → done → fade</div></div>
</div>`, `# TopLoader
A 3px \`brand\` bar fixed to the very top edge of the window while the next page or data loads, with a soft glow at its leading end. It moves quickly at first, slows near 90% and waits there, then runs to the end and fades out when the load finishes. The idea comes from outbid.lol.

- **loader.js** (in this package) adds the bar for you: \`Lantern.loader.start()\`, \`.set(0.4)\` and \`.done()\`. Call them around \`fetch\` or route changes in an app.
- For server-rendered sites, load it with \`data-auto\`: \`<script src="loader.js" data-auto defer></script>\`. It starts on clicks to links on the same site and on form submits, and finishes when the next page shows (including back/forward). Add \`data-noloader\` to a link to skip it.
- It sits above everything (\`z-index: 9999\`), never takes clicks, and is a \`progressbar\` with \`aria-valuenow\`. Under reduced motion it jumps instead of sliding.
- \`toploader--thick\` makes it 4px; \`toploader--static\` places it inside a box (for previews).`);
}
