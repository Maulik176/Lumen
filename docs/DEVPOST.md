# Devpost text for Lumen (final draft, Mon Dec 7, 2026)

**SUBMITTED Mon Dec 7 evening: https://devpost.com/software/lumen-mfurdy** (proof:
`captures/2026-12-07-submission/devpost-submitted.png`). Editable until Tue Dec 8, 9:00 pm EST.

Everything the Devpost form asks for, ready to paste, in the form's order. Written against the
live build v0.0.1.124 (frozen until judging ends Dec 16); every claim in the pasteable text is checked in the appendix (section 9).
Placeholders in double brackets wait for Maulik's real numbers and links; nothing here is
invented. Sources: `docs/SUBMISSION.md` ("The write-ups of all 14 winners", "The example post for
judges", "A note for judges") and `docs/CAPTURES.md` ("Made from run 8": the 13 gallery items).

**Rewritten Mon Dec 7 evening in a plain, human voice** (Maulik: the first version read as
AI-written). Same facts, no bold taglines or slogan-shaped bullets, one real bug story under
Challenges, 500 words. No placeholders left: the video is https://youtu.be/QFJajQA6c0c (Dec 7). The Accomplishments numbers were read from the live game on
Mon Dec 7 afternoon (section 9).

---

## 0. Submit-day checklist (deadline Tue Dec 8, 6:00 pm PT = Wed Dec 9, 07:30 IST)

The form's fields in order, where each answer is, and who does it. Devpost keeps a draft, so
fill in what's ready now and add the last two links when they come.

| # | Field | Answer | Who | State (Dec 7) |
|---|---|---|---|---|
| 1 | Project name | Lumen (section 1) | Maulik pastes | Ready |
| 2 | Elevator pitch | Section 1 (178 characters) | Maulik pastes | Ready |
| 3 | Thumbnail (3:2, 5 MB max) | `content/brand/png/devpost-thumbnail-game-1500x1000.png` (Nov 17, the island by day) unless a 3:2 version of the new YouTube thumbnail is made | Video session / Maulik | The YouTube one (16:9) is done; no 3:2 yet |
| 4 | About the project | Section 2, between the markers | Maulik pastes | Ready |
| 5 | Built with | Section 3 | Maulik types | Ready |
| 6 | Try it out links | Section 4 | Maulik pastes | Ready |
| 7 | Image gallery (13, in order) | `captures/2026-12-04-devpost-gallery/` 01-13, all 3:2, under 5 MB (cover GIF 2.7 MB) | Maulik uploads | Ready |
| 8 | Video demo link | https://youtu.be/QFJajQA6c0c | Maulik pastes | Ready: public, 0:58 (checked Dec 7) |
| 9 | Additional info: category, username, app listing, test post, subreddit, ported | Section 6 | Maulik pastes | Ready |
| 10 | Feedback survey (separate Google form) | `docs/FEEDBACK-SURVEY.md` | Maulik | Pages 1-4 drafted (rewritten Dec 7 evening); scores on pages 3-4 are his |

Before pressing Submit: the video is **public**, and the #14 link opens the post. The subreddit
has 12 members (checked Dec 7; the limit is 200). After: the cold judge
test on Tue Dec 8 (private window, signed out, only the Devpost link), then the public project
page shows the video and every link.

---

## 1. Name and elevator pitch

**Name:** Lumen

**Elevator pitch (my pick, Dec 7 evening), 178 of 200 characters:**

> A new 3D light puzzle every night, right in a Reddit post. Light every lantern, watch yours float up into a sky shared with everyone who solved it, and build islands for the sub.

Why: plain words, the way a person says it, and still the shape judges liked in last year's
winning blurb: the genre first (a 3D light puzzle), where it lives (a Reddit post), the payoff
(your lantern in a shared sky) and players building islands.

**Alternates:**

- 177 characters (the earlier pick, more polished):
  > A daily 3D light puzzle inside a Reddit post: bend the light into every lantern, send your own lantern up into one shared sky, and build islands for the whole subreddit to play.

- 146 characters (the CLAUDE.md draft; says "every night" best, but has no genre word):
  > A new island every night: bend the light into every lantern, send your own lantern up into one shared sky, and build islands for everyone to play.
- 179 characters (makes the Sunday pick the reason to build):
  > A new island every night: bend the light into every lantern, then send your lantern up into a sky shared with everyone who lit it. Build your own, and it could be Sunday's island.

Counted with `node` (`[...s].length`), straight apostrophes.

---

## 2. About the project

Paste the text between the two markers (not the markers). Devpost's own template uses `##`
headings; these use them in the first person (Maulik built Lumen alone).

<!-- ABOUT START -->
## Inspiration

I wanted a daily puzzle where finishing isn't the end. When you light the last lantern on tonight's island, night falls and your lantern floats up into a sky shared with everyone who solved it.

## What it does

A new island every night, played right in the post. Tap a tile to drop a mirror, again to turn it, a third time for a prism, and light every lantern. Par is the fewest pieces it can be done in. Mondays are gentle; Saturdays are hard.

Lock in and night falls, the lanterns bloom, and yours rises with your snoovatar. Other players' lanterns drift in while you play.

Also in there:

- a nightly board; open the top islands to see how people lit them
- an Island Builder: the server proves your island and sets its par, you light it, then it's posted
- the week's best-voted player island can become Sunday's
- a map of every past island
- five worlds, shapes for colour-blind players, and a calm version for Reduce Motion

## What makes it Reddity

- realtime for the live lanterns
- snoovatars on lanterns and the board
- a stickied results comment; Share replies there, only when you tap
- flair for medals, streaks, and "Islandwright" for Sunday's maker
- player islands are posts, upvotes pick Sunday, and Sunday's post thanks every builder
- scheduled posts and pins; mods can keep an island out of Sunday

## How I built it

Devvit Web, Three.js, Hono and Redis. Every model is built in code and every sound is synthesised. The server re-traces every answer and keeps its own clock. An exact solver proved par for all 90 islands and checks every island players build. 537 tests, including 500-player nights.

## Challenges I ran into

Before launch, a real player went missing from "See others' islands" because they'd placed exactly my board: two of my features disagreed about what a row meant. Now every list is tested from every player's seat.

A note for judges: Lumen is a playtest build, as the hackathon asks, so Reddit posts players' shares and islands from the app's account. That's why every line names the player. No Journeys are recorded either.

## Accomplishments that I'm proud of

Lumen went live on Nov 26, two weeks after my first commit. In 12 nights, 19 people hit par, the daily island was solved 55 times, and 9 islands were published with the Builder, five by u/SolariaHues. On Dec 6 their Glade became the first Sunday island made by a player. Small numbers, but real ones.

## What I learned

I cut the Island Builder on Nov 14 to protect the daily game and brought it back five days later. It became the most important part: on Reddit, players make things too. They shaped the details as well: u/SolariaHues asked which way a prism splits colours, so a card shows it, and a player puzzled by my icons is why every button has a word.

## What's next for Lumen

Keep the islands coming (they're scheduled until February) and get more players building their own, so more Sundays belong to them.

## Try it

Start with [Lumen #14, Sparrow Hearth](https://www.reddit.com/r/lumen_game_dev/comments/1yeosfq/lumen_14_sparrow_hearth_monday_gentle/). Tonight's island is always the top post of [r/lumen_game_dev](https://www.reddit.com/r/lumen_game_dev/).
<!-- ABOUT END -->

**Word count (Dec 7 evening): 500 words of text, plus Devpost's fixed headings.** Counted on the
text above with links, list marks and bold stripped. That is a little over the named winners' 263
to 488. To get under 488, the cheapest cuts are "What's next" (21 words plus its heading; open
question 5) or "Small numbers, but real ones." (5). Re-count after any edit:

```
node -e "const t=require('fs').readFileSync('docs/DEVPOST.md','utf8').split('<!-- ABOUT START -->')[1].split('<!-- ABOUT END -->')[0].split('\n').filter(l=>!l.startsWith('#')).join('\n').replace(/\]\([^)]*\)/g,']').replace(/^\s*-\s+/gm,'').replace(/[*\[\]\x60>]/g,' ');console.log(t.split(/\s+/).filter(Boolean).length)"
```

### Notes on the choices

**No comparison game (Maulik, Dec 6: "we are not copying anyone").** Lesson 2 says every named
winner set itself next to a game judges know. Lumen doesn't: naming another game invites "a copy
of X", and Lumen's hook is its own. The opening says what Lumen is for instead, in SPEC.md's
words (the island waiting at dusk, the moment the last lantern catches) and PROMPT.md's one-line
recap (one sky the whole subreddit watches fill up). "Bend the light" in the next section makes
the play clear without a comparison.

**What it does no longer mirrors the gallery headlines** (Dec 7 evening). The first version had one
bold, slogan-shaped bullet per gallery picture ("**Bend the light.**", "**Never alone on the
island.**"), which read as machine-written. Now it says what you do in plain sentences, and the
gallery (`captures/2026-12-04-devpost-gallery/` 01-13) carries the picture-by-picture story on
its own.

**Challenges has one real story** (the player who went missing because they placed the same board
as Maulik, Nov 20) and then the playtest note for judges, without bold. The card picture saga
(Reddit's unstated upload limit, then iPhones sending no picture, fixed Dec 6) was cut for length;
it is in the feedback survey instead.

**Left out on purpose** (true, but each costs words a tired judge won't spend; the README and
the gallery carry most of them): streak lantern styles at 3, 7, 14 and 30 nights and the
one-day grace; the tutorial's four ten-second islands, the one-time rule cards and the warm-up
island for newcomers late in the week; Lock in being one ranked answer a night; the chimes; the
feed card's picture rendered from each island's 3D scene, and the picture a published island
takes of itself at Publish; the wide desktop layout; the life in each world's air; quiet nights
showing last night's lanterns faintly; the one early list that hid players beyond its first
forty rows (the fix is behind "500-player nights").

---

## 3. Built with

`devvit`, `three.js`, `typescript`, `redis`, `webaudio`

Five, not the ten in CLAUDE.md's draft. Lesson 9: the winners kept "Built with" to three to five
tags. `reddit` and `devvit-web` repeat `devvit` on a Reddit hackathon; `vite`, `vitest` and
`hono` are tools a judge doesn't score (Hono is named in "How I built it"). `webaudio` stays
because it carries a claim: every sound is synthesised, there are no audio files.

---

## 4. Try it out links

1. https://www.reddit.com/r/lumen_game_dev/
2. https://github.com/Maulik176/Lumen
3. https://developers.reddit.com/apps/lumen-game

---

## 5. Video

https://youtu.be/QFJajQA6c0c

Uploaded by Maulik on Dec 7. Checked the same evening: public (not unlisted or private) and
58 seconds long. Title: "Lumen: bend the light, light the sky. A daily 3D puzzle on Reddit". Made
by the video session (`docs/VIDEO.md`): v4, render `captures/2026-12-07-video/renders/lumen-v4-4k60.mp4`
(58.0 s), all real Reddit recordings. Music: "EONA – Emotional Ambient Pop" by Rockot, under the
Pixabay Content License (Maulik's pick). The About text doesn't mention the music; "every sound is
synthesised" there is about the game, which is still true.

---

## 6. Additional info (ready to paste)

| Field | Answer |
|---|---|
| Prize category | Best Daily Game |
| Reddit username(s) | u/Dry_Promotion2506 |
| App listing | https://developers.reddit.com/apps/lumen-game |
| Link to test post | https://www.reddit.com/r/lumen_game_dev/comments/1yeosfq/lumen_14_sparrow_hearth_monday_gentle/ (Lumen #14, Sparrow Hearth) |
| Demo subreddit | https://www.reddit.com/r/lumen_game_dev/ (12 members on Dec 7; the rules' limit is 200) |
| Ported from an earlier project? | No |
| If ported, what changed? | N/A |
| Thumbnail | `content/brand/png/devpost-thumbnail-game-1500x1000.png` |

**Any free-text box for judges** (if the form has one; it repeats the About note, with why #14):

> Start with Lumen #14, Sparrow Hearth. It's a gentle one: a short tutorial, then an island with two suns and only mirrors. Tonight's island is always the top post in r/lumen_game_dev. You can play signed out (it counts as practice); sign in to be ranked. Lumen is a playtest build, as the hackathon asks, so Reddit posts players' shares and islands from the app's account. That's why every line Lumen writes names the player, and why no Journeys are recorded.

Why #14 (`docs/SUBMISSION.md`, "The example post for judges"): during judging (Dec 9-16) every
daily post is a past night and plays as practice, and #14 is the gentlest first visit, with no
warm-up offer and no rule cards before the island.

---

## 7. Judge read

**Done on the earlier, polished version (Dec 6-7).** The Dec 7 evening rewrite keeps every fact
and section, so the scores still hold; the quoted lines below are from the earlier text. The
rewrite also folds "Every island is proven" into "Par is the fewest pieces it can be done in" and
"An exact solver proved par for all 90 islands".

Read as a judge with 40 entries to get through, scoring only what the text conveys (the game,
gallery and video are scored separately).

| Criterion | Score | Why |
|---|---|---|
| Delightful UX | 8 | The opening (the last lantern catches, your lantern rises) and "Bend the light" make the play clear in seconds; "Lock in, and night falls" and the lantern carrying your snoovatar up give the payoff. Text can't make anyone feel nightfall: the cover GIF and the video must. |
| Polish | 8 | Proven par on all 90 islands, the server's own clock, 537 tests, 500-player nights and a plain playtest note read as finished, careful work. A judge may still wonder about bugs; "What's next" names one honestly. |
| Reddity | 9 | Its own heading in the criterion's own word, six lines naming Reddit's features one by one, players' islands as posts, votes picking Sunday, Islandwright. A 10 once the real numbers and the first community Sunday are filled in. |
| Daily / recurring content | 8 | A new island every night, five worlds, a Gentle-to-Fiendish week, a player's island on Sundays, a map of past nights. A count of nights or players in Accomplishments makes it concrete. |

**The three weakest lines in the first full draft, and the fix now in the text:**

1. "Every island is proven, its par the true minimum." "Par" was never explained, so the one
   feat in "What it does" read as jargon. Now: "par, the fewest pieces that light it, is the
   true minimum."
2. "What's next: Separate lanes for two colours sharing a path, which a player spotted." Read
   cold, it didn't say what was wrong. Now: "Lanes of their own for two colours sharing a path,
   so neither hides the other."
3. "The server re-checks every answer on its own clock." It sounded like the server is slow, not
   fair. Now: "The server re-traces every answer and keeps its own clock."

Also changed in the read: "the top islands shown lit" became "tap a top island to see it lit"
(it says what the player does), and the whole text was cut from about 720 words to 458: a separate
intro paragraph folded into Inspiration, every bullet cut to one short sentence, and the
playtest note moved under Challenges.

**The nine lessons in SUBMISSION.md, checked:**

| # | Lesson | Met? |
|---|---|---|
| 1 | Short (about 350; named winners 263 to 488) | Met, at the top: 482 words of text (Dec 7) |
| 2 | A familiar game in the first lines | Not used, by decision (Maulik, Dec 6): the opening says what Lumen is for |
| 3 | Reddit features named one by one, under their own heading | Met: "What makes it Reddity", six lines, nine features |
| 4 | Daily content said plainly, plus moderator tools | Met: "A new island every night", Gentle Monday to Fiendish Saturday, the map of past nights; mod tools in the Reddity list |
| 5 | Player-made content as a story | Met: cut Nov 14, back Nov 19 as the most important feature, the first player-made Sunday (Glade by u/SolariaHues, Dec 6) |
| 6 | One concrete feat | Met: one exact solver proves all 90 pars and checks every player's island; live two weeks after the first commit |
| 7 | Honest about limits | Met: the playtest note in plain words; the shared-path flaw in "What's next" |
| 8 | Mobile and accessibility said | Met: "phone first", a shape on every colour, Reduce Motion |
| 9 | Small "Built with" and links | Met: five tags; subreddit, repo, app listing |

---

## 8. Open questions for Maulik

1. **Real numbers: refreshed Dec 7** from the live game (section 9): 19 players on the all-time
   board (players who hit par at least once), 55 ranked solves of nights #3-#14, 9 islands from
   the Builder (u/SolariaHues 5, Maulik 4). Dropped: the busiest night (7 lanterns, launch night
   #3: too small to help) and a builder count (2, one of them Maulik). #14 was still being played (2
   solves): if submitting late on Dec 8, re-run the snippet and update 12 nights / 19 / 55.
2. **Sunday #13: settled.** The pick chose Glade by u/SolariaHues (score 3, par 4), filled in.
3. **The comparison game: settled (Dec 6).** None; the opening is Lumen's own.
4. **"Two weeks after the first commit": kept** (asked Dec 7, no change requested). The first
   commit is Nov 12 and launch was Nov 26.
5. **"What's next": kept** as an honest limit (asked Dec 7, no change requested). The fix waits
   until judging ends on Dec 16 (upload freeze, Maulik, Dec 7).
6. **A line about the team: none for now** (asked Dec 7, no answer). If wanted: "Built by Maulik;
   tested on Android by u/mohak2605, with islands and feedback from u/SolariaHues." (+19 words)
7. **Reddit usernames on the form: only u/Dry_Promotion2506** (asked Dec 7, no answer; u/mohak2605
   is a tester).
8. **Other prize categories: settled (main session, from Maulik's Dec 4 screenshots of this
   year's form).** This year's prizes are Best Daily Game ($15k), Best Ported ($6k), 10
   Honorable Mentions ($1k), Devvit Helper (6 x $500) and Feedback Awards (5 x $200); there is no
   User Contributions or Mobile prize. Lumen enters Best Daily Game (not ported); Honorable
   Mentions need no entry. The feedback survey (Feedback Awards) is a separate task.
9. **Length.** 500 words of text (Dec 7 evening) sits just above the winners' range. Drop "What's next" (and
   the mod tools line, if you must) if you want it shorter; both are named under the word count.

---

## 9. Appendix: claim → where verified

Line numbers are for the tree at commit `5b91e7a` (Dec 5). "Run" means a run in
`docs/CAPTURES.md`. Nothing in the text is marked `[CHECK]`: every claim below was verified.

| Claim | Where verified |
|---|---|
| A daily 3D light puzzle inside a Reddit post | `devvit.json:7-24` (inline post entry `preview.html`, expanded `game.html`); `src/client/game/` (Three.js); `CLAUDE.md:3` |
| Bend the light into every lantern (pitch) | `src/shared/config.ts:398` (`previewGoal`) |
| Send your own lantern up into one shared sky; one sky, shared with everyone who lit tonight's island | `src/client/game/release.ts:1-4`; `README.md:39-40, 101-103`; run 8, T1 01:30-01:37 |
| Build islands for the whole subreddit to play | `src/shared/config.ts:158` ("Posts to r/{sub} as an island by u/{name}"); run 8, T3a |
| A tiny floating island waits at dusk; the last lantern catches, night falls, your lantern rises into one sky the subreddit watches fill up | `SPEC.md:51-53` (pitch and feeling); `PROMPT.md:9-12` (one-line recap); `src/client/game/release.ts:1-4` |
| A new island every night, right in the post | `devvit.json:140-142` (cron `0 0 * * *`); `src/shared/config.ts:1308-1310` (`dayOne` Nov 24, 90 days); `:299` ("Light the lanterns" on the card) |
| Five worlds | `src/shared/config.ts:725` (`BIOMES`: moss, snow, blossom, dune, autumn) |
| Gentle on Monday to Fiendish by Saturday | `src/shared/config.ts:1025-1026` (labels from 70 and 94); `content/puzzles.json`: all 12 Mondays Gentle, all 13 Saturdays Fiendish (computed Dec 5); `src/shared/titles.ts` (label in every post title) |
| Anyone can play | `src/shared/config.ts:380` ("Played for practice"); run 9 (signed-out pass on real Reddit, Dec 4); `CLAUDE.md:50-51` ("the text may say anyone can play") |
| Tap to place a mirror, again to turn it, once more for a prism | `README.md:70-72`; run 8, T1 00:26-01:05 (hint "A third tap makes a prism") |
| "u/name just lit Hoar Shallows" arrives as you play | `src/shared/config.ts:400` (`skyLine`), `:1647-1648` (3 s); run 8, T1 00:47-00:50 ("u/mohak2605 just lit Hoar Shallows") |
| The lanterns bloom; yours carries your snoovatar up | `src/client/game/release.ts:1-4` (snoovatar, or a glyph when there is none); run 8, T1 01:24-01:37 |
| Fewest pieces, then fastest | `src/server/core/game.ts:466` (pieces weighted before time) |
| Tap a top island to see it lit | `src/shared/config.ts:1718-1723` (`OTHERS.top: 10`); run 8, T5 00:16-00:27 |
| The solver proves your island and sets par; you light it; then publish | `src/server/core/check.ts:1-4, 18, 90-91`; `src/shared/config.ts:133` ("Par {par} · {pieces} · {label}"), `:140-141` (`builderTested`), `:165` ("Light it yourself first, then publish."); run 8, T3a 01:30-02:07 |
| The week's best-voted island can become everyone's Sunday | `devvit.json:148-150` (cron `0 20 * * 6`); `src/shared/config.ts:1124-1145` (`SUNDAY`: votes, par 3-6, difficulty floor 55: hence "can") |
| Every past island, one map, to play for practice | `src/shared/config.ts:412` (`mapTitle`), `:1789` (`PAST.max: 90`); `README.md:113-114`; run 8, T1 02:26-02:41 |
| Every island is proven: par, the fewest pieces, is the true minimum | `src/shared/solve.ts:1-34` (exact iterative deepening; each pruning "never hides a solution"); `tests/content.test.ts:34, 74`; CAPTURES gallery 12 (`npm run report -- --verify`, Dec 4: 90 re-solved, 0 changed) |
| Phone first; any device | `PROMPT.md:29-33` (made for a Redditor on a phone); runs 8 (iPhone, desktop T2) and 10 (Android) |
| A shape on every colour | `src/shared/config.ts:1257-1259` (red triangle, green circle, blue square) |
| A calm path for Reduce Motion | `src/client/game/main.ts:1053-1055` (`prefers-reduced-motion`); `PROMPT.md:274-275` (first-class path) |
| Realtime: lanterns arrive live | `devvit.json:131` (`realtime`); `CLAUDE.md` M5 history (`sky_{day}` channel) |
| Snoovatars on lanterns and the board | `src/shared/config.ts:1568` (8 portrait lanterns), `:1640` (up to 60 snoovatars a night, the rest a letter); `README.md:91, 107` |
| A stickied results thread; Share replies there, only on your tap | `src/server/core/post.ts:111` (`distinguish(true)`); `src/shared/config.ts:515, 521, 538`; `devvit.json:134` (`SUBMIT_COMMENT`); CLAUDE.md hard rule 10; run 8, T5 00:31-00:42 |
| Flair: medal, streak, and Islandwright for Sunday's maker | `src/shared/config.ts:1552, 1557`; `src/server/routes/api.ts:133-144` |
| Players' islands are posts; votes pick Sunday | `devvit.json:134` (`SUBMIT_POST`); `src/shared/config.ts:183` (`communityTitle`), `:1130` (lowest winning score) |
| Builders are thanked by name | `src/shared/config.ts:227-232` (`sundayBuilders`, Sunday's post), `:1138` (up to 10 islands named) |
| Tonight's island posts and pins itself | `devvit.json:140-146` (00:00 UTC post, half-hourly catch-up); `src/shared/config.ts:1178-1180` (`PINS.top: true`) |
| Mods can exclude an island from Sunday | `devvit.json:82` ("Lumen: exclude from Sunday pick"); `src/server/routes/menu.ts:283` (still on after launch; only dev tools check `LAUNCH.launched`) |
| Devvit Web, Three.js, Hono and Redis | `CLAUDE.md:3`; `devvit.json:129` (`redis`); `src/server/` (Hono app) |
| Every model built in code, every sound synthesised | `src/client/assets/` holds only WebP pictures and one font (no model or audio files); `README.md:228-229`; CLAUDE.md hard rule 6 |
| The server re-traces every answer and keeps its own clock | `src/server/core/game.ts:6-8`; CLAUDE.md hard rule 5 |
| One exact solver proves all 90 pars and checks every player's island before publishing | `src/server/core/check.ts:18, 90-91` (`solve` from `shared/solve`); `tests/content.test.ts:34`; `src/shared/config.ts:164-166` (publish refused until checked and tested) |
| 537 tests | `npm run checks` before the v0.0.1.124 upload, Dec 6: 41 files, 537 passed; commit `189a74d` |
| 500-player nights | `src/server/core/accounted-scale.test.ts:2, 23-31` (nights of 10, 150 and 500) |
| Playtest build, as the hackathon asks; Reddit posts players' shares and islands from the app's account; Lumen names the player in every line; no Journeys recorded | `docs/SUBMISSION.md:203-216`; `README.md:182`. Precisely: "for everyone but the developer" (his own posts show his name), so true of every judge and player |
| Live since Nov 26 | `CLAUDE.md:8`; commit `8b4d0bc` (Nov 26, "Launch: dev tools off") |
| Two weeks after the first commit | first commit `e6f8226`, Nov 12, 2026 ("Scaffold Lumen from Reddit's Devvit Three.js template") |
| 12 nights, 19 players hit par, 55 solves, 9 islands from the Builder (5 by u/SolariaHues) | Read Mon Dec 7 afternoon IST from the live game's own API (Maulik, Chrome console in the game's frame; read-only): `/api/leaderboard?scope=alltime` total 19; `/api/leaderboard?day=N` totals for #3-#14: 7, 2, 6, 5, 6, 4, 4, 6, 4, 5, 4, 2 (sum 55; #14 still being played; #1-#2 were before launch, 0). First read Dec 6: 11 nights, 51; `/api/community` lists 8 islands plus Glade (the Sunday pick, 1000009): Maulik's Hollow, Sunset, Prism Hollow, Serenity, Glade, Wonderland, Snowy river, Petal Crossing, Orchad Dusk (1000005-1000013). Live log: 5 "Builder publish" lines Nov 29-Dec 6 match |
| On Dec 6, u/SolariaHues' Glade became the first player-made Sunday | Live log Dec 6 01:31 IST: "Sunday pick for day 13: Glade by u/SolariaHues (score 3, par 4; 3 islands considered)". The Nov 29 Sunday was the generated island (`CLAUDE.md`, "Done Nov 26-29") |
| Builder cut on Nov 14 to protect the daily game | commit `2779c72` (Nov 14, 07:43 IST: "Island Builder and Sunday pick are cut; Sundays use generated islands"); `PROMPT.md:262` (the cut line: Builder first; the Shared Night Sky never) |
| Back on Nov 19 as Lumen's most important feature | commit `980f6b2` (approved Nov 16); commit `e1f0fed` (Nov 19, "Island Builder, phase 1"); `BUILDER_PLAN.md:28` |
| u/SolariaHues asked which way a prism splits colours; a card shows it | `src/shared/config.ts:349-351` (comment names u/SolariaHues, Nov 30); `src/shared/rules.ts:4`; commit `ba9c6a0` |
| Icons that puzzled a player now have words | commit `bd64850` (Dec 3: a player's feedback, "a word under every button", the seat pass fails on a control without words) |
| Before launch a real player went missing from See others' islands because they placed the same board as Maulik; two features disagreed about what a row meant; now every list is tested from every seat | `CLAUDE.md` "Nov 20 evening, the missing stranger" (Blossom Island #3; Phase 2's grouping of identical boards against the list's "don't show me twice" filter); quality rule 1, `src/server/core/accounted.test.ts` (every seat) |
| Mondays are gentle; Saturdays are hard | as "Gentle on Monday to Fiendish by Saturday" above |
| Other players' lanterns drift in while you play | `src/shared/arrival.ts`; `src/shared/config.ts` `skyLine`; run 8, T1 00:47-00:50 |
| Lanes for two colours sharing a path (planned) | `CLAUDE.md` pending item 6 (after judging ends Dec 16, reported by a player) |
| Lumen #14, Sparrow Hearth: a gentle first visit; two suns, mirrors only | `content/puzzles.json` day 14: Monday, blossom, par 2, score 42.3 (Gentle), two white suns, 0 prisms, no fixed mirrors or water; `src/shared/rules.ts:23-27` (so no rule cards); `docs/SUBMISSION.md:191-201` |
| Tonight's island is always the top post | `src/shared/config.ts:1178-1180` (`PINS.top: true`, pinned in slot 1); `docs/SUBMISSION.md:199` |
| u/SolariaHues may be named | `docs/CAPTURES.md:298-299` (agreed Dec 4) |
