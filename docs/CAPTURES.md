# Captures: real phone shots for the submission

Claude's iPhone test runs leave a trail of captures: the game inside the real Reddit app, on a
real phone. That is what BridgeDit's gallery and video were built from (see `SUBMISSION.md`,
lessons 7 and 8), and judges may never play the game themselves, so these shots are part of the
submission's raw material. Keep every run's captures here, then pick from them when the gallery,
GIFs and video are made.

**Where the files are:** `captures/` at the repo root, one folder per run. The folder is in
`.gitignore` on purpose: the repo is public, and some shots show Maulik's own Reddit menu or
other players' names. Back it up with the rest of the submission material, never push it.

**What they are good for, and what not:** they are storyboard and proof, not final art. Each is
a crop of iPhone Mirroring on a Mac screen, so the phone is about 300 to 600 px tall. For the
gallery and the video, re-record the same moments with the iPhone's own screen recording (full
resolution), using the list below as the shot list. Small stills and zooms can go into the
write-up as they are.

---

## Run 1: Thu Nov 19, 2026, iPhone 15 Plus, v0.0.1.76, r/lumen_game_dev

Folder: `captures/2026-11-19-iphone/` (114 files, numbered in the order they were taken).
The run covered the Island Builder test cases A1–H6 (`docs/TESTS-TO-RUN.md` section 1c) plus a
full daily play-through.

### Best shots for the submission

| File | What it shows | Use it for (SUBMISSION.md) |
|---|---|---|
| 002, 003 | Lumen #9 and #10 feed cards inside the Reddit app: picture, "Light the lanterns", "Tonight's island", the results comment below | Gallery 8 "Plays right in the post"; lesson 12 (feed card) |
| 004 | First-visit tutorial: "Bend the light into the lantern", ghost hand on the tile | Video: tap to place |
| 005 | "Warm up on an easier island first?" for a newcomer on a hard day | Write-up: Delightful UX |
| 006–008 | Rule cards: stone mirror, water, coloured lantern | Gallery 5 (Polish) |
| 010 | Mid-solve hint "Tap it again to turn it" | Video: tap to turn |
| 011 | All lit · 4 pieces (par 4): red and green light, the prism split, Lock in | Gallery 4; video "all lit" |
| 012 | Own lantern "You" rising; "First lantern tonight. The faint ones are last night's." | Gallery 1 and 9 (re-record with a full sky after launch) |
| 013, 106 | Lamplighter result card: See others' islands, Share, Explore past islands, Build an island | Gallery 6 and 7 |
| 014 | Island Builder on first open: "Pick a world for your island" | New Builder heading |
| 017–024 | Builder tutorial, step by step: place a sun, turn it, place a lantern, colour it, block the easy way, spare mirrors, Check, "Now light it yourself" | Video: "build your own island" beat (about 10 s) |
| 025, 026, 027, 028 | Test your island in 3D, all lit with 2 pieces, nightfall, "You lit it with 2 pieces (par 2)" and "Lit by you" | Gallery: Builder (like BridgeDit's "Test Level") |
| 034–040 | One lantern cycling through every colour, with its shapes | Gallery 5 (colour is never the only clue) |
| 042–045 | Stone mirror turning the light; rock stops it, water lets it pass; a pine stops it | Builder heading: tools |
| 055–059 | The same island in all five worlds (moss, blossom, dune, autumn, snow) | Gallery 3 (split picture, lesson 6) |
| 084, 087, 090 | The server's verdict: "Par 2 · players get 3 mirrors · Gentle", "4 mirrors", "3 mirrors and 1 prism" | Write-up feat: every island proven by the solver |
| 078–083, 097 | Refusals in plain words: no sun, no lantern, lit already, one piece lights it, six pieces cannot light it, too complex | Write-up: safety by structure (the checker refuses to guess) |
| 092 | The 8x8 "Monster": three suns, five coloured lanterns | Gallery: Builder variety |
| 103, 104 | Test solved with 3 pieces (par 2): "All lit · 3 pieces (par 2)" | Builder heading |
| 108 | Archipelago map of past islands | Gallery 11 |

**Do not use:** 001 (Maulik's Reddit menu and subreddits), 068 and 069 (name garbled by
iPhone Mirroring's typing, not by Lumen).

### Shots that prove a bug (fixed after this run, keep for the record)

| File | Bug |
|---|---|
| 021, 081 | Two hint lines wrap onto a second row on the phone |
| 053 | The Island panel is see-through; a lantern behind it looks like a sixth world |
| 071–074 | "Hi <3" turns the name's underline brown only after the next board tap |
| 105, 107 | A tree placed just before closing the Builder is gone after reopening |
| 089, 106→016 | After reopening, a checked and solved island asks to be checked again |
| 111, 112 | "Build an island" on the map sits behind the last island, almost invisible |

### Numbers from the run

- The 8x8 Monster check on Reddit's server: too complex, 400,001 solver nodes in 1.12 s (the same
  check takes 3.5 s on Maulik's laptop).
- Every one of 23 taps on the 8x8 board landed on the intended tile (with a mouse through
  iPhone Mirroring; a thumb test is still Maulik's, H1).

---

## Run 2: Nov 19–20, 2026, local browser, Phase 2 build (not Reddit)

Folder: `captures/2026-11-20-local-phase2/` (21 files). Maulik's own recordings of Nov 19
(`maulik playing the game.mov`) and Nov 20 (`c1 to c12 test.mp4`, with his spoken notes) are in
his Downloads folder: real Reddit, real phone, the best source for the video. Taken in the app's browser pane against
the local stand-in server (`npm run debug`), at 430x701, 360x460 and 1100x700, while building and
judging Phase 2. **No Reddit chrome and no real players** (names like `test_1` and "u/you" are
the stand-in's), and the pictures are half scale. Use them to plan shots; re-record on Reddit
after the phone test (C1–C12) with real accounts.

| File | What it shows | Use it for |
|---|---|---|
| 07, 08 | "Ready to publish", then the confirm panel: the island on a night tile, name, "Par 2 · 3 mirrors · Gentle", "Posts to r/lumen_game_dev as an island by u/maulik" | Gallery: Builder (BridgeDit's "Post Level" moment) |
| 10 | "Your island is up." as the board glows | Video: the publish beat |
| 11 | A community island's feed card: "Island by u/you", outline, "Par 2 · Gentle · 1 lantern", "3 players lit it" | Gallery: community islands; lesson 12 (feed card credit) |
| 12 | Playing it: the top bar and the live line "u/maker_friend just lit Ember Bend" | Gallery: the shared sky on a player's island |
| 13, 14 | Lantern rising, then "Lamplighter · #3 on this island" with See others' islands, Tonight's Lumen, Build an island | Video: a player's island end to end |
| 15, 18 | See others' islands with "Creator's board" pinned first (desktop) | Gallery item 7, community version |
| 16, 17 | Your islands, with plays and par hits; the empty state | Builder heading |
| 06 | "Checking your island…" with light sweeping the board | Video: the check beat |
| 19 | The new publish celebration (Nov 20): night over the board, the lantern blooming, motes rising, a small lantern lifting (headless Chrome, full size) | Video: the publish beat; gallery Builder item |
| 01–05 | Nov 19 fixes: solid Island panel, one-row tutorial line, map's paper Build button | Polish proof |

Bug shots (fixed before commit, kept for the record): `bug-01` the confirm panel's picture
drawn outside the panel; `bug-02` a community card with no outline. Older top-bar order in 12
("by u/you" above the name) was fixed after it was taken.

---

## Run 3: Nov 20, 2026, local four-seat pass, real game code (not Reddit)

Folder: `captures/2026-11-20-four-seats/` (24 files), from `npm run seats` after the "everyone
accounted for" fix. The stand-in ran the real game code with a crowd of made-up players
(`p0`…`p7`, most with the par answer), so these lists are what a real post holds. Each seat has
`others` (See others' islands) and `board` at 430x701, 360x460 and 1100x700.

| Files | What it shows | Use it for |
|---|---|---|
| `1-first-others-430x701` | The player first on the board: "Your island · 3 pieces · 0:22 · same as u/p7 and 5 others", then the one different board | Proof shot for the fix; write-up "everyone accounted for" |
| `3-other-board-others-*` | A player with a different board sees the big group as one row, "7 players" | Gallery: See others' islands |
| `4-maker-others-*` | A community island's maker who also played it: Creator's board, Your island, the rest | Builder heading |
| `*-board-1100x700` | Desktop: the sky with everyone's lanterns beside tonight's board | Gallery: desktop layout |

Seen while looking (not fixed, to check on a phone): on desktop one lantern sits partly behind
the player's own; the "You" label sits a little right of the lantern in headless shots (Maulik's
own phone shot shows it centred).

---

## Run 4: Nov 21, 2026, local video clips, real game code (not Reddit)

Folder: `captures/2026-11-21-video-local/` (six H.264 clips at 30 fps, 42 MB). Made for the
one-minute video (`docs/VIDEO.md`) with `tools/record.mjs` in that folder: headless Chrome on
the stand-in (port 5299, run from a frozen copy of the committed code so other sessions' edits
cannot restart it mid-take), the page's clock moved exactly 1/30 s per frame, so motion is
smooth whatever the software renderer's speed. Island: **Lumen #2, Willow Prism** (Wed Nov 25,
moss, a prism and three coloured lanterns) with a made-up crowd of 140 players (letter seals,
no snoovatars). No Reddit around the game, no sound, no perf overlay.

| File | Size | What it shows (timecodes in the clip) | Beat (VIDEO.md) |
|---|---|---|---|
| `trailer-phone.mp4` | 644x1398, 30 s | Trailer mode, no interface: 0:00 the start card (trim), 0:01 the camera turns, 0:03–0:09 the answer placed piece by piece, the prism splitting the light, 0:10 nightfall and blooms, 0:13–0:24 the lantern rises into 140 lanterns, 0:25 "Lumen / A new island every night." | 1 (hook), 5, 10 |
| `trailer-desktop.mp4` | 1600x900, 30 s | The same trailer on a desktop-shaped screen, wide framing | 10 (desktop half) |
| `taps-phone-hires.mp4` | 1074x2330, 5.3 s | Close-up at 2.5x: the coloured-lantern rule card, then a mirror placed, turned ("Tap it again to turn it") and the light travelling | 3 |
| `play-phone.mp4` | 644x1398, 44.4 s | The whole player path with the interface: 0:04–0:10 taps (mirror, prism, two mirrors), 0:10 "All lit · 4 pieces (par 4)", 0:11 Lock in, nightfall, blooms, "Your lantern joins everyone who lit tonight's island.", the rise, 0:28 the result card (Lamplighter, #4 tonight), 0:39 tonight's board. **Do not use 0:28–0:38**: that See others' islands shows the busy-night bug (VIDEO.md) | 3, 4, 5, 6 (board) |
| `others-phone.mp4` | 644x1398, 17 s | See others' islands done right: 0:01 "13% hit par tonight", "Your island · 4 pieces · 0:11 · same as u/ember3 and 16 others", three other boards with "39 players", "50 players", "34 players"; 0:05 one tapped and shown lit on the island; 0:11 tonight's board | 6 |
| `builder-phone.mp4` | 644x1398, 45 s | The Island Builder with its first-island lessons: 0:01 a world, 0:03 the name "Petal Detour" typed, 0:05 a sun turned to shine down, a lantern out of the light, 0:10 a rock blocks the easy way, spare mirrors, trees, 0:16 "Checking your island…" then "Par 2 · Gentle. Light it yourself", 0:20 the test in 3D, two mirrors, "All lit · 2 pieces (par 2)", Lock in, nightfall, 0:30 back to "Lit with 2 (par 2) · Gentle. Ready to publish.", 0:39 the confirm panel (picture, "Posts to r/lumen_game_dev as an island by u/islandmaker"), 0:42 the celebration: dusk over the board, the lantern blooms, motes rise, "Your island is up." | 7 |

**Re-recording:** start the stand-in (`npx vite --config vite.debug.config.ts --no-open --port
5299 --strictPort`), then `node captures/2026-11-21-video-local/tools/record.mjs seed play-phone`
(clips: `trailer-phone`, `trailer-desktop`, `trailer-phone-calm`, `play-phone`, `play-desktop`,
`others-phone`, `others-desktop`, `builder-phone`; the Builder clip needs a freshly started
stand-in) and `bash captures/2026-11-21-video-local/tools/make-mp4.sh <clip>`. About 3 s of work
per second of clip at 1.5x.

**Found while recording:** See others' islands is empty, with "Everyone so far lit it just as you
did.", on a night with more than 40 players at par (VIDEO.md, "Bug found while recording").
`play-phone` was recorded with 42 at par and shows it; `others-phone` uses a crowd with 10% at
par.

---

## Run 5: Nov 21, 2026, Phase 3 judge pass: the Sunday pick (local, not Reddit)

Folder: `captures/2026-11-21-phase3-judge/` (33 PNGs: 11 screens, each at 430x701, 360x460 and
1100x700). Made by the Phase 3 session with `npm run sunday-pass` on the stand-in: real server
code, a made-up week with players `p0`…`p6`, and maker p0's **"Cloud Steps"** (snow, par 3)
picked for Sunday Nov 29 (Lumen #6). Stills, no motion: in the video they carry beat 8 (and 9)
with a slow push-in until the real Sunday is recorded on Nov 29 (`docs/VIDEO.md`, P8).
Re-record: `LUMEN_LOCAL=http://localhost:5299 npm run sunday-pass -- <outDir> 430x701 360x460 1100x700`.

| Files | What it shows | Use it for |
|---|---|---|
| `card-*` | Sunday's feed card: kicker "Lumen #6 · Island by u/p0", "Cloud Steps", "Lit · 3 pieces (par 3) · #1 tonight", "See tonight's sky", "6 lanterns lit tonight" | Beat 8: the community's island as everyone's Sunday |
| `first-result-*` | The first player's result card: Lamplighter, "Island by u/p0, chosen by the community", "0:21 · #1 tonight" | Beat 8, the credit line |
| `maker-result-*` | The maker's own card: "Your island", "Chosen by the community for Sunday", "Your own island: not ranked", "Your streak goes on · 1 night" | Beat 8 (the maker's moment); write-up: fairness |
| `maker-others-*`, `same-board-others-*`, `other-board-others-*`, `first-others-*` | See others' islands on Sunday from four seats: "Maker's board" pinned first, the viewer's board folded in ("same as u/p1 and 2 others"), the other boards | Beat 6 or 8; proof of the four-seat rule |
| `same-board-result-*`, `other-board-result-*` | Result cards from the other two seats | Spares |
| `map-nights-*` | The night map: "Cloud Steps · #6 · Sun · 6 lit · by u/p0" with the player's medal | Beat 9: the maker's name stays on the map |
| `map-community-*` | The Community view: the pick card with a gold edge ("Sunday's island · Nov 29 · Cloud Steps by u/p0 · 6 players lit it · 9 votes"), This week, Earlier | Beat 9; gallery: community islands |

Made-up names (`p0`, `u/ben`, `u/ana`) appear in every shot: use them for planning and as a
fallback only; the real Sunday on Nov 29 replaces them.

## Run 6: Nov 30, 2026, the three walkthrough fixes (local, not Reddit)

Folder: `captures/2026-11-30-fixes/` (11 PNGs). Made by the main session while fixing what
Maulik's Nov 30 walkthrough showed (`docs/TESTS-TO-RUN.md` 1g), on the stand-in with real game
code and made-up players. They show the look after the fixes; Maulik's walkthrough
(`captures/2026-11-30-phone-video/walkthrough-nov30.mp4`, indexed in `docs/VIDEO.md`) was
recorded before them, so its sky shots show the old bunched sky.

| Files | What it shows | Use it for |
|---|---|---|
| `sky-spread-*` (4 sizes, plus a sheet of all four) | A quiet night's sky after Lock in: other lanterns spaced out, none behind "You" or the card | Reference for re-recording beats 1 and 5 on the phone; fallback still |
| `prism-card-*` (430x701, 360x460, 1100x700) | The one-time prism card: "A prism splits white light: red turns left, green goes on, blue turns right." | Beat 3 (the prism split) or the write-up: how the game teaches |
| `after-got-it-430x701.png` | The island after the cards, bottom bar back | Spare |
| `others-same-as-1-*` | See others' islands as the #2 player: "same as u/lv5 (#1) and 2 others" | Beat 6 reference (made-up names: redo on the phone) |

## Run 7: Dec 3, 2026, Maulik's sky and desktop takes (real Reddit, v0.0.1.110)

File: `captures/2026-12-03-phone-video/lumen-new-records-dec3.mp4` (3:33, 3324x2160, a Mac
screen recording with iPhone Mirroring on the right, the Claude window on the left and a webcam
bubble bottom left: crop every shot, mute the audio).

| Time | What | Use |
|---|---|---|
| 00:35-01:12 | Phone: the r/lumen_game_dev feed scrolled (Snow Terrace, Birch Steps, Serenity, Prism Hollow, Maulik's Hollow) | Beat 2 spare |
| 01:15-01:55 | Phone: Maulik's Hollow's sky, 7 players with real snoovatars, the new spaced layout; a tap at about 01:38 shows "u/mohak2605". Crop x 2540-3320, y 430-2010. The Mac cursor shows | Beat 1 (hook): **fallback only** (checked frame by frame by the video session, Dec 3): one lantern touches or sits behind the left side of "You" about 01:17-01:21 and 01:28-01:34, and again from about 01:38 (F1 fails on the phone, see TESTS-TO-RUN 1g); 01:22-01:27 has only a thin gap; the Mac cursor is in every frame (at the bottom bar until 01:27, then over the sky) |
| 02:20-02:35 | Desktop: reddit.com, Snow Terrace's card, "See tonight's sky" | Beat 10 spare |
| 02:40-02:55 | Desktop modal: the sky and result card; a tap shows "u/SolariaHues" | Beat 10, cropped |
| 03:00-03:33 | Desktop Fullscreen: sky with 4 lanterns, result card on the right | Beat 10, but the webcam bubble covers the lower left of the sky in every frame: re-record with the camera off |

## Run 8: Dec 4, 2026, re-takes T3a, T1, T2 and T5 (real Reddit, v0.0.1.114)

Folder: `captures/2026-12-04-phone-video/`. Recorded by Maulik 11:18-11:58 IST, checked frame by
frame by the video session (1 fps sheets, 2 fps where something moved, full-size stills of every
shot named below). The two phone files are native iPhone recordings (1290x2796, 60 fps, HEVC,
game sound, no voice): sharp at 1080p. Phone crop for the game alone: **x 0-1290, y 360-2440**
(drops the status bar, the Reddit post header above the game and the vote bar below it).

**T3a: `t3a-petal-crossing-dec4.mp4`** (2:09). The Builder from an empty board to "Ready to
publish".

| Time | What | Use |
|---|---|---|
| 00:00-00:03 | Reddit home and the side drawer, which lists personal subreddits | **Never use** |
| 00:04-00:11 | r/lumen_game_dev as a moderator (Mod Tools, "Grow your community") | Don't use |
| 00:12-00:15 | #10 Snow Terrace's result card; Build an island | Spare |
| 00:16-00:21 | The empty Builder (Dune) | Beat 7 spare |
| 00:22-00:32 | Island panel: Blossom at 00:25 (the board turns green), size 7, spare mirrors 0 at 00:28, Done | Beat 7 (1-2 s) |
| 00:33-00:39 | Naming it "Petal Crossing" (keyboard up) | Beat 7 (1 s, or skip) |
| 00:44-01:30 | Placing: sun 00:46 (its light crosses row 3), trees, water 00:56, rocks 01:00-01:03, lanterns 01:08-01:21 (the blue one cycled through its colours 01:16-01:18, red 01:20). Built in a different order from the guide; pauses between pieces; the Erase tool picked for a moment at 01:12 with no change | Beat 7 at 3-4x speed |
| 01:30-01:39 | **Check island**: "Checking your island…" with the light sweeping the board, then "Par 4 · 3 mirrors and 1 prism · Tricky" held 7 s | **Beat 7** |
| 01:40-01:46 | Test in 3D: Blossom's pink dusk, the sun's white light across row 3 | **Beat 7** |
| 01:47-01:55 | The prism (01:47: white splits into red up, blue down, green right), two mirrors, "All lit · 4 pieces (par 4)" | **Beat 7** |
| 01:58-02:03 | Lock in, night falls, four lanterns glow (about 4 s) | Beat 7 |
| 02:04-02:07 | Back in the Builder: "Lit with 4 (par 4) · Tricky. Ready to publish." and the Publish button | **Beat 7** |
| 02:08 | Control Center (stopping) | Cut |

**T1: `t1-hoar-shallows-dec4.mp4`** (2:51). #11 Hoar Shallows start to finish, u/mohak2605
locking in mid-take. Sound: taps, and the chimes as the lanterns bloom (01:24-01:28).

| Time | What | Use |
|---|---|---|
| 00:00-00:03 | Reddit home (another game's post) and the side drawer with personal subreddits | **Never use** |
| 00:03-00:09 | r/lumen_game_dev as a moderator | Don't use |
| 00:09-00:15 | The card "Lumen #11 · Hoar Shallows · Friday · Tricky": its island picture, "Light the lanterns", "1 lantern lit tonight"; still for 6 s. The Mod Tools bar sits above: crop to the post | **Beat 2** |
| 00:15-00:17 | The tap, a dark second, the island opens | Beat 2 |
| 00:17-00:26, 00:28-00:37, 00:51-01:02 | Idle (reading the guide) | Cut |
| 00:26-00:27 | First mirror, tapped twice: "/" then ""; the hint line becomes "A third tap makes a prism" | **Beat 3** |
| 00:38-00:39 | Second mirror: the white light bends up the board | **Beat 3** |
| 00:47-00:50 | **Live:** "u/mohak2605 just lit Hoar Shallows" in the hint row, a faint "M" lantern rising above the island | **Beat 5** |
| 01:03-01:05 | Two mirrors, then the prism at 01:05: white splits into red, green and blue, lanterns light | **Beat 3** (the centrepiece) |
| 01:06-01:11 | A mirror moved and put back (the green lantern lights, goes out, lights) | Cut |
| 01:11-01:23 | "All lit · 5 pieces (par 5)", the island reframes above the prompt | **Beat 4** |
| 01:24-01:30 | Lock in; night falls, the lanterns bloom with chimes; "3 lanterns tonight. The faint ones are last night's." | **Beat 5** |
| 01:30-01:37 | Your lantern lifts off the glowing island and the camera follows it into the sky: u/mohak2605's "M" lantern, u/SolariaHues' lantern with their snoovatar, last night's faint ones | **Beat 1 (hook) and beat 5** |
| 01:38-01:56 | Result card under the sky: "Lamplighter · Lit with 5. That is par! · 1:08 · #1 tonight · 9 nights in a row". A faint lantern touches the right side of "You" from about 01:40 (accepted, Dec 3) | Beat 5 end |
| 01:57-02:05 | Tonight's board: u/Dry_Promotion2506 1:08, u/mohak2605 1:44, u/SolariaHues 6 pieces 15:39 | **Beat 6** (u/SolariaHues: ask) |
| 02:06-02:19 | All time: ten real players, scrolled 02:14-02:18 | Beat 6 only with permission from all ten, or blur; prefer Tonight |
| 02:26-02:41 | Explore past islands: the Archipelago scrolled (Snow Terrace, Pine Garden, Drift Steps, Birch Steps, Two Suns, Sorrel Nook, Willow Well, Dew Ford) with medals | **Beat 9** |
| 02:42 | Community tab loading (an empty panel for 1 s) | Cut |
| 02:43-02:50 | Community: This week, u/SolariaHues' Wonderland, Glade, Serenity (2 votes each); More islands: Prism Hollow, Sunset, Maulik's Hollow | **Beat 9** (u/SolariaHues: ask) |

Not in the take: See others' islands (clickstream step 12) and Share to comments: T5 below.

**T2: `t2-desktop-sky-dec4.mp4`** (1:02, 3324x2160, 60 fps). Webcam off, no Claude window, no
bookmarks bar. Chrome was not in full screen: its tab strip and address bar (reddit.com/
r/lumen_game_dev, "Ask Gemini", the profile picture) show at the top of every frame; crop them.

| Time | What | Use |
|---|---|---|
| 00:00-00:04 | Desktop subreddit as a moderator (mod sidebar), the solved #11 card, "See tonight's sky" clicked | Spare |
| 00:05-00:07 | The window opens in the Mobile size; size menu | Cut |
| 00:08-00:25 | Desktop size: the sky and the result card in Reddit's window; the cursor rests beside it | Beat 10 spare |
| 00:26-00:27 | Size menu → Fullscreen | Cut |
| 00:28-01:01 | **Fullscreen:** the sky (You with Maulik's snoovatar, u/mohak2605's and u/SolariaHues' lanterns, last night's faint ones), the result card on the right; nothing moves but the sky. The cursor is parked in the bottom-right corner; a faint lantern touches the left side of "You" (accepted). Crop **x 0-3164, y 380-2160** (16:9, clear of the browser bar and the cursor) | **Beat 10** |

**T5: `t5-others-share-dec4.mp4`** (0:43, native iPhone, recorded 21:43 IST). #11 after
solving: See others' islands, Share to comments and the comment on Reddit.

| Time | What | Use |
|---|---|---|
| 00:00-00:02 | Reddit home and the side drawer with personal subreddits | **Never use** |
| 00:03-00:06 | r/lumen_game_dev as a moderator | Don't use |
| 00:07-00:08 | The solved card: "Lit · 5 pieces (par 5) · #1 tonight · 9", "See tonight's sky", "4 lanterns lit tonight" | Beat 2 spare (the solved card) |
| 00:10-00:15 | Sky and result card | Spare |
| 00:16-00:22 | **See others' islands:** "You are among the first tonight. Tap an island to see how it was lit."; "Your island · 5 pieces · 1:08 · same as u/mohak2605 (#2) and 1 other"; "u/SolariaHues · 6 pieces · 15:39" | **Beat 6** |
| 00:23-00:27 | u/SolariaHues' six pieces shown lit on Maulik's island (a different answer), "All islands" | **Beat 6** |
| 00:28-00:30 | Back to the result card | Cut |
| 00:31-00:35 | **Share to comments:** "Posting…", then "Shared · View comment" | **Beat 6** |
| 00:36-00:37 | The post opens, comments loading | Cut |
| 00:38-00:42 | **The comments:** the app's pinned "Results: 4 players lit Hoar Shallows, 3 hit par. Share yours below", and Maulik's reply "u/Dry_Promotion2506 · Lumen #11 · four lanterns · 5 pieces (par 5) · 1:07 · Lamplighter · 9-night streak" | **Beat 6** (real Reddit comments) |

Flaw: the reply says 1:07 while the card and board say 1:08 (the share text rounds down, the
card rounds to the nearest second). Reported to the main session on Dec 4. In the edit, never
put the card's time and the comment side by side. Fixed in v0.0.1.116 (live Dec 4): shares from
then on show the card's time, so a comment from a later night is safe beside the card.

---

## Made from run 8: README media and the Devpost gallery (Dec 4, video session)

Both are built from the T1, T3a, T2 and T5 takes above. Players shown: Maulik, u/mohak2605 and
u/SolariaHues (agreed Dec 4); other lanterns carry only an initial. The quiet-night line
("3 lanterns tonight…") is cropped out of the stills; it flashes past in the moving clips.

**README media, `docs/media/` (committed, public).** Animated WebP at 360 px wide (img2webp
`-lossy -q 75 -m 4 -kmax 1`; without `-kmax 1` the dark sky turns blocky), stills as JPEG.
Game crop y 360-2440 (below Reddit's post header).

| File | Source | Size |
|---|---|---|
| `hero.jpg` | Banner 2000x1000: wordmark, tagline, three phones (T1 78 s, 91.5 s, 121 s) | 176 KB |
| `bend-the-light.webp` | T1 62.8 s, 5 s, real speed | 1.05 MB |
| `night-falls.webp` | T1 83.8 s, 14 s at 1.6x | 1.27 MB |
| `others.webp` | T5 15.5 s, 12 s at 1.5x | 1.94 MB |
| `live-arrival.webp` | T1 46.8 s, 4.4 s | 913 KB |
| `archipelago.webp` | T1 146 s, 15 s at 2x | 1.40 MB |
| `builder-build.webp` | T3a 43.5 s, 47 s at 6x | 343 KB |
| `builder-check.webp` | T3a 89.8 s, 5.4 s | 129 KB |
| `builder-test.webp` | T3a 105.5 s, 13 s at 1.6x (shows Petal Crossing's answer) | 1.48 MB |
| `feed-card.jpg`, `all-lit.jpg`, `your-lantern.jpg`, `tonights-board.jpg`, `community.jpg`, `builder-ready.jpg`, `desktop.jpg` | T1 12, 78, 91.5, 121, 166 s; T3a 125 s; T2 40 s | 52-88 KB each |

**Devpost gallery, `captures/2026-12-04-devpost-gallery/` (gitignored).** Devpost takes JPG,
PNG or GIF (no WebP), 5 MB a file, 3:2, up to 15; the thumbnail is a separate field. One
caption style: a paper panel, Young Serif headline in capitals and one line, on the dusk sky.
Phones are cropped at y 150-2440, so Reddit's post header (close button, post title, ···)
shows on every one (BridgeDit lesson 7). Stills 2100x1400 JPEG; the render scripts are in
`how-made/` beside them (HTML pages shot by `scripts/shoot.mjs` `withPage`).

| # | File | Headline / line | Source |
|---|---|---|---|
| 1 | `01-cover-one-sky.gif` (900x600, 2.70 MB, 10 fps) | ONE SKY, SHARED / Lock in, and your lantern rises to join everyone who lit tonight's island | T1 83.8 s, 14 s at 1.6x |
| 2 | `02-new-island-every-night.jpg` | A NEW ISLAND EVERY NIGHT / Five worlds, from a gentle Monday to a fiendish Saturday. Sunday is the players' pick | Daily card pictures (`src/client/assets/days/`), one per world, stepping up: Mon #14 Sparrow Hearth (blossom, par 2, Gentle), Tue #22 Dune Steps (dune, 3, Gentle), Thu #31 Cedar Well (autumn, 4, Tricky), Fri #39 Lichen Lookout (moss, 5, Tricky), Sat #12 Hush Meeting (snow, 6, Fiendish) |
| 3 | `03-plays-in-the-post.jpg` | PLAYS RIGHT IN THE POST / A new island in your feed every night. Tap to play, signed in or not | T1 12 s (feed), 18 s |
| 4 | `04-bend-the-light.jpg` | BEND THE LIGHT / Tap to place a mirror, tap again to turn it, once more for a prism | T1 42, 68.5, 78 s |
| 5 | `05-never-alone.jpg` | NEVER ALONE ON THE ISLAND / Others light tonight's island while you play, and you see them arrive | T1 49 s |
| 6 | `06-night-falls.jpg` | LOCK IN, AND NIGHT FALLS / The lanterns bloom, and yours rises into the sky with your snoovatar | T1 87.5, 91.5 s |
| 7 | `07-tonights-board.jpg` | TONIGHT'S BOARD / Fewest pieces, then fastest. Every time is measured by the server | T1 106, 121 s |
| 8 | `08-how-did-they-light-it.jpg` | HOW DID THEY LIGHT IT? / Every board tonight, and each one lit on the real island | T5 19, 25 s |
| 9 | `09-build-your-own-island.jpg` | BUILD YOUR OWN ISLAND / The solver proves it can be lit. You light it yourself. Then publish | T3a 94, 116, 125 s |
| 10 | `10-sunday-belongs-to-players.jpg` | SUNDAY BELONGS TO THE PLAYERS / The week's best-voted island becomes everyone's Sunday island, credited to its maker | T1 166 s |
| 11 | `11-every-past-island.jpg` | EVERY PAST ISLAND, ONE MAP / Play any earlier night for practice. Your medals glow on the map | T1 155 s |
| 12 | `12-proven-solvable.jpg` | EVERY ISLAND IS PROVEN / Each one can be lit, and its par is the true minimum, checked by an exact solver | `npm run report` (median difficulty and par band per weekday, label thresholds 70 and 94) and `npm run report -- --verify` on Dec 4: 90 re-solved, 0 changed, slowest 126 ms (day 68) |
| 13 | `13-on-any-device.jpg` | ON ANY DEVICE / The same island on the phone and in the browser | T2 40 s, T1 78 s |

The logo is not in the gallery: it is the thumbnail's job (a separate field). Slots 14-15 are
free, and three later takes compete for them, so one of them replaces an item above: SHARE IN
THE RESULTS THREAD (a share from Dec 5 on, after the v0.0.1.116 fix), two phones under one sky
(T6, Sat Dec 5, could replace 05 or the cover), and Sunday's community island post (T4/T3b,
Sun Dec 6, could replace 10). "Signed in or not" (03) and the README's signed-out line were
taken out until checked on real Reddit, and put back after run 9 passed. 07 shows Maulik at #1 and
his brother at #2 (real, but it can read as staged): prefer a later night with a stranger at
#1 if one comes.

---

## Run 9: Dec 4, 2026, signed-out check (real Reddit, desktop Chrome incognito, v0.0.1.116)

**`2026-12-04-signed-out-check/signed-out-test.mp4`** (1:55, Mac screen recording, 22:28 IST)
and `1-feed-card-signed-out.webp`. Maulik, not signed in to Reddit, opened r/lumen_game_dev
in a private window. **Pass:** a stranger who never signs in can play the whole night.
Proof only, not for the video or gallery: the webcam bubble and the bookmarks bar are in
every frame.

| Time | What |
|---|---|
| 00:00-00:09 | The feed card in full beside Reddit's "Log In / Sign Up" panel: "Lumen #11 · Hoar Shallows · Friday · Tricky", Light the lanterns, How to play, "4 lanterns lit tonight" |
| 00:10-00:22 | Light the lanterns opens the game in Reddit's post window: the first-visit tutorial ("First light", the four islands) |
| 00:22-00:26 | "Warm up on an easier island first?" (Friday); Go straight to today |
| 00:26-00:38 | Rule cards one after another: stone mirrors, prism, two-colour lantern |
| 00:40-00:58 | Play to "All lit · 5 pieces (par 5)", Lock in |
| 01:00-01:06 | Night falls, the lanterns bloom; no sky lantern (nobody to name) |
| 01:06-01:10 | Card: "Lamplighter · Lit with 5. That is par! · Played for practice", Play again for practice, Explore past islands |
| 01:10-01:42 | The Archipelago, Nights and Community |
| 01:44-01:48 | Build an island opens the Builder (signed out, its Check says "Sign in to check and share your island") |
| 01:50-01:55 | Back to the card |

## Run 10: Dec 5, 2026, T6 "two phones, one sky" (real Reddit, Lumen #12, v0.0.1.116)

**`2026-12-05-phone-video/t6-maulik-iphone-dec5.mp4`** (2:20, iPhone, 1290x2796, 60 fps) and
**`t6-mohak-android-dec5.mp4`** (2:11, Android, 864x1920, about 25 fps). Mohak's clock is about
2 s behind Maulik's. **Failed: it found a P0 bug.** A player who also played last night never
arrives bright in another player's sky. On a quiet night their lantern stays as last night's
faint one. Fixed in commit 4264d36 (run 11), live in v0.0.1.118 (Dec 5). Re-take planned for
Sunday #13.

| Phone, time | What |
|---|---|
| Maulik 00:00-00:06 | Reddit home and the side drawer: never use |
| Maulik 00:07-00:12 | The feed card: "Lumen #12 · Hush Meeting · Saturday · Fiendish", "1 lantern lit tonight" |
| Maulik 00:13-00:27 | The post opens; four mirrors placed |
| Mohak 00:00-00:30 | His board already solved, "All lit · 6 pieces (par 6)"; Lock in at 00:30 |
| Maulik 00:32-00:35 | "u/mohak2605 just lit Hush Meeting" (works). The small rising lantern is barely visible beside the top-right rock (flaw) |
| Mohak 00:31-00:47 | Night, his lantern rises, card "1:57 · #1 tonight · 2 nights in a row". Phone notifications 00:37-00:44: never use |
| Mohak 00:52-01:06 | Control centre on screen: never use |
| Maulik 00:35-01:16 | Idle, waiting for the arrival line to clear (cut) |
| Maulik 01:17-01:20 | Rotate: a full turn of the island |
| Maulik 01:27-01:33 | Pieces 5 and 6 (two prisms): the white light splits into colours; "All lit · 6 pieces (par 6)" |
| Maulik 01:46-01:59 | Lock in, night, the lanterns bloom, his lantern rises; "3 lanterns tonight. The faint ones are last night's." |
| Maulik 01:59-02:19 | Card "1:32 · #1 tonight · 10 nights in a row". Mohak's lantern is faint in his sky (the bug) |
| Mohak 01:44-02:10 | Maulik's lock-in never arrives: his lantern was already in Mohak's sky as last night's faint one, at the top-right edge. At 01:59.5 Mohak taps it and the tag is cut off at the screen edge (flaw) |

Usable later only as fallback: Maulik 01:17-01:20 (rotate) and 01:27-01:33 (the prisms
splitting the light) are clean.

## Run 11: Dec 5, 2026, the sky fix, before and after (local stand-in, not Reddit)

The main session's local proof for commit 4264d36: "one lantern per player; a returning player's
live lantern rises bright". It is in `captures/2026-12-05-skyfix/`. Made-up names (`u/lB1`,
`u/ab`), so these are proof only, not for the video. The phone check is H1 in
`docs/TESTS-TO-RUN.md` 1g, done in the T6 re-take on Sunday #13 (the fix is live in v0.0.1.118).

| File | What |
|---|---|
| `before-faint-arrival-stays-faint.png` | Three frames, result card up: last night's player arrives live and nothing changes (the run 10 bug) |
| `after-bright-rises-faint-fades-tag-rides.png` | Four frames: the player's bright lantern rises with "u/lB1" riding it, their faint copy fades out, and the tag goes after about 3 s |
| `after-inplay-arrival-lantern.png` | The lantern that rises during play is now lit (36 px, warm glow) and clear of the corner islets, under "u/ab just lit Snow Terrace", at 430x701 and 430x932 |

Limit: with less than about 76 px of sky above the island (small phones), the in-play lantern
is skipped and only the line shows, as before.

## Run 12: Dec 6, 2026, T4 + T6 in one Sunday take (real Reddit, Lumen #13 Glade, v0.0.1.120)

The recordings are **`2026-12-06-phone-video/t6t4-maulik-iphone-dec6.mp4`** and
**`t6t4-mohak-android-dec6.mp4`**.

| Phone | Length | Size | Frame rate |
|---|---|---|---|
| iPhone | 2:17 | 1290x2796 | 60 fps |
| Android | 1:37 | 864x1920 | about 24 fps |

- The brother played on his second account, u/Historical_Air9079 (Maulik agreed Dec 6 that it may
  be shown). Its lantern shows an "H" seal: the account has no snoovatar.
- His Android clock runs about 40 s behind Maulik's.
- **H1 (the v0.0.1.118 sky fix) passed on real phones.** On the brother's phone, Maulik's
  faint copy from last night fades as his bright lantern rises, and the "u/Dry_Promotion2506"
  tag stays fully on screen.
- **One P2 found by Maulik:** that live lantern shows a "D" seal instead of his snoovatar, and
  keeps it for the full 70 s that follow. His faint copy had the picture a second earlier.
  Diagnosis went to the main session (Dec 6). No re-take: Maulik is keeping this take.

| Phone, time | What |
|---|---|
| Maulik 00:00-00:07 | Control centre, Reddit home, the side drawer, the moderator's "Grow your community" panel: never use |
| Maulik 00:08-00:12 | **The feed card:** "Lumen #13 · Glade · Sunday · Gentle · Island by u/SolariaHues", the card's picture, "Be the first to light it tonight". Crop off the status bar and Mod Tools |
| Maulik 00:13-00:15 | Loading (cut) |
| Maulik 00:16-00:26 | Placing: "Bend the light into the lantern", a mirror, "Tap it again to turn it", the prism splits the light; "All lit" at 00:26 |
| Maulik 00:32-00:35 | **The live arrival during play:** "u/Historical_Air9079 just lit Glade", and his lit lantern with its "H" glows above the island and fades by 00:36 (the 36 px fix reads on the phone) |
| Maulik 00:36-00:57 | Idle, waiting for the line to clear (cut) |
| Maulik 00:58-01:03 | Keep refining, then Rotate |
| Maulik 01:08-01:22 | Lock in, night falls through a red dusk, the lanterns bloom, his lantern lifts and the camera follows it up; "2 lanterns tonight" |
| Maulik 01:22-01:35 | **The card:** "Island by u/SolariaHues, chosen by the community · 0:53 · #1 tonight · 11 nights in a row" |
| Maulik 01:36-01:47 | **The comments:** the pinned results comment, then the thank-you comment ("This week's islands from the community: Wonderland, Glade, Serenity by u/SolariaHues. Thank you for building them"). The results comment still says "1 player lit Glade" (its refresh is held to once a minute; see the note below): crop to the thank-you comment |
| Maulik 01:48-01:59 | Back to the card and the sky |
| Maulik 02:00-02:01 | The feed card after solving: "Lit · 4 pieces (par 4) · #1 tonight", "2 lanterns lit tonight" (status bar on screen: crop) |
| Maulik 02:03-02:09 | The sky, then the map's Nights view |
| Maulik 02:10-02:16 | **The Community view:** "Sunday's island · Dec 6 · Glade by u/SolariaHues" on top, then This week and the newest islands |
| Brother 00:00-00:04 | His lantern rises, the camera follows: "First lantern tonight. The faint ones are last night's." |
| Brother 00:05-00:25 | His card ("1:07 · #1 tonight") under a sky of last night's faint lanterns, Maulik's among them, with his picture |
| Brother 00:25.5-00:28 | **Maulik arrives:** his faint copy fades and his bright lantern rises with "u/Dry_Promotion2506" riding it (the "D" seal is the P2) |
| Brother 00:29-01:36 | Idle; the "D" never turns into his picture |

No notifications show in either take after 00:07.

**Note for the edit:** the results comment counts players at most once a minute, and otherwise
only at the half-hourly task. Maulik locked in about 40 s after his brother, so the comment kept
"1 player" while the card said "2 lanterns". Never show the two side by side.

## Run 13: Dec 6, 2026, T3b: publishing Petal Crossing (real Reddit, iPhone, v0.0.1.120)

**`2026-12-06-phone-video/t3b-petal-crossing-dec6.mp4`** (1:19, iPhone, 1290x2796, 60 fps).

- Petal Crossing is now a real post on r/lumen_game_dev (t3_1ye18y5, Dec 6 10:08 IST).
- **Found a P1 (Maulik):** the new post's card shows the fallback drawing (flat tiles), not the
  3D picture.
- An iPhone publish sends no picture. The app logs show every uploaded picture was WebP from
  another device. The main session measured the cause (Dec 6): on a browser that cannot make
  WebP, like Safari, the picture takes 5-6 s even on a Mac. Two large encodes are wasted on the
  WebP attempt, before the JPEG steps. Publish waits only 4 s after the tap, then posts without
  a picture and logs nothing.
- The fix is in progress (skip WebP where it can't be made, wait longer, always send the smallest
  picture made, log when none arrives). Petal Crossing's post can't be given a picture
  afterwards: the card reads the post's own data, written once at Publish.

| Time | What |
|---|---|
| 00:00-00:08 | Reddit home, the side drawer, the moderator's panel: never use |
| 00:09-00:13 | The #13 Glade card, then his #13 result card under the sky |
| 00:15-00:22 | The Builder: "Island Builder · Petal Crossing", "Par 4 · 3 mirrors and 1 prism · Tricky", Test your island |
| 00:23-00:35 | The 3D test: the prism splits the light, three mirrors, "All lit · 4 pieces (par 4)" at 00:35 |
| 00:42-00:46 | Lock in, night over the test board, the lanterns glow |
| 00:47-00:51 | Back in the Builder: "Lit with 4 (par 4) · Tricky. Ready to publish." |
| 00:52-00:58 | **The confirm panel:** the island, "Petal Crossing", "Posts to r/lumen_game_dev as an island by u/Dry_Promotion2506" |
| 00:59-01:01 | Publishing... |
| 01:02-01:05 | **The celebration:** "Your island is up.", night over the board, lanterns bloom, sparks rise, "Published" |
| 01:06-01:07 | The subreddit and a loading screen as Reddit moves to the new post (cut) |
| 01:08-01:18 | The new post: "Island by u/Dry_Promotion2506 · Petal Crossing · Tricky", his flair, the card with the fallback drawing (the P1), "Par 4 · Tricky · 3 lanterns", "Be the first to light it" |

## Run 14: Dec 6, 2026, T7: Orchard Dusk built and published from the iPhone (real Reddit, v0.0.1.124)

**`2026-12-06-phone-video/t7-orchard-dusk-dec6.mov`**: 1:55 on the iPhone, 1290x2796, 60 fps,
with game sound only (taps, the "All lit" chord, night and chimes, the celebration; no voice and
no room noise).

- The island is now a real post on r/lumen_game_dev (t3_1ye27m6, Dec 6 11:01 IST), community
  island 1000013.
- **Typo (found by the main session, Dec 6; this session missed it at contact-sheet size):** the
  name was typed **"Orchad Dusk"** (no second r). It shows in the Builder's name field in every
  Builder frame, with iOS's red spelling dots under it, on the confirm panel, in the post title
  and as the card's big title. A Reddit post title can't be edited.
- **The card picture fix works.** The app log shows "Publish picture: form 1 of 2 (jpeg, 21231
  chars) uploaded" at 11:01:49, one second before the post. The new post's card shows the real 3D
  island.
- One change from the guide: an extra rock at the bottom-left corner (col 1, row 7, at 00:36).
  It is harmless: the check still says par 3, Gentle.

| Time | What |
|---|---|
| 00:00-00:07 | Reddit home, the side drawer, the moderator's panel: never use |
| 00:07-00:10 | The #13 Glade card, then his #13 result card |
| 00:11-00:24 | The Builder opens. Island panel: Blossom, size 7, spare 1, the name "Orchard Dusk" typed |
| 00:28-00:57 | **Placing:** the sun (its light runs across at once), the rocks, water, trees, then lanterns red, green and blue, each tapped to its colour. The pace is slow: speed it up 3-4x |
| 01:05-01:10 | **Check:** "Checking your island...", then "Par 3 · 3 mirrors and 1 prism · Gentle" |
| 01:11-01:19 | **The 3D test:** the prism splits the light, a mirror turns each colour, and "All lit · 3 pieces (par 3)" shows at 01:19 |
| 01:23-01:27 | Lock in, night over the test board, the lanterns glow |
| 01:28-01:32 | Back in the Builder: "Lit with 3 (par 3) · Gentle. Ready to publish." |
| 01:33-01:36 | **The confirm panel:** the island, "Orchard Dusk", "Posts to r/lumen_game_dev as an island by u/Dry_Promotion2506" |
| 01:37-01:38 | Publishing... |
| 01:39-01:42 | **The celebration:** "Your island is up.", night over the board, lanterns bloom, sparks rise, "Published" |
| 01:43-01:45 | The subreddit, a loading screen, then the card's blank first frame: cut |
| 01:46-01:51 | **The new post:** "Island by u/Dry_Promotion2506 · Orchard Dusk · Gentle", his flair, **the card with its 3D picture**, "Par 3 · Gentle · 3 lanterns", "Light the lanterns", "Be the first to light it". Crop off the status bar |
| 01:52-01:54 | The pinned results comment: "Results for Orchard Dusk by u/Dry_Promotion2506. Be the first to light it, then share yours below" |

## Android footage in HD (Dec 6, video session)

`t6t4-mohak-android-dec6.mp4` (run 12) is 864x1920, about 24 fps, H.264 at 4.4 Mb/s.

- **Resolution is not the problem.** In a 1080p frame a portrait phone is at most 1080 px tall,
  so this footage is scaled down. In a 4K frame it is scaled up only 1.125x.
- **The real weak points:**
  - 24 fps, beside the iPhone's 60: the rising lantern would step.
  - Faint compression blocks in the dark purple sky.
  - Text a little softer than on the iPhone.
- **Tested on the arrival shot (00:23.5-00:28.5)** with ffmpeg: motion interpolation to 60 fps
  (`minterpolate` mci/aobmc/bidir), `deband`, a lanczos scale to 2160 tall and `cas=0.4`.
  - Compared with a plain scale, the text and edges are crisper and the sky is smoother.
  - Interpolation smears Maulik's lantern for 2 frames as it appears: his bright lantern pops in
    where the faint copy was; it does not glide. In this shot the sky is still.
  - So: **no interpolation for the arrival.** Repeat frames up to 60 fps, then deband, scale and
    sharpen. Interpolate only shots with steady motion (the brother's lantern rising,
    00:00-00:04), and check those frame by frame.
- **The limit:** no tool adds detail the phone did not record. AI upscalers (Real-ESRGAN) are not
  installed, and this shot doesn't need one.

---

## Verdict against the video checklist (Dec 3, updated Dec 4, video session)

The checklist is at the top of `docs/VIDEO.md` (no webcam over the game, no Claude window, no
made-up names, real players, sharp enough for 1080p; the cursor and a lantern by "You" were
accepted by Maulik on Dec 3).
Beat-by-beat verdicts and the re-takes that replace these are in `docs/VIDEO.md`.

| Run | Verdict for the video | Why |
|---|---|---|
| 1 (Nov 19, iPhone Mirroring stills, v0.0.1.76) | Not for the video | Stills of an old build, small; storyboard and proof only |
| 2 (local Phase 2 stills) | Not for the video | Old build, made-up names |
| 3 (local four-seat stills) | Not for the video | Made-up names (`p0`…) |
| 4 (local clips, Nov 21) | Fallback only | Made-up crowd and names (`u/lark5`, `u/ember3`, `u/islandmaker`), and the look before the Nov 26 atmosphere pass and new trailer ending. Usable stretches if needed: `trailer-phone` (no names), `taps-phone-hires`, `play-phone` 0:00-0:28, `builder-phone` without 0:39-0:41; re-record on the current code first |
| 5 (local Sunday stills) | Not for the video | Made-up "u/p0"; replaced by the real Sunday on Dec 6 |
| 6 (local fixes stills) | References only | Made-up names |
| 7 (Dec 3, Mac screen recording) | **Phone sky 01:15-01:55: ready (beat 1). Desktop modal 02:38-02:59: ready (beat 10).** Fullscreen: not usable | Maulik accepted the cursor and the lantern by "You" (Dec 3), so the phone sky (crop x 2540-3320, y 430-2010) and the modal (cropped clear of the webcam) pass. Desktop Fullscreen: the webcam bubble sits over the sky in every frame; T2 replaces it |
| 8 (Dec 4, T3a, T1, T2, T5) | **Ready: beats 1-6, 7 (to "Ready to publish"), 9, 10** | Native iPhone recordings and a webcam-free desktop. Cut the opening seconds of every phone take (personal side drawer, moderator view) and the idle stretches. u/SolariaHues agreed to appear (Dec 4); the all-time board (ten strangers) stays out. T5's comment shows 1:07 against the card's 1:08 (fixed in v0.0.1.116; keep them apart in the edit). README media and the Devpost gallery are made from this run (section above) |
| 10 (Dec 5, T6 two phones) | Not for the sky beat; rotate and prisms as fallback | The sky shot failed on the P0 faint-sky bug (run 10). Re-taken on Sunday #13 (run 12) |
| 12 (Dec 6, T4 + T6 on #13) | **Ready: beats 5 (two phones), 8 (the community's Sunday), 9 (the Community view)**; beat 3 as a spare | Maulik keeps it despite the "D" seal (P2, small on screen). Crop the opening 7 s, the status bars and the stale results count. u/Historical_Air9079 may be shown (Maulik, Dec 6) |
| 13 (Dec 6, T3b publish) | Spare for beat 7 (T7 replaces it) | The post's card shows the fallback drawing, not the 3D picture (P1, fixed in v0.0.1.124). Cut 00:00-00:08 and 01:06-01:07 |
| 14 (Dec 6, T7, "Orchad Dusk") | **Ready: beat 7 in full**, from placing to the new post with its 3D picture | The name is misspelt "Orchad Dusk" in every Builder frame and on the post and card. Maulik keeps it (Dec 6: "Keep it"), no re-take. Otherwise every frame from 00:11 to 01:54 passes the checklist. Cut 00:00-00:07 (personal) and 01:43-01:45 (loading); crop the status bar on the post |
| Walkthrough, Nov 30 | Fallback only | iPhone Mirroring: the cursor in most stretches, a ~440 px wide phone, the old bunched sky (never use its sky stretches), See others' islands without "(#1)". Crop about x 1190-1630, y 205-960: the earlier crop (y 45-1045) takes in the Claude window's text |
