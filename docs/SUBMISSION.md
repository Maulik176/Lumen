# Submission: what the winners did, and Lumen's plan

This file collects what we learn from past winners of Reddit's Daily Games hackathon (Jan–Feb
2026, same four judging criteria as ours) and turns it into Lumen's Devpost page, gallery and
video. **Only patterns seen in a winning entry go in "What the winners did".** Lumen's plan
below follows from those patterns; nothing in it is a guess about what judges like.

Sources: the hackathon page (redditdailygames2026.devpost.com, rules and project gallery), each
winner's Devpost page, gallery images and video. Reddit links can't be opened by Claude's
browsers; Maulik pastes anything from reddit.com.

Judging criteria (equally weighted, ours too): **Delightful UX, Polish, Reddity, Recurring
Content.** Sub-prizes last time: Best Use of GameMaker, Best Mobile Game Play, Best Use of User
Contributions.

---

## This year's official rules, checked Mon Dec 7 (Maulik pasted them; redditgameofday2026.devpost.com/rules)

Dates: submissions and the feedback survey close **Tue Dec 8, 6:00 pm PT (Wed Dec 9, 07:30 IST)**.
Judging runs **Dec 9-16**, and winners are announced around Dec 17. After the deadline the Devpost
submission can't be changed. Judging has two stages: first a pass/fail check that the project fits
the theme and uses Devvit. Then four equally weighted criteria: Delightful UX, Polish, Reddity, Daily
Content. Ties go to the higher Delightful UX score first, then Polish, Reddity, Daily Content.
"Judges are not required to test the Project and may choose to judge based solely on the text
description, images, and video." A project wins at most one prize.

| Requirement (the rules' words, shortened) | Lumen | State |
|---|---|---|
| Project built on Reddit's Developer Platform, Devvit Web | Devvit Web 0.15, Three.js | Met |
| Text description of features and functionality | `docs/DEVPOST.md` | Ready: video and #14 links filled (Dec 7) |
| Video under one minute, showing it working on its device, public on YouTube/Vimeo/... | v4, 58.0 s (YouTube shows 0:58), real Reddit recordings on iPhone, Android and desktop: https://youtu.be/QFJajQA6c0c | Met: public (checked Dec 7) |
| Only materials we own or hold a licence for, in the game and the video | Game: own code, OFL font, synthesised sound, Reddit's own snoovatars. Video: "EONA – Emotional Ambient Pop" by Rockot under the Pixabay Content License (free use, no attribution required), recorded in `docs/VIDEO.md`; the YouTube thumbnail uses Reddit's logo beside "A daily puzzle on Reddit", to say where the game lives | Met |
| App listing link | developers.reddit.com/apps/lumen-game | Met |
| Detailed README.md in the root: the game and how to play | `README.md` ("How to play", line 53) | Met |
| Demo post: the test subreddit and a post running the game; subreddit public | r/lumen_game_dev (public); Lumen #14 Sparrow Hearth (posted 05:38 IST Dec 7), https://www.reddit.com/r/lumen_game_dev/comments/1yeosfq/lumen_14_sparrow_hearth_monday_gentle/ | Met |
| The post "in a public subreddit with less than 200 members" | r/lumen_game_dev: 12 members (Maulik, Dec 7) | Met |
| Free and without restriction for judges **until the Judging Period ends (Dec 16)** | Live since Nov 26; 90 islands run to Feb 2027 | Keep it live and unchanged through Dec 16 (below) |
| New project, or significantly updated during the event | First commit Nov 12 (the event opened Nov 11) | Met |
| English | All materials | Met |
| Optional: public repository | github.com/Maulik176/Lumen | Met |
| Optional: feedback survey ("completeness, viability, and potential impact"; "actionable comments ... bug reports, user interface improvements, suggested integrations"; one per entrant) | `docs/FEEDBACK-SURVEY.md` | **Submitted Dec 7** (proof: `captures/2026-12-07-submission/feedback-survey-recorded.png`) |

**Decided (Maulik, Dec 7: "Yes, freeze to Dec 16"):** no uploads from submission until
judging ends on Dec 16, except a fix for something that breaks the judge path. Judges may open
the game at any time between Dec 9 and 16, and a change during judging could break what they
score. That moves the overlapping-beams fix (CLAUDE.md pending item 6) to after Dec 16.

---

## What the winners did

### BridgeDit! Cosy Bridge-Building (Best Daily Game) — studied Nov 16

**The judges' words:** "3D cozy bridge building puzzle game! Build your own levels to challenge
others and compete to be the best bridge engineer of the day. We were blown away by the
thoughtful user experience, original take on daily gameplay, ease AND intricacy, and the
potential to build community through bridges."

**The game:** drag to build a bridge between a start point, a checkpoint and a goal; five
materials with different strength and cost; a running cost; press play and cars drive across,
some days with an earthquake. Leaderboard by lowest cost or time, each entry a picture of that
player's bridge. A level editor posts every player-made level as its own post; the author's
daily levels come from the same editor. Built in two weeks.

**Lessons, each with what we saw:**

1. **The judges repeat your tagline.** His Devpost tagline: "Build your own levels to challenge
   others! Compete to get the lowest cost and best time!" The judges' blurb: "Build your own
   levels to challenge others and compete to be the best bridge engineer of the day." Write the
   one sentence we want quoted, and put it first everywhere.
2. **One gallery picture per feature heading.** His "What it does" has seven headings (build,
   compete, level builder, daily, play anywhere, earthquakes, themes); the gallery has a picture
   for each. A judge who only flicks through the gallery still gets the whole pitch.
3. **The cover moves.** The first gallery item is a small GIF of play, so the thumbnail reads as
   a game.
4. **A real logo is its own gallery item.** A wordmark with a bridge drawn into the letters,
   transparent background.
5. **One caption style on every captioned picture:** a big capitalised headline and one short
   benefit line ("VARIED LANDSCAPES / Each level is its own puzzle!", "CHOOSE YOUR OWN THEME /
   Make your bridge your own").
6. **Split pictures show variety in one frame:** two levels top and bottom; the same bridge in
   two themes with a wipe between them.
7. **Real Reddit around the game.** Screenshots keep the post title ("[HARD] Spirals Galore
   (Daily Challenge #4)"), the Join button and the close button; one phone GIF is the Reddit
   feed itself. It proves the game lives in Reddit, not in a mock-up.
8. **Phone captures in portrait, separate from desktop ones:** the feed card and a play
   session, recorded on an Android phone. The video ends on phone and desktop side by side:
   "Daily puzzles, on any device!" (There is a Best Mobile Game Play sub-prize.)
9. **Proof the community feature is real.** The level editor screenshot shows "Test Level" and
   "Post Level"; the leaderboard shows other players' actual bridges.
10. **GIFs small, stills large.** GIFs at 320×240 and 360×640; stills around 2000 px wide, 16:9.
11. **Difficulty in the post title**, so the feed says how hard it is before anyone opens it:
    "[HARD] Cantilevering", "[MEDIUM] suspension or not?".
12. **Feed card social proof:** level name, difficulty chip, "3 plays · 0% cleared · 0 hearts",
    one huge button ("LET'S BUILD!"), "Browse levels", and the creator's snoovatar and name.
13. **A short write-up in Devpost's standard headings,** about 350 words. Every feature is a
    heading and one sentence. "Inspired by classics like Poly Bridge" gives judges a picture
    in four words. It has a story ("Embrace user-generated content": the editor he needed for
    daily levels became the community feature) and a feat ("in just 2 weeks").
14. **Video: 59 seconds, a tutorial,** no voice, a caption box per step (press and drag, select
    materials, move the camera, start/checkpoint/goal, unlock the camera, post to the
    leaderboard, daily puzzles on any device).
15. **Player-made content was at the centre of the win.** The judges' blurb opens and closes on
    it. Lumen cut the Island Builder; this is our biggest gap against him (brief O-14 in
    `HANDOFF.md`, needs Maulik's yes).

**What he got away with, that we should not copy:** an FPS counter in every picture and the
video; "Anonymous User" on every leaderboard entry; plain black caption bars that don't match
his game.

### The write-ups of all 14 winners (read Dec 5, before drafting Lumen's text)

Read on devpost.com: the four named prizes in full, the ten Honorable Mentions by length and
headings, plus ModDesk 98 in full. The judges' only public words are BridgeDit's (above); the
results update names the Helper and Feedback awardees with no comments.

| Project | Prize | Words | Video | Gallery | Headings |
|---|---|---|---|---|---|
| BridgeDit! | Best Daily Game | 405 | yes | 5 | Devpost standard; 7 feature sub-headings |
| Sneakle | Best Use of GameMaker | 263 | no | 2 | Devpost standard |
| SerpenTiles | Best Mobile Game Play | 322 | no | 11 | Own: Goal, Modes, Rules, Actions, "Reddit-Y" |
| krawlings | Best Use of User Contributions | 488 | yes | 7 | Devpost standard |
| Honorable Mentions (10) | $1k each | 66 to 1,621 | 6 of 10 | 0 to 10 | mostly Devpost standard |

**What the text did, each seen in a winner:**

1. **Short.** The four named prizes wrote 263 to 488 words. Length did not decide anything:
   Honorable Mentions range from 66 to 1,621. About 350 words is right for Lumen.
2. **A familiar game in the first lines.** Every named winner places itself next to something
   judges know: Poly Bridge (BridgeDit), Boggle, Squaredle, Bananagrams, Battleship and Wordle
   (Sneakle), the Chao garden in Sonic Adventure (krawlings), Papers, Please (ModDesk 98).
   Lumen needs one such line.
3. **The Reddit features named one by one.** SerpenTiles, the Best Mobile winner, has its own
   "Reddit-Y" heading listing the daily discovery feed, a leaderboard per daily, sharing as a
   post or comment with a snapshot, and a creation count in user flair. BridgeDit says it uses
   Devvit's social features "all without ever leaving Reddit". Lumen has more of these than
   any of them (shared sky with snoovatars, board, results thread, flair, community islands,
   Sunday pick, Islandwright): give them their own heading, the "Reddity" criterion's words.
4. **Daily content said plainly.** Sneakle: a daily puzzle, daily leaderboards, per-player and
   per-puzzle stats, plus moderator tools (a queue of daily puzzles, editing postData). Lumen's
   moderator menu (post today's island, exclude from the Sunday pick) earns one line too.
5. **Player-made content as a story.** BridgeDit's "What we learned": the editor he needed for
   his own daily levels became the players' feature. krawlings (User Contributions) embeds a
   level editor and lets players "wave" at each other's pets with a comment. Sneakle's "What's
   next" was a community puzzle builder, which Lumen already has, with a weekly vote.
6. **One concrete feat.** BridgeDit: a 3D physics puzzle "in just 2 weeks". krawlings: its own
   ray tracer in Rust and wasm to make comment GIFs, and Godot export templates shared with
   other entrants. Lumen's: every one of 90 islands has a par proven minimal by an exact solver,
   and the same solver checks every player's island before it can be published.
7. **Honest about limits.** krawlings names an iPhone scrolling bug it could not test;
   SerpenTiles calls its comment snapshot "buggy" and links the bug. Neither was punished.
   Lumen's playtest-build note (below) belongs in the same plain tone.
8. **Mobile and accessibility, said.** SerpenTiles' gallery shows the feed card, discovery,
   leaderboard and settings, and its text mentions colour-blind-friendly tile sets. Lumen's
   colour shapes (triangle, circle, square) and Reduce Motion path are worth a sentence.
9. **Small "Built with" and links.** Three to five tags. "Try it out" is the subreddit, and for
   krawlings also the app's developers.reddit.com page.

**What not to copy:** feature headings in a mix of capitals and exclamation marks (Lumen's
voice is calm), and the empty sections ("How we built it: lots of hard work").

**What the winners did not do, that Lumen can:** none put a number on players or community
content in the text. Lumen has real ones (players on the board, community islands and their
makers, the first community Sunday). Ask Maulik for them before drafting.

---

## Lumen's plan

### Tagline (lesson 1)

Draft: "Bend the light into every lantern, then send your own lantern up into a sky shared with
everyone who lit tonight's island."

### Gallery (lessons 2–10)

Captions use Lumen's warm paper panel and Young Serif instead of a plain bar, one style for all.
No `?perf=1` overlay in any picture. Real snoovatars and names (with permission) where players
appear.

| # | Picture | Caption | Criterion | How | When |
|---|---|---|---|---|---|
| 1 | **Cover GIF:** your lantern rises into a sky full of lanterns | ONE SKY / everyone who lit tonight's island | Reddity | Trailer mode, screen recording | After launch (needs a full sky) |
| 2 | Lumen logo | — | Identity | **Made:** `content/brand/png/wordmark-on-dark-1600.png` (Devpost thumbnail: `devpost-thumbnail-game-1500x1000.png`, the real island; the sky-only `devpost-thumbnail-1500x1000.png` is the spare) | Done |
| 3 | Five biomes side by side | A NEW ISLAND EVERY NIGHT / gentle Monday, demanding Saturday | Recurring content | `npm run hero` renders | Any time |
| 4 | Light travelling, a mirror turning, a prism splitting | BEND THE LIGHT / tap to place, tap to turn | Delightful UX | `scripts/shoot.mjs` at exact size | Any time |
| 5 | Colour shapes close up | COLOUR IS NEVER THE ONLY CLUE / triangle, circle, square | Polish | Local screenshot | Any time |
| 6 | Tonight's board with snoovatars | TONIGHT'S BOARD / fewest pieces, then fastest | Reddity | Reddit | After launch |
| 7 | See others' islands: the list with pictures, and one player's island lit | HOW DID THEY LIGHT IT? | Reddity | Local screenshot, then Reddit with real players | Any time / after launch |
| 8 | **Phone GIF:** feed card, tap, play, inside the Reddit app | PLAYS RIGHT IN THE POST | Mobile | Maulik, iPhone screen recording | After launch |
| 9 | **Phone GIF:** Lock in, nightfall, lanterns bloom, with Reduce Motion on | LOCK IN, AND NIGHT FALLS | Delightful UX | Maulik, iPhone | After launch |
| 10 | Results comment thread with shared replies | SHARE IN THE RESULTS THREAD | Reddity | Maulik, phone screenshot | After launch |
| 11 | Archipelago map | EVERY PAST ISLAND, ONE MAP | Recurring content | Local screenshot | After a week of islands |
| 12 | Weekday difficulty ramp and "90 islands, every par proven minimal" | EVERY ISLAND IS PROVEN SOLVABLE | Polish | From `npm run report` | Any time |

Sizes: GIFs at phone width (about 360×640) or 320×240; stills 16:9 around 2000 px wide.
Check Devpost's current limits on the upload form before exporting.

**Raw material:** `docs/CAPTURES.md` lists every phone capture from the test runs (real Reddit
app, real iPhone) and which gallery item or video beat each one serves. Use it as the shot list,
then re-record those moments at full resolution.

**Showcase islands for the Builder pictures** (outside review, Nov 19): the checker proves an
island can be solved, not that it is fun. Before the Builder pictures and the first community
posts, build two or three islands by hand, each with one clear discovery: a rock that forces an
unexpected detour, a prism whose two colours need two routes, a stone mirror that has to be
used. Play-test them on friends before they appear in the gallery.

### Write-up (lesson 13)

Devpost's standard headings, about 350 words. Under "What it does", one heading and one
sentence per gallery picture above, in the same order. Inspiration names the light-and-mirror
puzzle family in a few words. Story: one night, one island, one shared sky. Feat: every island
is checked by an exact solver, so par is proven, not guessed.

### Video (lesson 14)

About 60 seconds, captions in Lumen's style, no voice needed. Order: tap to place, tap to turn,
prism, all lit, Lock in, nightfall, the shared sky, tonight's board. End on phone and desktop
side by side. Record with the trailer (`HANDOFF.md`, submission checklist). A longer full
walkthrough can be linked from the write-up.

### The example post for judges (decided Dec 4, Maulik)

Devpost's "Link to test post" is **Lumen #14, Sparrow Hearth** (Mon Dec 7, blossom, Gentle, par
2): copy its URL from r/lumen_game_dev after 05:30 IST on Dec 7. Why: during judging (Dec 9-16)
every daily post is a past night and plays as practice, so the linked post should be the gentlest
first visit. On #14 a newcomer gets the tutorial and then the island: no warm-up offer (only
Thursday to Saturday) and no rule cards (two suns, mirrors only), in the warm blossom world. On a
Friday the same newcomer meets the tutorial, the warm-up offer and three rule cards first. The
write-up and the form also say: tonight's island is always the top post of r/lumen_game_dev.
Signed-out play passed on real Reddit (Dec 4), so the text may say anyone can play; signed out,
islands play for practice, and signing in ranks you.

### A note for judges: Lumen is a playtest build (put in the write-up)

The hackathon asks entries to be uploaded and playtested, never published, so Lumen runs as a
playtest build on r/lumen_game_dev. Two things therefore look slightly different, and both are
designed for:

> **Who posted it.** In a playtest build Reddit posts "as the player" from the app's own
> account (u/lumen-game) for everyone except the developer. So every line Lumen writes names the
> player itself: shared results start "u/name · Lumen #N", and community islands are titled
> "Island by u/name" and credit their maker in the game.
>
> **Journeys.** Lumen is instrumented with Devvit Journeys (`JOURNEY_MAP.md`), but Reddit
> records no journeys for playtest builds. The game notices the refusal and stops sending,
> silently; nothing a player sees depends on it.

### Post title and feed card (lessons 11–12)

- Post title today: `Lumen #{day} · {name} · {weekday}` (`COPY.postTitle`). Adding a difficulty
  word (for example "· hard" on Saturday) is a copy change, allowed under the freeze. Ask
  Maulik before changing it.
- Feed card already shows how many lit it tonight. A clear rate or "at par" share would be a
  new feature: ask first.

### Approved by Maulik (Nov 16), to build after Wed Nov 18

Briefs in `HANDOFF.md` section 6.

- **O-16 logo** (lesson 4). **Built Nov 17**: the light's path is the L. Gallery item 2, Devpost
  thumbnail, subreddit icon and banner, app listing icon, trailer title card (`content/brand/`).
- **O-15 See others' islands** (lesson 9). **Built Nov 17**, replacing the crowd pools: the top
  10 and your own island, each with a picture of its pieces; tap to see it lit. Gallery item 7.
- **O-14 Island Builder** (lessons 9, 12 and 15), posted by the app with the maker credited on
  the card, as BridgeDit did. Once it ships, add gallery pictures for the Builder (with its
  "Check" and "Publish" buttons visible, like BridgeDit's "Test Level" and "Post Level") and a
  community island's feed card ("An island by u/name"), and a "Build your own island" heading
  to the write-up. The tagline may then name it too.
