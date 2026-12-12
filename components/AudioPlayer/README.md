# AudioPlayer
Two sizes around one `<audio>` element.

- **Player** `.player`: cover, title and show, a range scrubber in `brand` with elapsed and remaining time, then speed (1×, 1.25×, 1.5×, 2×), back 15 s, a 60px play button, forward 30 s, and share.
- **Mini player** `.miniplayer`: an inverse bar that sticks above the bottom TabBar (or the page bottom) while audio plays on any page, with a thin progress line along its bottom edge. Tapping its text opens the full player.
- Wire it to the Media Session API so lock screens and headphones control it. Every control has an `aria-label`; the scrubber is a real range input, so keys work.
