# The one-minute video: checklist, storyboard, verdicts and re-takes

Owned by the video session (`local_df8385c1-4de3-4f34-bb71-a41ba51ad966`). Updated Dec 7, 2026.
Lumen is live on r/lumen_game_dev; Devpost closes Dec 8, 6 pm PT.
Maulik's bar, Dec 3: "I don't want any compromises in the video... if BridgeDit can win, why
can't we." Every frame used is checked against the list below, frame by frame, before it goes in.

**v4, the final cut (Dec 7 evening), on YouTube: https://youtu.be/QFJajQA6c0c (public, uploaded by Maulik).** `captures/2026-12-07-video/renders/lumen-v4-4k60.mp4` (58.0 s,
3840x2160, 60 fps, 157 MB, -14.1 LUFS, -3.2 dBTP). Maulik's v3 notes are all met:
- Motion graphics: the lantern at the top of the Lumen L flies through the film as a guide and
  becomes the cursor on every real tap.
- Icon caption cards with new copy.
- The One sky zoom with a "Just locked in on the iPhone" callout.
- The full publish celebration, and no speed notes.

Music is **"EONA – Emotional Ambient Pop" by Rockot** (Pixabay Content License, Maulik's pick), cut
on its bars (123 BPM):
- Film 0 is track 70.248.
- The hush comes as the iPhone locks in, and the drop as the lantern appears on the Android.
- At the end card the track jumps 8 bars to its final chord.

The thumbnail carries the official Reddit logo beside "A daily puzzle on Reddit". The YouTube title
and description are in `captures/2026-12-07-video/docs/youtube.md`; they supersede the text at the
end of this file. Rebuild:
1. `python3 build/prerender.py`
2. `python3 build/film.py`
3. `.venv/bin/python build/sound.py`
4. `hyperframes render`, as below.

The cut, the music window and the splice are in `build/edl.json` and `build/music.json`.

**v3 (superseded):** `captures/2026-12-07-video/renders/lumen-v3-4k60.mp4` (58.5 s,
3840x2160, 60 fps, H.264, 116 MB, -14.3 LUFS) and its thumbnail
`renders/youtube-thumbnail-1280x720.png`, sent to Maulik for review. See "The cut" at the end of
this file for the shot list, how to rebuild it and the YouTube title and description. YouTube
link: pending (Maulik uploads).

## The no-compromise checklist

**From what won last time** (BridgeDit, `docs/SUBMISSION.md` lessons 2-15):
- [ ] **Under 60 s** (the submission asks for a video under one minute): cut to 58-59 s.
- [ ] **A caption card per step, in Lumen's own style:** warm paper panel, Young Serif, a
  capitalised headline and one short line. One style for every card; never a plain black bar.
- [ ] **Real Reddit around the game:** the feed, the post, the comments. The phone in portrait.
- [ ] **Ends on phone and desktop side by side,** the same night sky on both.
- [ ] **Player-made islands at the centre:** build, check, test, publish, someone else plays it, it
  becomes everyone's Sunday with the maker's name. It is the loop judges remembered BridgeDit by.
- [ ] **Real players:** real names, snoovatars, boards and comments.

**What BridgeDit got away with, which we do not:**
- [ ] No fps counter or `?perf=1` overlay.
- [ ] No anonymous or made-up names (`p0`, `u/ember3`, `u/islandmaker`, `u/lv5`).
- [ ] No caption bars that do not match the game's look.

**Our own, from earlier takes:**
- [x] **Accepted by Maulik (Dec 3):** the Mac cursor (iPhone Mirroring shows it) and a lantern
  drifting against "You" (the flaw stays in the game). Neither disqualifies a take.
- [ ] No webcam bubble over the game, no Claude window, no personal feed, no notifications (crop
  them out where they sit beside the game).
- [ ] No prism card in the video (Maulik, Dec 3).
- [ ] Ask before showing a stranger's name, snoovatar or island (a reply on their comment is
  enough); otherwise blur it.
- [ ] Sharp enough for 1080p: a native iPhone recording (about 1290 px wide) is best; a mirrored
  phone recorded on the Mac at full screen (about 780 px wide, as on Dec 3) is acceptable.
- [ ] Game sound on (clicks, chimes, the night pad); no voice; no music over it unless quiet.
- [ ] Captions never cover the island.

**From Maulik's playbook (`~/Desktop/Hackathon Playbook/WINNERS.md`, section 0):**
- [ ] Wow in the first seconds: the hook is the thumbnail.
- [ ] Every judging criterion visibly hit (Delightful UX, Polish, Reddit-y, Daily Content: each beat
  names its own).
- [ ] One loop shown end to end, and the newest features shown (the Builder, the Sunday pick,
  island card pictures).

---

## Storyboard and verdict per beat (Dec 4)

Verdict words: **Ready** (passes every item), **Needs re-take** (no take passes yet), **Fallback
only** (usable if the re-take fails, with the compromise named). Times are in run 8's files
(`captures/2026-12-04-phone-video/`, indexed in `docs/CAPTURES.md`).

| # | Time | Beat | Caption | Criterion | Verdict | Shot, and what is left |
|---|---|---|---|---|---|---|
| 1 | 0:00–0:04 | **Hook.** Your lantern lifts off the glowing island into a sky of other players' lanterns | ONE SKY / everyone who lit tonight's island | Reddit-y | **Ready (T1)**; T6 may beat it | T1 01:30-01:37: the lantern lifts and the camera follows it up to u/mohak2605's and u/SolariaHues' lanterns. Only 3 lanterns tonight: a fuller real sky on Saturday (T6) would hit harder. Spare: run 7 01:15-01:55 (7 players, mirrored, cursor) |
| 2 | 0:04–0:09 | **In the feed.** Today's card with its own island picture, a thumb taps, the island opens | PLAYS RIGHT IN THE POST / a new island every night | Daily Content | **Ready (T1)** | T1 00:09-00:17: "Lumen #11 · Hoar Shallows · Friday · Tricky", the card's picture, the tap. Crop to the post (the Mod Tools bar is above it) |
| 3 | 0:09–0:20 | **Bend the light.** Tap to place, tap to turn, the prism splits the light into coloured lanterns with their shapes (no prism card) | TAP TO PLACE, TAP TO TURN, then A PRISM SPLITS THE LIGHT / colour is never the only clue | Delightful UX, Polish | **Ready (T1)**; T6 adds Rotate and two prisms | T1 00:26-00:27 (place, turn), 00:38-00:39 (the light bends), 01:03-01:06 (the prism split). Cut 01:06-01:11 (a mirror moved and put back) |
| 4 | 0:20–0:24 | **All lit.** "All lit · 5 pieces (par 5)", Lock in | ONE ANSWER A NIGHT / fewest pieces, then fastest | Polish | **Ready (T1)** | T1 01:11-01:24 |
| 5 | 0:24–0:31 | **Night falls.** Lanterns bloom with chimes, your lantern lifts into the shared sky; "u/mohak2605 just lit Hoar Shallows" arrives live | NIGHT FALLS / your lantern joins everyone's | Delightful UX, Reddit-y | **Ready (T1 + run 12)** | T1 00:47-00:50 (live arrival, a small line and a faint lantern), 01:24-01:38 (night, chimes, the lift, the result card). T6 shows both phones side by side: one locks in, the other's sky receives it |
| 6 | 0:31–0:37 | **Everyone else.** Tonight's board with snoovatars; See others' islands with "same as u/name (#1)", one island tapped and shown lit; the shared result in the comments | HOW DID THEY LIGHT IT? / see every other answer | Reddit-y | **Ready (T1 + T5)** | T1 01:57-02:05 (Tonight's board, 3 real players); T5 00:16-00:27 (See others' islands, "same as u/mohak2605 (#2) and 1 other", u/SolariaHues' answer shown lit), 00:31-00:35 (Share), 00:38-00:42 (the pinned results comment and Maulik's reply). u/SolariaHues gave their OK (Dec 4). The all-time board (02:06-02:19, ten strangers): leave out. T5's reply says 1:07, the card 1:08 (reported): never side by side |
| 7 | 0:37–0:47 | **Build an island.** The Builder: place, Check (the light sweeps the board, par and label), test it in 3D; Publish and the celebration; the new post with "Island by u/name" and its picture | BUILD YOUR OWN ISLAND / the solver proves it, you light it first, then PUBLISH / it becomes a post with your name | Reddit-y, Delightful UX | **Ready (T7, run 14, Dec 6)**; the name went out as "Orchad Dusk", and Maulik keeps it | **T7** 00:11-00:24 (the Builder opens, Blossom, size 7, "Orchard Dusk" typed), 00:28-00:57 at 3-4x (placing: the sun's light runs at once, lanterns tapped to their colours), 01:05-01:10 (Check: "Par 3 · 3 mirrors and 1 prism · Gentle"), 01:11-01:19 (3D test, prism split, "All lit · 3 pieces (par 3)"), 01:23-01:32 (night, "Ready to publish"), 01:33-01:36 (the confirm panel), 01:39-01:42 (the celebration), 01:46-01:51 (the new post "Island by u/Dry_Promotion2506 · Orchard Dusk · Gentle" with its 3D picture; crop the status bar), 01:52-01:54 (its results comment). Spares: T3a 00:22-00:32 (Blossom, size), 00:44-01:30 at 3-4x (placing), 01:30-01:39 (Check: sweep, "Par 4 · 3 mirrors and 1 prism · Tricky"), 01:40-01:55 (3D test, prism split, All lit), 01:58-02:07 (night, "Ready to publish"). T3b adds Publish, the celebration and the post |
| 8 | 0:47–0:52 | **The community's Sunday.** "Lumen #13 · Island by u/name" in the feed, "chosen by the community" on the result card, the thank-you comment naming every builder | THE BEST ISLAND OF THE WEEK / becomes everyone's Sunday | Reddit-y, Daily Content | **Ready (run 12, Dec 6)** | Run 12 iPhone 00:08-00:12 (the #13 feed card "Island by u/SolariaHues"), 01:22-01:35 (card "chosen by the community"), 01:36-01:47 (the thank-you comment; crop out the results comment's stale "1 player") |
| 9 | 0:52–0:56 | **Every night on one map.** The Archipelago scrolled, your medals; the Community tab | EVERY PAST ISLAND, ONE MAP | Daily Content | **Ready (T1)** | T1 02:26-02:41 (map), 02:43-02:50 (Community: u/SolariaHues' islands, OK given Dec 4). Run 12 02:10-02:16: the Community view with "Sunday's island · Dec 6 · Glade" on top |
| 10 | 0:56–1:00 | **Any device.** Phone and desktop side by side, the same sky; "Lumen · A new island every night · r/lumen_game_dev" | A NEW ISLAND EVERY NIGHT / on any device | Polish | **Ready (T2 + T1)** | T2 00:28-01:01 Fullscreen, crop x 0-3164, y 380-2160; beside it T1's phone sky 01:38-01:56 (same night, same lanterns) |

**In one line (Dec 4, after T1, T2, T3a and T5):** beats 1-6, 9 and 10 are ready, beat 7 is
ready up to "Ready to publish". Left: T6 (two phones, one sky: the shot that makes the shared
sky obvious), T4 and T3b on Sunday. Every beat keeps a fallback.

**Dec 5:** T6 on #12 failed on a P0 bug: a player who also played last night stayed faint in
the other phone's sky (CAPTURES.md run 10). Fixed and live in v0.0.1.118. Each account locks in
once a night, and T4 also needs Maulik's lock in on #13, so the T6 re-take and T4 become one
Sunday take (Maulik agreed Dec 5; backup: T6 alone on Mon #14).

**Dec 6 (run 12):** the Sunday take on #13 worked: beats 5 (two phones: Maulik's lantern rises
bright in his brother's sky at the brother's 00:25.5-00:28, with "u/Dry_Promotion2506" riding it,
as Maulik locks in at his 01:08), 8 and 9 are ready. One P2 shows: that live lantern has a "D"
seal, not Maulik's snoovatar (sent to the main session). Maulik keeps the take. Left: T3b.

**Dec 6 (runs 13 and 14): every beat is ready.** T3b's new post had no 3D picture (P1, fixed in
v0.0.1.124), so beat 7 was re-recorded in one take on a new island, Orchard Dusk (T7). Its
post shows the 3D picture. But the name went out misspelt, "Orchad Dusk" (found by the main
session), and it shows in every Builder frame and on the post. Maulik keeps it (Dec 6: "Keep
it"). Nothing is left to record.

---

## Re-takes for Maulik: exact clickstreams

**Done Dec 4 (run 8):** T3a (Petal Crossing, build to "Ready to publish"), T1 (#11 Hoar Shallows,
u/mohak2605 locking in mid-take), T2 (desktop Fullscreen, webcam off), T5 (See others' islands,
Share, the comment). Their clickstreams are in
this file's history (commit c6e4325).

**Still to record:** nothing (Dec 6). Run 14 went out as "Orchad Dusk" and Maulik keeps it. T4 + T6 is done (run 12), T3b (run 13) and T7 (run 14) too.

**Before every phone take:** Focus / Do Not Disturb on; the ring switch off silent (the chimes
matter); Settings → Accessibility → Motion → **Reduce Motion off**; brightness full; the Reddit
app signed in. Record on the iPhone itself (Control Center → long-press Screen Recording →
Microphone off → Start Recording): run 8 shows how much sharper that is than iPhone Mirroring.
Tap slowly: about one second between taps. After each take, AirDrop the file to the Mac (the
Downloads folder is fine) and tell the video session its name; it files it under `captures/`.

Columns and rows count from 1 at the top left of the island, as on the guide pictures: row 1 is
the far edge on screen, column 1 the left. On an empty tile: 1 tap = "/" mirror, 2 taps = "\"
mirror, 3 taps = prism.

### T5 · Fri Dec 4 · #11, See others' islands and Share · beat 6 · done (run 8)

About one minute, on the iPhone, alone. #11 is already solved, so this starts on the result card.

1. Reddit app → r/lumen_game_dev → the #11 Hoar Shallows post → **See tonight's sky**. Wait for
   the result card.
2. Start the screen recording. Hold 2 s on the sky and the card.
3. Tap **See others' islands**: hold 3 s on the list (your row says "same as u/mohak2605"; the
   other rows are other players' boards).
4. Tap one row that is not yours: their pieces show lit on your island. Hold 3 s.
5. Tap **All islands** → **Back**.
6. Tap **Share to comments**: hold 2 s while the button turns into "Shared · View comment". This
   posts a real reply from your account under the post's "Lumen #11 results" comment (skip 6-7
   if you would rather not).
7. Tap **View comment**: the post's comments open at your reply. Hold 4 s, scroll up slowly to
   the post for 2 s.
8. Stop the recording.

### T6 · Sat Dec 5, from 05:30 IST · #12 Hush Meeting · two phones, one sky · beats 1, 3, 5

**Failed Dec 5 (CAPTURES.md run 10); the bug is fixed in v0.0.1.118.** Re-take on Sunday #13
as part of T4. The #12 clickstream below is kept for the record.

The shot that shows what no screenshot can: your brother locks in on his phone, and your phone
receives his lantern live; then you lock in and yours joins his sky. Shown side by side in the
edit. Answer guide (kept out of the public repo, checked with the game's engine: all four
lanterns lit): `captures/2026-12-04-retake-guide/t6-hush-meeting.png`. Send it to your brother.

Optional, and it makes the hook better: ask a few friends to play #12 earlier in the day. Every
real player adds a lantern to the sky.

Your brother, on his Android (before you start):
1. Screen recorder: media sound on, microphone off, "show touches" off. Do Not Disturb on.
2. He opens r/lumen_game_dev → "Lumen #12 · Hush Meeting · Saturday" → **Light the lanterns** and
   places the six pieces from the guide.
3. On "All lit · 6 pieces (par 6)" he does **not** tap Lock in. He starts his screen recording
   and waits for your "now".

You, on the iPhone:
1. Start the screen recording. Open r/lumen_game_dev; hold 2 s on the #12 card.
2. Tap **Light the lanterns**: hold 2 s.
3. Pieces 1 to 4 from the guide, one second between taps.
4. Say **"now"**. He taps **Lock in** and then does not touch his phone (his night, his lantern
   rising, his sky). On your phone, "u/mohak2605 just lit Hush Meeting" appears with a faint
   lantern rising: do not tap until it has gone (about 3 s).
5. Tap **Rotate** four times, one second apart: the island turns all the way round and stops
   where it began.
6. Pieces 5 and 6 (the two prisms, three taps each), one second apart: the white light splits
   twice. Hold 2 s.
7. "All lit · 6 pieces (par 6)": hold 1 s, tap **Lock in**. Do not touch for 30 s.
8. Tell your brother to look: your lantern should appear in his sky within a few seconds. He
   stops his recording 10 s after it does (if it never appears, tell Claude: that is a bug).
9. Stop your recording. AirDrop yours; he sends his at full quality (Google Drive or a cable, not
   WhatsApp, which shrinks it).

### T4 + T6 · Sun Dec 6, from 05:30 IST · #13 · one take, two phones · beats 1, 3, 5, 8, 9 · done (run 12)

One take (Maulik, Dec 5): each account locks in once a night, and both shots need Maulik's lock
in on #13. It also runs phone check H1 (`docs/TESTS-TO-RUN.md` 1g) for the v0.0.1.118 sky fix.
u/SolariaHues agreed on Dec 4 to appear.

**Maulik must not open #13's game before the take.** The clock starts when the island first
appears, and the result card would show hours. The feed card alone is fine.

#13 is u/SolariaHues' **Glade** (par 4, Gentle; pick confirmed by Maulik's screenshots, Dec 6).
Answer guide, checked with the engine (par 4, one answer, the last piece a prism):
`captures/2026-12-06-retake-guide/t6-t4-glade.png`, sent in the chat. Answers stay out of this
public file.

Your brother, on his Android, before you start:
1. Do Not Disturb on **before** recording; never open the control centre during the take (on
   Dec 5 his notifications and control centre were recorded). Screen recorder: media sound on,
   microphone off, show touches off.
2. r/lumen_game_dev → the pinned #13 post → **Light the lanterns** → the four pieces from the
   guide → on "All lit · 4 pieces (par 4)" do **not** tap Lock in.
3. Start his recording and wait for your "now".

You, on the iPhone:
1. Start the screen recording. Reddit app → r/lumen_game_dev → the pinned "Lumen #13 · Island by
   u/<name>" card: hold 2 s.
2. **Light the lanterns**: hold 2 s.
3. Pieces 1, 2 and 3 from the guide, one second apart.
4. Say **"now"**. He taps **Lock in**, then does not touch his phone. On yours: "u/mohak2605 just
   lit <island>" and a small lit lantern rising beside the line. Do not tap for 4 s.
5. **Rotate** four times, one second apart: a full turn.
6. Piece 4, the prism (three taps): the light splits, red up, blue down and round. "All lit":
   hold 1 s, **Lock in**. Do not touch for 30 s (night, blooms, your
   lantern rising, the card).
7. Your brother watches his sky: your lantern rises **bright** with "u/Dry_Promotion2506" over it
   for 3 s, and no faint copy of you stays. Then he taps a lantern at the screen's edge (its name
   must stay fully on screen) and stops recording 10 s later.
8. In your sky: his lantern bright, not faint.
9. On your result card, hold 3 s on "Island by u/<name>, chosen by the community".
10. Close the game (X, top left) → scroll to the comments: the thank-you comment naming this
    week's builders: scroll slowly, hold 4 s.
11. Scroll up to the stickied "Results for Lumen #13 · Glade" comment → tap its link to Glade's
    own post → its comments → "Chosen as Sunday's island": hold 3 s → back.
12. Back to #13 → **See tonight's sky** → **Explore past islands** → **Community**: hold 3 s on
    the pick card → back arrow.
13. Stop the recording. AirDrop yours; he sends his at full quality (Google Drive or a cable).

If his lantern stays faint in your sky, or yours never rises in his: tell Claude (H1 fails).

### T3b · Sun Dec 6, after T4 + T6 · publish Petal Crossing · beat 7 · done (run 13; card picture missing, P1)

A passing test lasts 24 hours, so it is tested again first. Publishing after the pick puts it in
next week's running, so it does not compete with u/SolariaHues' islands.

1. Start the screen recording. On any result card tap **Build an island**: Petal Crossing opens.
2. If the button says **Check island**, tap it and wait for "Par 4 · Tricky".
3. Tap **Test your island** → the four pieces from `2-test.png`, in its order → **Lock in** →
   back to "Ready to publish".
4. Tap **Publish**: the panel shows the island's picture, "Petal Crossing", par and "Tricky", and
   "Posts to r/lumen_game_dev as an island by u/Dry_Promotion2506". Hold 2 s → tap **Publish**.
5. Do not touch: night over the board, the lanterns bloom, a small lantern lifts away (about
   3 s), and the new post opens. Hold 3 s on the post and its picture.
6. Stop the recording.

### T7 · after the card picture fix is live · build and publish Orchard Dusk · beat 7 in full · done (run 14)

Maulik chose this on Dec 6. An island published from an iPhone got no 3D picture on its card
(run 13; the fix needs his "upload"). Petal Crossing's post can't get one afterwards, so beat 7
is re-recorded in one take on a new island, Orchard Dusk: build, Check, Test, Publish, and the
new post with its picture. The island is a 7x7 Blossom with a sun, three coloured lanterns and a
prism to place, par 3. Gentle, one answer (exact solver and the server's own check, Dec 6). It
takes about 20 s to place.

The guide pictures are in `captures/2026-12-06-builder-guide/` (`1-build.png`, `2-test.png`). They
are kept out of the repo because they hold the answer. The clickstream was sent in the chat.
Record only after the main session says the fix is live. T3a and run 13 stay as spares.

**Permissions:** u/SolariaHues said yes (Dec 4, asked by Maulik): their name, lantern and
islands may be in the video (T1's sky, board and Community tab, T5's list, T4). Still to ask:
u/ZunkyDev before quoting them.
T1's all-time board (ten strangers) stays out of the video.

**Post titles with the difficulty label** are live (v0.0.1.112, Dec 3): T1's card reads "Lumen #11 ·
Hoar Shallows · Friday · Tricky", T4's and T3b's posts carry their labels too. Posts made before
Dec 4 keep their old titles.

---

## What the captures are (full index in `docs/CAPTURES.md`)

- **Run 8, Dec 4** (`captures/2026-12-04-phone-video/`: `t1-hoar-shallows-dec4.mp4`,
  `t3a-petal-crossing-dec4.mp4`, native iPhone, 1290x2796; `t2-desktop-sky-dec4.mp4`, 3324x2160):
  the main source, see the beat table. Phone crop for the game alone x 0-1290, y 360-2440.
  **Never use** the first 3 s of either phone file (the side drawer lists personal subreddits).
- **Run 7, Dec 3** (`captures/2026-12-03-phone-video/lumen-new-records-dec3.mp4`, 3:33, a Mac screen
  recording): fallback only, see beats 1, 2 and 10.
- **Maulik's walkthrough, Nov 30** (`captures/2026-11-30-phone-video/walkthrough-nov30.mp4`, 14:37,
  1664x1080, iPhone Mirroring): fallback only. Crop to the phone itself, about **x 1190-1630,
  y 205-960** (the crop written before, y 45-1045, takes in the Claude window's text above the
  phone); mute. The cursor is in most stretches; check each frame. Recorded before the Nov 30
  fixes: the sky is the old bunched one (00:40-01:32, 06:50-08:30, 07:50-08:30: never use), and
  See others' islands lacks "(#1)".

  | Time | On the phone | Beat |
  |---|---|---|
  | 00:17-00:35 | Lumen #7 Birch Steps in the feed | 2 |
  | 01:37-02:01 | Tonight's board and the all-time board | 6 |
  | 02:03-02:50 | See others' islands ("same as u/LadyVulcan") | 6 |
  | 03:45-04:30 | u/SolariaHues' island: a prism split, Lock in | 3, 4 |
  | 04:30-05:40 | Community tab with u/SolariaHues' Glade and Serenity | 9 |
  | 05:49-06:45 | Lumen #6's results thread and the app's thank-you comment | 8 |
  | 08:31-08:57 | The Archipelago scrolled | 9 |
  | 09:18-10:40 | r/Devvit feedback (u/ZunkyDev): for the write-up | - |

- **Runs 4-6** (local, real game code, made-up players): fallbacks and references only. Run 4's
  clips predate the Nov 26 atmosphere pass and the new trailer ending; any clip used from it should
  first be re-recorded on the current code (`captures/2026-11-21-video-local/tools/record.mjs`).

Quotes for captions or the write-up (r/Devvit, Nov 26-30; ask before naming the author):
- "Tons of fun and lots of replay. I kept doing the puzzle again, trying to see if I could solve
  it with fewer mirrors." (u/drmabry)
- "This is really great. I really like the ability to see other people's solutions!" (u/MugOfPaul)
- "The lanterns in the sky idea is cute. And it's cool to see how other's solved each one." and
  "Game play works in app too, on android." (u/SolariaHues)
- u/ZunkyDev (walkthrough 09:18-10:40) on the intro teaching one thing per step, tips when new
  pieces show up, shapes that make the board readable without colour, and the lantern floating
  up at the end: quote the exact words from the comment.

---

## Edit notes

- Order and timings as in the storyboard; each caption card fades in for its beat and out before
  the next, in the checklist's style (`UI` colours in `config.ts`, Young Serif).
- Phone footage in a phone-shaped frame on the dusk gradient, never stretched; desktop full frame;
  the ending puts both side by side.
- **Old and new bars (v0.0.1.114, Dec 3):** the game's top bar now draws the mirror and prism
  counters as pieces, the bottom bar has a word under every button, and the Builder's Undo, Redo
  and Clear have words. Footage before Dec 3 evening (the Nov 30 walkthrough, run 7, local runs
  4-6) shows the old bars; T1, T2, T3a and later show the new ones. Never cut old and new
  close-ups of the bars together. Shots without the bars (the sky, nightfall, result cards, so
  run 7's beats 1 and 10) are unaffected. Before/after: `captures/2026-12-03-icons/before-after.png`.
- Before any frame goes in: run it against the checklist (cursor, webcam, names, a lantern against
  "You"). Sky shots: step through every frame of the 4 s used.
- **Sound (Dec 4):** run 8 carries the game's own sound (taps, the bloom chimes at T1
  01:24-01:28), with silence between. Lay a quiet bed under it (calm, warm, no vocals, licensed
  for YouTube), ducked under every chime and never louder than the game.
- **Pace:** run 8 has long pauses while Maulik read the guides; cut them, and speed the Builder's
  placing (T3a 00:44-01:30) to 3-4x. Keep every light change at real speed.
- **Export (Dec 6, "no compromises"):** master at 3840x2160, 60 fps (the iPhone records at 60,
  so the light and the lantern rise stay smooth). Upload that master. YouTube encodes 4K uploads
  with a better codec at a higher bitrate, so judges watching at 1080p see a sharper picture than
  a 1080p upload gives. Keep it under 60 s. A 1080x1920 cut for social is optional.
- **Android footage (run 12, 864x1920, about 24 fps):** repeat frames up to 60 fps, then
  `deband`, a lanczos scale and `cas` sharpening. Interpolate (`minterpolate`) only stretches with
  steady motion, and check those frame by frame: it smears a lantern that pops in (tested Dec 6,
  CAPTURES.md "Android footage in HD").
- **Desktop footage (T2):** cropped to 3072x1728 from x 252, y 380 (the whole result card shows; the Mac cursor parked in the bottom-right corner stays out) and shown at 2200 px wide beside the phone, so it is scaled down, never up.
- History: the Nov 19-20 recordings `maulik playing the game.mov` and `c1 to c12 test.mp4` were
  never found; `lamp visibility.mp4` shows a webcam bubble (reference only). The busy-night bug
  found while recording on Nov 21 was fixed the same day (cbcd349).

---

## The cut (Dec 7, 58.5 s, 3840x2160, 60 fps)

Built in `captures/2026-12-07-video/` (gitignored, like every capture) with HyperFrames 0.9.106
(HTML rendered to video) and ffmpeg. Rebuild from that folder:

1. `python3 build/prerender.py` cuts every clip in `build/edl.json` from the source recordings:
   crop (no status bar, no recording pill, no Mod Tools bar), speed, 60 fps, and exactly twice
   its on-screen size, so the 4K render shows source pixels. The Android clip is debanded and
   sharpened (`cas`), frames repeated to 60 (no interpolation).
2. `.venv/bin/python build/music.py` makes the music bed and the mix (see Sound).
3. `python3 build/make.py` writes `index.html` and `compositions/` (sky, phones, captions, end).
4. `./node_modules/.bin/hyperframes check`, then
   `./node_modules/.bin/hyperframes render --fps 60 --resolution landscape-4k --quality delivery --crf 12 --video-frame-format png --output renders/<name>.mp4`
   (about 9 minutes on the M2).

**Shots** (composition time; sources in `docs/CAPTURES.md`):

| Time | Beat and caption | Footage |
|---|---|---|
| 0.0-4.4 | Wordmark, "A daily light puzzle on Reddit." | T1 1:29.4-1:33.8, the lantern lifts off Hoar Shallows |
| 4.4-8.7 | PLAYS RIGHT IN THE POST | T1 0:12.9-0:16.0, the feed card and the tap (short frame: the Mod Tools bar above is left out); T1 0:16.7-0:17.9, the island opens |
| 8.7-15.8 | BEND THE LIGHT | T1 0:25.4-0:27.8 (place, turn), 0:38.8-0:40.6 (the light bends in), 1:05.6-1:08.5 (the prism splits) |
| 15.8-22.6 | LOCK IN, AND NIGHT FALLS | T1 1:13.3-1:15.3 (All lit), 1:23.9-1:28.7 (Lock in, nightfall, chimes) |
| 22.2-28.0 | ONE SKY, LIVE (two phones) | Run 12: Maulik's iPhone 1:07.2-1:13.0 and his brother's Android 0:24.1-0:29.9, in sync; Maulik's "D" lantern rises on the Android |
| 27.6-34.0 | HOW DID THEY LIGHT IT? | T1 1:57.4-1:59.2 (Tonight's board), T5 0:16.4-0:18.2 (See others' islands), 0:22.4-0:25.2 (u/SolariaHues' island lit) |
| 34.0-44.3 | BUILD YOUR OWN ISLAND | T7 0:27.8-0:57.0 at 9x (placing), 1:05.9-1:07.6 (Check), 1:12.0-1:19.6 at 4x (test solve), 1:38.8-1:40.8 (publish celebration), 1:45.8-1:47.3 (the post with its 3D card) |
| 44.3-49.5 | SUNDAY BELONGS TO THE PLAYERS | Run 12 0:09.4-0:12.2 (Sunday's feed card, Glade by u/SolariaHues), 1:38.4-1:40.8 (the thank-you comment, zoomed) |
| 49.5-53.1 | EVERY PAST ISLAND, ONE MAP | T1 2:32-2:41 at 2.5x |
| 52.8-56.0 | ON PHONE AND DESKTOP | T2 0:29.6-0:32.8 beside T1 1:37.6-1:40.8 (the same sky and card) |
| 55.6-58.5 | End card: wordmark, "A new island every night.", "Play now on r/lumen_game_dev" | |

Sped-up clips say so on the card ("Builder shown at 9x speed"). Left out on purpose: Maulik's
own Sunday result card ("0:53 · #1 tonight"), because the Android card in the two-phone shot
reads "1:07 · #1 tonight" for the same night; the all-time board (strangers); the shared-result
comment (says 1:07 beside the card's 1:08).

**Sound:** an original bed made by `build/music.py` from oscillators and noise (no samples, no
loops, nothing licensed), in C major, the key of the game's lantern chimes (C5 pentatonic,
`SOUND.chimeSteps`) and its 110 Hz night pad. Chords change on the cuts. The game's own sound
from the 1x clips sits on top (taps, All lit, Lock in, the night chimes, the publish
celebration), with the bed ducked 10 dB under chimes and 5 dB under taps. Mix at -14 LUFS
(YouTube's level), peaks held under -2.5 dBTP by a limiter (the renderer turns the whole mix
down when a peak passes its ceiling, which cost v1 0.9 dB). The lantern lift in the hook is silent in the recording; a soft
rising chime phrase in the game's scale plays there.

**YouTube** (Maulik uploads; public, not "made for kids"; the thumbnail is
`renders/youtube-thumbnail-1280x720.png`):

- Title: `Lumen: a daily light puzzle on Reddit (59-second demo)`
- Description:

  > Lumen is a daily 3D light puzzle that plays right inside a Reddit post. Every night brings a
  > new island: place mirrors and prisms to bend the light into every lantern, lock in one
  > ranked answer, and your lantern rises into a sky shared with everyone who played tonight.
  > Build your own island (an exact solver proves it can be lit), and the week's best-voted
  > island becomes everyone's Sunday island, credited to its maker.
  >
  > Play: https://www.reddit.com/r/lumen_game_dev/
  > App: https://developers.reddit.com/apps/lumen-game
  > Code: https://github.com/Maulik176/Lumen
  >
  > Built with Devvit Web, Three.js and TypeScript for Reddit's Game of the Day hackathon. All
  > footage is the live game on Reddit (iPhone, Android and desktop). Music made for this video.
