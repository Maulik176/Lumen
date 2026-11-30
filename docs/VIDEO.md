# The one-minute video: storyboard, shot status and shot list

Written Nov 21, 2026; **updated Nov 30** (Lumen live since Nov 26, v0.0.1.110 since Nov 30;
Devpost due Dec 7, closes Dec 8 6 pm PT). The video judges watch first. It follows what won
last time (BridgeDit, `docs/SUBMISSION.md` lesson 14): about 60 seconds, no voice, one caption
card per beat in Lumen's own style (warm paper panel, Young Serif, a capitalised headline and
one short line), real Reddit around the game, and an ending with phone and desktop side by side.
Judges score Delightful UX, Polish, Reddit-y and Daily Content equally; every beat names the
one it serves. A longer full walkthrough can be linked from the write-up.

**Rules for every frame:** no `?perf=1` overlay, no webcam bubble, no browser bookmarks bar or
personal subreddits, no notifications, never the Claude window. **Ask before showing a stranger's
name, snoovatar or island** (a short reply on their comment is enough); otherwise blur it.
Game sound on (clicks, chimes and the night pad are part of the delight); no music over it
unless it is quiet. Captions never cover the island.

**Sources, best first:** (1) native iPhone screen recordings of the real Reddit app (full
resolution, 1290 px wide); (2) Maulik's Nov 30 walkthrough (real players, but iPhone Mirroring
on the Mac, so a cropped phone about 490 px wide, and recorded before the Nov 30 fixes); (3) local
clips and stills on the real game code with made-up players (`docs/CAPTURES.md` runs 4-6), as
close-ups and fallbacks.

---

## Storyboard (60 s) and where each beat stands, Nov 30

| # | Time | Beat (what is on screen) | Caption | Criterion | Final source | Status Nov 30 |
|---|---|---|---|---|---|---|
| 1 | 0:00–0:04 | **Hook.** Your lantern rises into a sky of other players' lanterns, the island glowing below | ONE SKY / everyone who lit tonight's island | Reddit-y | Phone: S2 (spaced sky) | **Re-record.** The walkthrough's skies (00:40–01:32, 06:50–08:30) show the old bunched sky. Fallback: local `trailer-phone` (140 lanterns, 0:13–0:24) |
| 2 | 0:04–0:09 | **In the feed.** Today's Lumen card in the Reddit app (its own island picture, "Light the lanterns"), a thumb taps, the island opens | PLAYS RIGHT IN THE POST / a new island every night | Daily Content | Phone: S3 (opening of the main take) | **Have (real), low-res:** walkthrough 00:17–00:35 (Lumen #7 Birch Steps). S3 gives a sharper take |
| 3 | 0:09–0:20 | **Bend the light.** The prism card ("A prism splits white light: red turns left, green goes on, blue turns right."), then tap to place a mirror, tap to turn it, the prism splits the light into coloured lanterns with their shapes | ONE THING AT A TIME / tap to place, tap to turn, then A PRISM SPLITS THE LIGHT / colour is never the only clue | Delightful UX, Polish | Phone: S3 on #9 Pine Garden (Wed Dec 2), the first daily prism island since the card went live | **Re-record** (the card is new). Real fallback: walkthrough 03:45–04:30 (a prism split on u/SolariaHues' island: ask them). Local: `taps-phone-hires`, run 6 `prism-card-*` |
| 4 | 0:20–0:24 | **All lit.** "All lit · 3 pieces (par 3)", then Lock in | ONE ANSWER A NIGHT / fewest pieces, then fastest | Polish | Phone: S3, same take | Walkthrough 03:45–04:30 has a Lock in; S3 replaces it. Local: `play-phone` |
| 5 | 0:24–0:31 | **Night falls.** The island darkens, lanterns bloom with chimes, your lantern lifts into the shared sky, other lanterns spaced around it; another player's lantern arrives live ("u/mohak2605 just lit Pine Garden") | NIGHT FALLS / your lantern joins everyone's | Delightful UX, Reddit-y | Phone: S3, with S4 (the brother locks in during S3) | **Re-record** (old bunched sky in the walkthrough). The live arrival has never been recorded |
| 6 | 0:31–0:37 | **Everyone else.** Tonight's board with snoovatars; See others' islands: "Your island · same as u/name (#1) and N others", other answers with pictures, one tapped and shown lit | HOW DID THEY LIGHT IT? / see every other answer | Reddit-y | Phone: S3, end of the take, in the evening when people have played | **Usable now:** walkthrough 01:37–02:01 (both boards, real players) and 02:03–02:50 (See others' islands, the older text without "(#1)"). S3 adds "(#1)". Local `others-phone` has made-up names: do not use |
| 7 | 0:37–0:47 | **Build an island.** The Builder: place a sun, turn it, a lantern, a rock; Check (the light sweeps the board) gives par and a label; light it yourself in 3D; Publish: night over the board, lanterns bloom, a small lantern lifts away; the new post "Island by u/name" with its own 3D picture | BUILD YOUR OWN ISLAND / the solver proves it, you light it first, then PUBLISH / it becomes a post with your name | Reddit-y, Delightful UX | Phone: S1 (Maulik's showcase island, which is also his Sunday Dec 6 entry) | **Record S1 first.** Fallback: local `builder-phone` (45 s, whole flow, made-up name "islandmaker"). Real community islands in the walkthrough 04:30–05:40 |
| 8 | 0:47–0:52 | **The community's Sunday.** The week's best island becomes everyone's Sunday: the feed card "Lumen #13 · Island by u/name", the top bar "Name · by u/name", the result card "Island by u/name, chosen by the community", the thank-you comment naming every builder, "Islandwright" in the maker's flair | THE BEST ISLAND OF THE WEEK / becomes everyone's Sunday | Reddit-y, Daily Content | Phone: S6, Sun Dec 6 morning | **Waiting for Dec 6.** Real now: the thank-you comment on Lumen #6 (walkthrough 05:49–06:45). Fallback: run 5 stills (made-up "u/p0": blur or replace) |
| 9 | 0:52–0:56 | **Every night on one map.** The Archipelago scrolls past islands glowing by how many lit them, your medals on them; the Community tab with real builders' islands | EVERY PAST ISLAND, ONE MAP | Daily Content | Walkthrough | **Have (real):** walkthrough 08:31–08:57 (map scroll) and 04:30–05:40 (Community tab with u/SolariaHues' Glade and Serenity: ask them). S6 can add the Sunday pick's card |
| 10 | 0:56–1:00 | **Any device.** Phone and desktop side by side, the same night sky; title "Lumen" and "A new island every night · r/lumen_game_dev" | A NEW ISLAND EVERY NIGHT / on any device | Polish | Desktop: S5 beside a phone take | **Record S5.** Fallback: local `trailer-desktop` (1600x900, ends on the trailer's title card) |

Spare b-roll: `trailer-phone-calm` (Reduce Motion: the calm nightfall and release, for one "just
as beautiful with Reduce Motion" cut), the five worlds (run 1 stills 055–059).

**In one line:** beats 2, 6 and 9 can already be cut from the real walkthrough; beats 1, 3, 4
and 5 need one new take on Wed Dec 2 (S3) because the sky and the prism card changed on Nov 30;
beat 7 needs Maulik's publish (S1, also his Sunday entry); beat 8 needs Sunday Dec 6 morning
(S6); beat 10 needs a clean desktop take (S5). Every beat has a fallback today.

---

## What to record, in order (Nov 30 to Dec 6)

**Set-up, once:** record on the iPhone itself, not through iPhone Mirroring (Control Center →
Screen Recording; long-press it and turn the Microphone **off**). Focus / Do Not Disturb on;
sound on and not silent (the chimes matter); Reduce Motion **off**; the Reddit app signed in;
full brightness. A calm, slow thumb reads best; two takes of each. AirDrop the files to the Mac
into `captures/<date>-phone-video/` (gitignored) and tell Claude the folder.

**Do not open any island with a prism before S3** (community islands with prisms and past
islands on the map count too): the prism card shows only once per account. **The Builder's
"Test your island" counts too:** it opens the island in the real game, rule cards included. So
either S1's island has no prism, or S1 is recorded after S3 (Wed evening), or S3 goes on his
brother's account. If the card has already shown on Maulik's account, record S3 on his brother's.

| Order | Shot | When | Exact steps | Beats |
|---|---|---|---|---|
| **S1** | Build and publish your showcase island | **First: Dec 1 or 2** (so it collects players and votes before the Sunday pick, Sat Dec 5 20:00 UTC / Sun 01:30 IST) | The island designed with Claude (par 3 to 6, one clear discovery). **If it has a prism, its 3D test shows the one-time prism card:** then record S1 after S3 on Wed evening, or record S3 on his brother's account. Result card → Build an island: pick the world, name it, place the sun and tap to turn it, the lanterns, the rocks; Check and hold on the light sweeping the board and "Par N · label"; Test, light it in 3D, Lock in; Publish, the confirm panel, Publish, and keep recording through the celebration until the new post is open and its card shows the 3D picture | 7 (and 8 on Dec 6) |
| **S2** | The hook: a full, spaced sky | Any evening Dec 1–4, on the post with the most players that day | Open a post you have already locked in on, so the night, "You" and everyone's lanterns show; record 8 s still, then tap two lanterns slowly to show names (ask before showing them) | 1 |
| **S3** | The main take, one continuous recording | **Wed Dec 2, #9 Pine Garden** (snow, par 3, a prism, red and blue lanterns), in the evening IST so others have played (the day runs until Thu 05:30 IST) | The feed with today's card; tap "Light the lanterns"; the prism card appears: hold it 3 s, Got it; place a mirror, tap to turn it and let the light travel; place the prism and hold while the light splits; "All lit": hold 1 s, Lock in; keep recording through nightfall, the blooms, your lantern rising and the result card; then tap the time line (tonight's board), Back, See others' islands, tap one other island to see it lit, All islands | 2, 3, 4, 5, 6 |
| **S4** | The live arrival | During S3 | Your brother (u/mohak2605) opens Pine Garden on his phone and locks in while you are placing pieces: "u/mohak2605 just lit Pine Garden" shows in the hint row and his faint lantern rises. Agree the moment before you start | 5 |
| **S5** | Desktop | Any day Dec 1–5 | On the Mac: Chrome with a clean profile (no bookmarks bar, no extensions), window full screen 1920x1080, **no webcam bubble, no Claude window**. Open the day's post, choose "Fullscreen", play to Lock in and hold on the sky 8 s. macOS screen recording (Cmd-Shift-5), sound on | 10 |
| **S6** | Sunday | **Sun Dec 6 morning** (from 05:30 IST, after the pick ran Sat 20:00 UTC) | The feed with "Lumen #13 · Island by u/name"; open it, play, Lock in, the result card's "chosen by the community" line; the post's thank-you comment naming every builder; the winning island's own post with the announcement comment; the map's Community tab with the pick card. If your island won, also the maker's card ("Your own island: not ranked", "Your streak goes on") | 8, 9 |
| S7 (optional) | Reduce Motion | Any time | Settings → Accessibility → Motion → Reduce Motion **on**; on a past island from the map, Lock in and record the calm nightfall and rise. Turn it off after | spare |
| S8 (optional) | Share in the results thread | After S3 | Result card → Share to comments → "View comment": the results comment with shared replies under it, scrolled slowly | 6 or spare |

After S6 on Dec 6: the edit and Devpost on Dec 7. If a take slips, the fallback in the
storyboard is used for that beat.

---

## Real players now (Nov 30)

Lumen launched Nov 26 and real players are in: four testers' comments on r/Devvit (quotes
below), daily players, and community builders. **u/SolariaHues** has published three islands
(Sunset, par 6, Nov 27, and two more on Nov 29, each with its 3D card picture). The first
Sunday pick ran for real (Nov 28 20:00 UTC; it chose the generated island, see TESTS-TO-RUN 1g)
and the **Sunday thank-you comment** naming that week's three islands posted itself on Lumen #6
(Nov 29). Rules changed Nov 29: a quiet week's best island can win, so **Sunday Dec 6** is the
first likely community Sunday.

Made-up players are in: `others-phone` (beat 6: letter seals, "u/ember3"), the run 5 stills
(beats 8 and 9: "by u/p0"), run 6 stills ("u/lv5"), `builder-phone` ("u/islandmaker"). Use them
only where no real take exists, and blur readable names.

u/SolariaHues is the best person to ask for permission: their islands and feedback show the
community side in one person.

Quotes for captions or the Devpost write-up (r/Devvit feedback post, Nov 26-30; ask before
naming the author):
- "Tons of fun and lots of replay. I kept doing the puzzle again, trying to see if I could solve
  it with fewer mirrors." (u/drmabry)
- "This is really great. I really like the ability to see other people's solutions!" (u/MugOfPaul)
- "The lanterns in the sky idea is cute. And it's cool to see how other's solved each one." and
  "Game play works in app too, on android." (u/SolariaHues)
- u/ZunkyDev (walkthrough 09:18–10:40) praised that the intro teaches one thing per step, the
  warm-up island is optional, tips appear when new pieces show up, the shapes on beams make the
  board readable without colour, and the lantern floats up at the end. These match beats 3 and 5
  ("ONE THING AT A TIME", "colour is never the only clue"); quote the exact words from the
  comment, not this summary.

### Maulik's walkthrough, Nov 30 (`captures/2026-11-30-phone-video/walkthrough-nov30.mp4`)

14:37 of iPhone Mirroring on the Mac, 1664x1080, with Maulik talking. **Use the phone only:**
crop to the mirrored phone (about x 1165-1655, y 45-1045), never the Claude window or the webcam
bubble (bottom left); mute the audio. Real players throughout. Recorded **before** the Nov 30
fixes (spaced sky, "(#1)", prism card).

| Time | What is on the phone | Beat | Use it? |
|---|---|---|---|
| 00:17-00:35 | Today's post Lumen #7 Birch Steps in the feed, "4 lanterns lit tonight" | 2 | Yes, until S3 |
| 00:40-01:32 | Tonight's sky with real players' lanterns and snoovatars; tapping lanterns shows names; faint lanterns are last night's | 1, 5 | **No:** old bunched sky |
| 01:37-02:01 | Tonight's board and the all-time board (about 10 real players) | 6 | Yes |
| 02:03-02:50 | See others' islands: "Your island · same as u/LadyVulcan", others' boards, one tapped lit | 6 | Yes (older text without "(#1)"), until S3 |
| 03:45-04:30 | Playing u/SolariaHues' island: a prism split, Lock in, its board with SolariaHues and LadyVulcan | 3, 4, 7 | Fallback (ask SolariaHues) |
| 04:30-05:40 | Explore past islands from a community island; Community tab with SolariaHues' Glade and Serenity; tap opens the post | 9, 7 | Yes (ask SolariaHues) |
| 05:49-06:45 | Lumen #6 (Sunday) results thread: shared results and the app's thank-you comment, slow scroll | 8 | Yes, until S6 |
| 06:50-07:45 | A five-player sky; the Community tab | 1, 9 | Sky **no** (old layout); Community tab yes |
| 07:50-08:30 | The busiest sky; Maulik's island Prism Hollow, 41 views, 5 players | 1 | **No:** old bunched sky |
| 08:31-08:57 | The Archipelago scrolled slowly | 9 | Yes |
| 09:18-10:40 | New r/Devvit feedback (u/ZunkyDev) and the feedback thread scrolled | Devpost | Write-up only |

---

## Local clips and stills (Claude, runs 4-6)

Run 4 (`captures/2026-11-21-video-local/`, clips at 30 fps): `trailer-phone`, `trailer-desktop`,
`taps-phone-hires`, `play-phone` (not its See others' part, recorded before the busy-night fix),
`others-phone`, `builder-phone`. Recorded with `tools/record.mjs` in that folder against the
stand-in (`npx vite --config vite.debug.config.ts --no-open --port 5299 --strictPort`), real game
code, a made-up crowd; the page's clock is stepped frame by frame, so motion is smooth. Note: they
predate the Nov 30 fixes (no prism card, the older "same as" text; the 140-lantern sky is a busy
night, which the fix does not change). Re-record with
`node captures/2026-11-21-video-local/tools/record.mjs seed <clip>` and `tools/make-mp4.sh <clip>`.

Run 5 (`captures/2026-11-21-phase3-judge/`): Sunday pick stills. Run 6
(`captures/2026-11-30-fixes/`): the spaced sky, the prism card, the "(#1)" row. Both made-up
names; references and fallbacks only.

What local material cannot show: the Reddit app around the game, real snoovatars and names, the
live arrival, a real Sunday, sound.

---

## Edit notes

- Cut order and timings as in the storyboard; each caption card fades in for the beat and out
  before the next. The caption style is Lumen's: paper panel (`UI` colours in `config.ts`), Young
  Serif headline in capitals, one short line under it. One style for every card.
- Phone footage sits in a phone-shaped frame on the dusk gradient, never stretched; desktop
  footage full frame. The ending puts both side by side.
- First frame matters: the thumbnail is the hook (beat 1).
- Export 1920x1080, 30 fps, H.264; also a 1080x1920 cut for social if wanted.
- History: the busy-night bug found while recording on Nov 21 (See others' islands empty above
  40 players at par) was fixed the same day (cbcd349, v0.0.1.96). The Nov 19-20 recordings
  `maulik playing the game.mov` and `c1 to c12 test.mp4` were never found; `lamp visibility.mp4`
  shows a webcam bubble and is reference only.
