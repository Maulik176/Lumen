# Tests still to run on Reddit

Everything built but never seen working on Reddit, as of Nov 17 (v0.0.1.66 on r/lumen_game_dev).
Tick a line when it passes; write anything odd into `PLATFORM.md` and tell Claude, who fixes it
test-first. "Second account" means a friend's account that is **not** a moderator: that is how a
judge sees Lumen.

**Already seen working** (so not listed below): feed card, tutorial, rule cards, resume, "?" How to
play, flair, tonight's board, ranked Lock in with rank, streak and "You" lantern, desktop wide
layout, Share by Maulik on iPhone and on desktop, "Shared · View comment", other players'
lanterns in the sky (three accounts on Lumen #8), "Dev: set today".

## 1. Before judging, or the demo can break

| # | Test | How | Who |
| --- | --- | --- | --- |
| 1 | **Share as a judge** | **Done Nov 17:** friends' replies came from `lumen-game` with no name. Fixed: the line now starts "u/name". Re-check after the next upload: a friend's share shows their name in the text | Friend |
| 2 | **The game as a stranger** | Signed out, then a second account, on a fresh day: feed card, tutorial, play, Lock in, See others' islands | Maulik + friend |
| 3 | **See others' islands, full** | All three lock in on a day none of you has played ("Dev: set today"): names, pictures, tap one to see it lit, "All islands", "Back" | Maulik + friends |
| 4 | **Live sky between two phones** | Same post open on two phones; one locks in: their lantern appears in the other's sky within a couple of seconds, and the "u/name just lit…" line shows while playing | Two phones |
| 5 | **Day rollover by itself** | Leave the subreddit alone over 00:00 UTC (5:30 am IST): exactly one new post, yesterday's says "Practice" and leads to tonight's | Maulik, next morning |
| 6 | **Install on r/LumenGame** | Create it (public, Gaming), `npx devvit install r/LumenGame lumen-game`: does an unreviewed app install? Today's post appears? | Maulik |
| 7 | **The link judges will get** | Open it signed out on a phone and a laptop as if you knew nothing: does the first screen make sense? | Maulik |
| 8 | **Android** | Play one island start to finish in the Reddit app: smooth? sky lanterns visible (the Nov 16 fix)? | Android owner |
| 9 | **App listing page** | Open developers.reddit.com/apps/lumen-game signed out: does it load, with the new icon? | Maulik |

## 1b. Strangers playing (the strongest evidence; Nov 17 review)

Watch, don't coach. Note the first independent move, any request for help, whether they finish,
and whether they can say what the night sky is. Then ask them to come back another day and see
whether they do (saying they will is not the same).

| # | Test | Who |
| --- | --- | --- |
| S1 | A friend who has never seen Lumen, on their own phone, from a direct post link: tutorial, "Your turn", tonight's island, Lock in, See others' islands, Share | Friend |
| S2 | On "Your turn", ask them to put both mirrors somewhere wrong first: do they find "Start again" or tap a mirror to lift it, without help? | Friend |
| S3 | A newcomer on a Saturday: four rule cards in a row. Once playing, ask what the stone mirror and the water do. Do they remember? (A question to answer, not a reason to redesign) | Friend |
| S4 | Finger accuracy on the densest Saturday board on a small phone: can they hit the tile they mean, first time? | Friend |
| S5 | Does anyone come back the next day without being reminded? | Maulik |

## 1c. Island Builder, phase 1 (Nov 19)

| # | Test | How |
| --- | --- | --- |
| B1 | The tutorial makes a first island | Lock in today's island, tap **Build an island**: pick a world, place a sun, turn it, place a lantern, Next, a rock or tree, spare mirrors, Check, then light it yourself in 3D. Night falls and the Builder comes back saying you lit it |
| B2 | Taps on an 8x8 board | Island → Size 8: can you hit the tile you mean, every time, with a thumb? |
| B3 | Refusals read well | One mirror lights it ("too easy"), no lantern, a lantern already lit, too many suns |
| B4 | The draft comes back | Build half an island, close the Builder, reopen: it's all there |
| B5 | From the map | Explore past islands → **Build an island** opens it; closing returns |
| B6 | How long a hard check takes on Reddit | Build a big open 8x8 with 3 suns and 6 coloured lanterns, Check, then tell Claude; it reads the time from the server log |
| B7 | Nov 19 fixes: the last edit and the finished work survive | Place a piece and close the Builder at once, reopen: the piece is there. Check and test an island, close, reopen: still "Lit by you" |
| B8 | Nov 19 fixes: names and lines | Name it "Maulik's Hollow" (phone keyboard): accepted. Type `<`: brown underline and the rule line at once. Every hint line fits one row |
| B9 | Nov 19 fixes: panel and map | The Island panel is solid (no lanterns through it); the map's Build button is a clear paper button and the last island scrolls above it |

Claude ran the full A1–H6 list on the iPhone on Nov 19 (results at the end of `BUILDER_PLAN.md`,
captures in `docs/CAPTURES.md`). Still Maulik's: Skip on a fresh account, thumb taps on 8x8,
Reduce Motion highlights, sound, a second device, signed out, desktop, Android.

## 1d. Island Builder, phase 2: publishing and community islands (Nov 20)

| # | Test | How |
| --- | --- | --- |
| C1 | Publish your island | Check, test and light an island; tap Publish: the panel shows its picture, name, par, label and "Posts to r/lumen_game_dev as an island by u/you"; one tap; the lanterns ring, "Your island is up.", the new post opens |
| C2 | No double posts | Tap Publish twice quickly: one post |
| C3 | The daily limit | Publish a fourth island the same UTC day: "Three islands a day. Publish this one tomorrow." |
| C4 | A friend publishes | Their post comes from u/lumen-game (a playtest build), but the title says "Island by u/friend · Name" and the card and game name them |
| C5 | Feed card | Opens in under a second: world picture, outline, "Island by u/name" with their snoovatar (or initial), "Par 2 · Gentle · 1 lantern", then "N players lit it" |
| C6 | A friend plays your island | They Lock in; their lantern rises; if you have the post open you see "u/friend just lit {island}" |
| C7 | Boards | "This island's board" (no tabs); See others' islands: "Creator's board" first, then theirs; identical boards show "N players" |
| C8 | Share | On a community post, Share replies under its pinned "Results for {island} by u/name" comment, naming the island and maker |
| C9 | Your islands | Island panel → Your islands: each island with date, plays and par hits; tap opens its post |
| C10 | Taken down | Remove an island post as a mod: the card and game say "This island was taken down."; Your islands dims it. Approve it again: it is back |
| C11 | Switch off | `COMMUNITY.enabled` false, upload, reopen: no Build an island anywhere; island posts say "This island is resting." |
| C12 | Reduce Motion | The publish celebration is one soft glow, no rings |

**Nov 20 run (Maulik's C1–C12 video):** C1, C2, C3, C5, C7, C8, C9, C10 passed; C4 and C6 wait for a
friend; C11 skipped (the Builder stays on); C12 found the celebration too faint (fixed below).
C5 note: the card's big picture is still the world's stock art; the island's own picture is the
first Phase 4 item (`BUILDER_PLAN.md`, Phase 4 queue).

| # | Re-check after the Nov 20 fixes | How |
| --- | --- | --- |
| C13 | Ghost hand only in the tutorial | Dev reset, skip the tutorial: no hand on the real island |
| C14 | Taps on rocks and water | Tap the middle of a rock or water tile: nothing is placed (a tap right on the border of a usable tile still lands there) |
| C15 | Builder lines | After Check in the tutorial: "Par 4 · Gentle. Light it yourself"; after your test: "Lit with 4 (par 4) · Gentle. Ready to publish." |
| C16 | Publish celebration | Reduce Motion off: night falls on the board, lanterns bloom with chimes, light rises, a small lantern lifts away, then the post opens (about 3 s). On: night and blooms only |
| C17 | "You" label | After Lock in, scroll up and down over the sky: "You" stays just above your lantern |
| C18 | See others' islands | You appear once, as "Your island", not again as u/name |
| C19 | Desktop cursor | Buttons show the hand cursor |
| C20 | Other players' lanterns on a quiet night (Nov 20 "lamp visibility") | With a friend's Lock in on the same island, after yours: their lantern is clearly visible (about half the size of yours) in Mobile, Desktop and Fullscreen on desktop Reddit and on the phone, drifting slowly, never hidden behind the card or the title bar |

## 1e. Everyone accounted for (Nov 20 evening fix): from Maulik's account and u/mohak2605's

The fix for the missing u/VisibleSalamander536 on Blossom Island #3. Lists kept by the old
version are worked out again on first open (`others:v2`), so the existing post shows the fix.

| # | Check | Who |
| --- | --- | --- |
| R1 | Blossom Island #3, See others' islands: "Your island · 4 pieces · 0:12 · same as u/VisibleSalamander536" if the stranger placed your board (otherwise their own row), then Creator's board and u/mohak2605. Count the players on the board (3): each is on the list by name, inside "same as", or inside "N players" | Maulik |
| R2 | The same post from u/mohak2605's account: Creator's board, his own island (0:36), then the others; nobody missing, nobody twice | mohak2605 |
| R3 | Today's daily post: both lock in with exactly the same pieces (e.g. the par answer). Each sees "same as u/the-other" on their own row, and no row of the other's | Both |
| R4 | The feed card and result card's "#N": after someone faster locks in, it matches the board (it used to keep the place at Lock in) | Both |

**Nov 20, on v0.0.1.92:** R1 and R2 passed (Maulik and u/mohak2605 on Blossom Island #3). R3 and
R4 wait for the Nov 21 daily post.

## 1f. Phase 3: the Sunday pick (built Nov 21, `PHASE3_PLAN.md`)

Set up with a second and third account (and the dev clock); D1 **must pass before launch on
Nov 24**: it decides whether `PINS.enabled` stays on. D11 and D12 are the real first pick.

| # | Check |
| --- | --- |
| D1 | **Before launch.** Pin How to play by hand. "Dev: set today" to the next day, "Post today's Lumen": the new post is pinned on top, the previous daily unpinned, How to play still pinned. If How to play was unpinned, set `PINS.top` false and try again; if pins misbehave either way, `PINS.enabled` false |
| D2 | Mod menu on an island post: "Lumen: exclude from Sunday pick" ("Excluded from the Sunday pick."), then "Lumen: include in Sunday pick again" ("In the running again."); on a daily post: "This is not a community island." |
| D3 | Three islands from three accounts, different upvotes; "Dev: who would win Sunday now" names the one with the most votes (par 3 to 5 only) |
| D4 | "Dev: set today" to Saturday (day 5), "Dev: run Sunday pick now": the comment "Chosen as Sunday's island… Well built, u/name." on the winning post (the maker gets a notification), their flair gains "Islandwright" |
| D5 | "Dev: set today" to Sunday (day 6), "Post today's Lumen": title "Lumen #6 · Name · Sunday · Island by u/name", feed card kicker "Lumen #6 · Island by u/name" with the snoovatar, the maker's world, pinned |
| D6 | A second account plays it ranked: top bar "Name · by u/name", result card "Island by u/name, chosen by the community", streak and medal as usual, flair updates. The maker plays too: "Your island", "Chosen by the community for Sunday", "Your own island: not ranked", "Your streak goes on", not on the board; "Maker's board" first in See others' islands |
| D7 | The results comment names the island and maker, with a link to the original post |
| D8 | Archipelago (from Monday's post): Nights shows "by u/name" under Sunday; Community shows the pick card, This week and Earlier; tapping a row opens its post |
| D9 | Remove the winner as a mod before Sunday's post: the pick runs again ("Dev: who would win" shows the next one) and the old comment is gone; after Sunday's post nothing changes |
| D10 | No island with 2 votes: the pick says generated ("Dev: run Sunday pick now"); Sunday is the generated island |
| D11 | **Real run:** Sat Nov 28 20:00 UTC (Sun 01:30 IST): the pick happens by itself (`npx devvit logs lumen_game_dev lumen-game`: "Sunday pick for day 6") and the comment appears |
| D12 | **Real rollover:** Sun Nov 29 00:00 UTC (05:30 IST): Lumen #6 is the pick, pinned, credited |

**Nov 22, an unplanned real run (v0.0.1.96).** The dev clock was still at day 12 (a Saturday)
from earlier testing, so the real Saturday 20:00 UTC job ran the pick for day 13, a week early.
Server log: "Sunday pick for day 13: Blossom Island #3 by u/mohak2605 (score 2, par 3; 4 islands
considered; left out: 1 taken down, 2 below score 2)", then "Pinned day 13's post"; every
half-hourly run after: "its post exists, the pick stays as it is". On Maulik's laptop: "Lumen #13
· Blossom Island #3 · Sunday · Island by u/mohak2605" in Community highlights, feed card credit,
Maulik ranked #1. So D11's and D12's code path ran unattended and passed (cron, rules, log,
freeze, post, pin, credit). The Nov 28/29 checks stay.

Checked on the laptop, Nov 22 (Maulik's screenshots):
- **D7 pass:** #13's stickied results comment: "Tonight's results: 1 player lit Blossom Island #3.
  Share yours below 👇 / Island by u/mohak2605, chosen by the community: <link to his post>".
- **D1, first half pass:** #13 carries the pin mark, #12 (Hush Meeting) none: the app unpinned
  the previous daily by itself. How to play beside it is still untested (no such post yet).
- Pending: the app's comment on Blossom Island #3's own post; whether u/mohak2605 has a Reddit
  avatar (the card's credit chip shows the "M" seal, which is right only if he has none).
- **P2 found:** a past night's post says "#1 tonight" (feed card `COPY.cardRank`, and the result
  card's `COPY.rankLine`) beside "See that night's sky" and "1 lit it on its night". Fix after
  the session: a past-night wording ("#1 that night"), and check every "tonight" string a past
  post can show.
- **D1, Nov 26 (launch day), laptop: fail, by Reddit's rules, not the app's.** How to play was
  added to highlights by hand (Lumen #17, pinned by the app that morning, left the highlights);
  after clean-up and "Post today's Lumen", Lumen #3 was pinned and How to play left. This
  subreddit keeps one pinned post at a time in practice. Decision: the app keeps pinning the
  daily post (`PINS` unchanged; today's island is what a visitor needs), and How to play goes in
  the sidebar; the game's own "How to play" stays on every card.
- Nov 23 05:31 IST: "Pinned day 14's post" (the clock was still 14 days ahead, so the daily job
  posted day 14; expected, cleared by the final clean-up).
- **P1 found, Nov 23 13:24 IST:** after Maulik was signed out of Reddit and signed back in,
  Share to comments failed three times ("Could not post…"). Server log: "Share failed: … failed
  to mint edge context … refresh token does not exist", then "user account t2_bmohxs5g …
  refresh token not found in cache". Reddit no longer held the token that lets the app act as
  him (`runAs: 'USER'`). Not the developer CLI (that was logged out as well, and only matters
  for uploads and logs). The Builder's Publish is safe: it falls back to posting as the app,
  with the maker credited. **Recovered:** after Maulik closed and reopened the Reddit app on
  his iPhone, Share posted; the laptop then showed "Shared · View comment". Lowered to **P2**:
  any player who signs out and back in may see "Could not post. Try again from the Reddit app."
  once. Proposed fix after the session: on this refusal, call the SDK's `canRunAsUser(event)`
  (`@devvit/client`, experimental; the app never calls it) and say "Reopen Reddit, then share
  again."

**P1 found by it:** "Dev: clean up this subreddit" deletes test picks (`cleanUpSundays`) but does
not undo their effects on other accounts: u/mohak2605 keeps `islandwright` 1 and the
"Islandwright" flair into launch (his first real Lock in rewrites his flair with it). Fix after
the session: clean-up undoes each stored pick (comment, island mark, Islandwright count, flair)
before deleting it, failing test first; then look for any other effect a test leaves on an
account that isn't the moderator's. **Do not run clean-up before the fix:** `sun:13` is the only
record of whom to undo.

Before launch: "Dev: clean up this subreddit" also clears test picks; afterwards open day 6
with "Dev: set today" and check it is the generated island again ("Two Suns").

## 1g. Phase 4 and the last build items (built Nov 26, `PHASE4_PLAN.md`)

| # | Check | Who |
| --- | --- | --- |
| E1 | Today's daily post in the feed: the card shows **this island** (unsolved, its own layout), not the shared stock picture; an older daily post shows its own island too | Maulik, iPhone + laptop |
| E2 | Publish an island from the Builder: the new post's card shows **a 3D picture of that island** within a few seconds (stock picture first is fine). Server log: no "Publish picture failed" | Maulik |
| E3 | An older post (yesterday's): "#1 that night", the board says "That night's board", the results comment says "Results: …" (after its next refresh) | Maulik |
| E4 | Share to comments on a ranked result: a Reddit permission prompt may appear once (allow it); the reply posts | Maulik, brother |
| E5 | Result card: your snoovatar beside the medal | Maulik |
| E6 | A 9x9 Saturday island on the phone: taps land where meant; the island is a little flatter and larger than before | Maulik |
| E7 | Atmosphere: petals on a blossom day, snow on a snow day, fireflies on a moss island at dusk (play slowly for 2 minutes), stars breathing at night; with Reduce Motion on, nothing drifts. Now and then a soft breath of wind while playing (sound on) | Maulik |
| E8 | Trailer (mod menu "Play the Lumen trailer (once)"): after the title, the map of nights fades in, glides down, and the title returns over it | Maulik, laptop |

**Nov 26, v0.0.1.102, Maulik's iPhone:** **E1 pass** (Lumen #3 Dew Ford's card shows its own
island). **E2 pass, but the picture was soft:** "Maulik's Hollow" posted with its 3D picture;
cause: with the game running underneath, the off-screen render saw slow frames and lowered its
own resolution to 1.25x, so the picture came out about 675 px wide and was stretched. Fixed
after: drawn at a fixed 2x (2160x960) and scaled down to 1080x480, JPEG 0.86 (re-check E2 on
the next build). **E4 pass:** Reddit's own screen "Give lumen-game limited access … Create
posts as you / Post comments as you", once per player, on the Share tap; after Allow the reply
posted as u/Dry_Promotion2506. Deny now says "Not shared. Sharing posts the reply as you, so
Reddit asks first." **E5 pass** (snoovatar beside Lamplighter). Results comment: "Results: 1
player lit Dew Ford, 1 hit par." Note: Maulik's Hollow is par 2, so it cannot be a Sunday
pick (par 3 to 5 only).

**Nov 27, P0 found by Maulik on v0.0.1.104:** u/SolariaHues published "Sunset"; its card showed
another island (the stock autumn picture), pushed left and cut, on phone and laptop. Three
causes, all fixed:
1. **Reddit refused the picture.** Server log: "Publish picture failed: … unable to get media
   lease for url: data:image/jpeg…" (desktop Chrome, a 1080x480 JPEG at 0.86, about 40 K
   characters, made after the Nov 26 "sharper picture" change and never uploaded to Reddit before
   shipping). What has worked: a 14 K WebP (Nov 20) and a ~25 K iPhone JPEG (Nov 26). Now the
   device sends WebP where it can make it, JPEG otherwise, each kept under 22 K characters
   (measured: WebP 16 K, JPEG 19-21 K), plus a 720x320 backup under 12 K; the server tries them
   in turn. The log line no longer holds the picture itself.
2. **The fallback showed another island.** A community island without a picture showed its
   world's stock picture (the hand-made hero island). Now a card always shows its own island:
   the uploaded picture, or, if none, the island drawn from its own rows (water, rocks, glowing
   suns, lanterns in their colours) on its world's sky. The stock picture is left only for an
   old post with no rows.
3. **The stock pictures were mis-framed.** Re-rendered Nov 26 with a rule card open (the
   stand-in keeps rules seen on the server since Nov 20, so the script's localStorage trick no
   longer closed it); on a wide view a card moves the island aside. Not looked at before commit.
   Now `scripts/card-stage.mjs` marks rules seen on the server, closes anything open, refuses to
   shoot with a card open, and measures the island: off centre, the render stops. All 95
   pictures re-rendered under that check.
Sunset (already posted, no picture) now shows its own island drawn from its rows.
**Re-check E2 on the next build: publish from the laptop (Chrome) and from the iPhone.**

**Nov 28, v0.0.1.106, laptop (Chrome): E2 pass.** Published "Prism Hollow" (7x7, par 4,
difficulty 77.8, Tricky; built from a layout checked with the server's own `checkIsland`). Log:
"Publish picture: form 1 of 2 (webp, 14303 chars) uploaded" on the first try; the card shows the
sharp 3D picture. Still to see on Reddit: a publish from the iPhone (the JPEG path).

**Nov 29, D11 and D12 on Reddit: pass (the system did what it was built to do).** The pick ran
by itself at 20:01 UTC Sat: "Sunday pick for day 6: generated island (3 islands considered; left
out: 2 par outside 3-5, 1 below score 2)". Maulik's Hollow (par 2) and Sunset (par 6, 2 votes)
are outside Sunday's par band; Prism Hollow (par 4) had only its maker's vote when the pick read
the scores. Lumen #6 "Two Suns" (the generated Sunday) was posted at 00:00 UTC and pinned
(05:31 IST). Note: Prism Hollow was published before this week's window opened (Sat 20:00 UTC),
so it is not in next Saturday's running either; next week needs islands published after
Nov 28 20:00 UTC.

**Nov 28, P1 from u/LadyVulcan (feedback post):** "After completing a community puzzle, I found it
impossible to get back to the main options without closing out of the game completely and
navigating to a different Reddit post." Cause: a community island's result card offers See
others' islands, Share, Tonight's Lumen (which leaves for another post) and Build an island, but
not Explore past islands (the map, with its Community view), unlike a daily island's card.
Proposed fix: add Explore past islands to that card. Device not known yet (Maulik asked).

**Nov 29, decided by Maulik and built:** (1) a quiet week's best island with its maker's vote
wins Sunday; par band 3 to 6; (2) every live island of the week is named, linked and thanked in
one comment on Sunday's post; (3) the pick logs each island's score as Reddit gave it; (4) a
community island's card has Explore past islands (u/LadyVulcan). Check on the next Sunday
(Dec 6): the pick's log lines, Sunday's island, and the thank-you comment.

**Nov 30, Maulik's walkthrough video (`captures/2026-11-30-phone-video/walkthrough-nov30.mp4`)
and new feedback:**
- **P1 (Maulik, asked to address): the sky bunches up.** With 4-5 players, the other lanterns
  hover in a small knot around the player's own at the top and overlap (one hides behind
  "You"), while the rest of the sky stays empty, on the phone and on desktop. Cause: the quiet
  sky rule (Nov 20) places them near the player's lantern. Proposed: spread them over the
  visible sky with a minimum gap (no overlaps), still clear of the result card.
- **P2: "#1 is missing" in See others' islands.** Maulik's list read #2 Your island ("same as
  u/LadyVulcan"), #3, #4. LadyVulcan is #1 with his exact board, folded into his row (Nov 20
  rule), so the ranks are right but nothing says who is first. Proposed: "same as u/LadyVulcan
  (#1)" when the first player in your group ranks above you.
- **P2 (u/SolariaHues): which way does each colour go from a prism?** The rule (SPEC, tested in
  every direction): white splits into red turning left, green straight on, blue turning right,
  as seen from the way the light travels; coloured light passes straight through. Nowhere in
  the game or How to play says so. Proposed: a one-time prism rule card with that line, and the
  line in How to play. Maulik's worry about two beams meeting a prism is covered by tests
  (`trace.test.ts`, prism section).
- u/SolariaHues also changed a sun's direction without knowing how: in the Builder, tapping a
  sun again turns it (answer in the reply).
- u/ZunkyDev (new feedback): intro teaches one thing per step, optional warm-up, tips when new
  pieces appear, Friday felt right, shapes on beams make it readable without colour, the
  lantern float-up. No bugs.

**Nov 30, the three fixes (built and checked locally, not yet uploaded):**
- **Sky (P1), commit 00e65d6.** On a quiet night (up to 6 others) the other lanterns take
  fixed, spaced columns (`SKY.spreadSides`, at least `spreadGap` apart, clear of "You") in a
  taller band; gentler sway; in the wide layout the sky is the part the card leaves uncovered.
  Tests in `skyspot.test.ts` ("a quiet night is spread out, never bunched") on phone, modal
  and desktop widths. Checked locally at 375x596, 360x640, 430x701, 1100x700: no overlaps,
  none behind the card, none clipped.
- **#1 (P2), commit 089fa3f.** "same as u/LadyVulcan (#1)": the server sends the named
  player's board place (`sameAsRank`). New invariant in the accounted suites: from every seat
  the board's #1 is on the list. Checked locally as the #2 seat of 8 at 430x701 and 360x460.
- **Prism (P2), commit ba9c6a0.** One-time prism card on islands with a prism to place (after
  the stone mirror and water cards, before the colour card). Also: the bottom bar's icons no
  longer show through any rule card on a phone. How to play line in `docs/LAUNCH.md` 5 and 6.

**After the upload, on the phone (Maulik):**
- **F1 sky:** open tonight's post after Lock in (or "See tonight's sky" on the feed card) with
  4-6 lanterns: no two touch, none hide behind "You" or the card. Same on the laptop.
- **F2 #1:** See others' islands on a night where your board equals the #1 player's: your row
  says "same as u/name (#1)".
- **F3 prism card:** the next island with a prism (most Wed-Sun nights) shows the prism card
  once, then never again; the bottom bar is hidden while a card is up and back after "Got it".
- **Edit the live How to play post and the sidebar** with the new prism line (LAUNCH.md 5, 6).

**Dec 3 (Maulik):** How to play post and sidebar edited with the prism line; replies to
u/SolariaHues and u/ZunkyDev posted. F1-F3 still open (they come with Recordings 1-2 in
`docs/VIDEO.md`).

**Dec 3, F1 (sky spread), v0.0.1.110, Maulik's recording (CAPTURES run 7):** desktop modal and
Fullscreen **pass** (4 lanterns, all apart, none behind the card). **Phone: fail, P2.** On
Maulik's Hollow (6 others) one small lantern sits against the side of "You" at 01:22, slides
behind its left edge at 01:40 and touches it again at 01:53. Root cause: "clear of You"
(`SKY.spreadClearOfYou` 0.24, tested on lantern centres in shares of the half-width) treats the
player's lantern as a point; on a portrait phone it is drawn about 0.37 of the half-width to each
side, and the other lanterns are drawn twice size (`quietSize`), so the inner columns (sides
±0.35 and ±0.25, the 3rd and 4th lanterns of a quiet night) touch it. The column gap (0.19) has
the same blind spot. The fix needs a test on drawn sizes, not centres. Maulik kept Sunday's
difficulty rule as it is (Dec 3: "Keep it"). Maulik's question "difficulty isn't shown on any card": it is, but only before
you play a community island ("Par 4 · Tricky · 3 lanterns", checked locally); once lit, the card
shows your result instead. Daily islands show weekday and par; the week's ramp (Monday gentle to
Saturday hard) is the difficulty, as How to play says. Not a bug.

**Dec 3, icons that say what they are (u/benjamelon-lol: "icons difficult to interpret without
already knowing what they represented"):** before, the top bar counted mirrors with a slash
(read as a pencil) and prisms with a triangle (red light's own shape, worn by the red lantern
just below); the four bottom buttons and the Builder's Undo, Redo and Clear were pictures with no
words, Reset and Rotate both circular arrows; the Builder's worlds were colour dots, and its
tools lost their words on short screens. Now: the mirror and prism counters are drawn as the
pieces stand on the island (a framed pane on two feet; the glass crystal splitting light into
red, green and blue), every bottom button and Builder action has its word under it (the
Builder tools' own layout), Rotate shows a tile with arrows turning round it, each world has its
name, and short screens keep every word. Bars stay 50 px, so the island loses no room. Guard: the
seat pass now fails if any control on the play screen or in the Builder has no words, at 430x701
and 360x460 (`scripts/seats.mjs`). Before/after: `captures/2026-12-03-icons/before-after.png`.
- **G1 (phone, after upload):** open tonight's island: the top bar shows the mirror and the
  prism crystal; the bottom bar reads Undo, Reset, Rotate, Sound; tap Sound twice: the word
  stays, the picture changes. Open Build an island: Undo, Redo, Clear and the world names show.

**Dec 4, signed-out play on real Reddit (v0.0.1.116), laptop, Chrome incognito: PASS**
(Maulik; recording in CAPTURES.md run 9). Lumen #11 Hoar Shallows, signed out: feed card,
first-visit tutorial, the Friday warm-up offer, three rule cards, play to "All lit · 5 pieces
(par 5)", Lock in, nightfall, "Lamplighter · Lit with 5. That is par! · Played for practice";
the Archipelago (Nights and Community); Build an island opens, and its Check asks to sign in, as
designed. No bugs. The claim "signed out, every island plays for practice; sign in to be ranked"
may be used in the README, the gallery and the Devpost text.
Observation (not a bug): a first-time visitor on a Thursday-Saturday island meets the tutorial,
the warm-up offer and up to three rule cards before tonight's island. A Monday island has none
of these after the tutorial, which is why the judges' example post is a Monday (Lumen #14).

**Dec 5, T6 take (Lumen #12), P0, fixed and live in v0.0.1.118:** on a quiet night (under 10 lanterns) last
night's lanterns are drawn faintly, and a player who had also played last night locked in
live: their lantern stayed faint, as last night's, in everyone else's sky (one set of names for
both nights in `skyfield.ts`; tests fed only new names). Now one lantern per player, tonight's
beats last night's (`skyDraw` in `shared/skyspot.ts`, tested both orders); the returning
player's bright lantern rises in a spread place while the faint copy fades over 1 s
(`SKY.retireSeconds`); a "u/name" tag rides a live arrival for 3 s (`SKY.arrivalTagMs`); every
name tag stays on screen (`tagSpot`, "u/Dry_" was cut); the in-play arrival lantern is 36 px,
92%, at 0.3 of the width with a warm glow, shown when the gap above the island is at least 76
px (measured: 87-92 px on a 430x701 phone, under 64 on small ones, which keep the line only).
Local proof: `captures/2026-12-05-skyfix/` (before: the arrival stays faint; after: bright rise,
fade, tag). Class audit: no other place merges two nights of players.
- **H1 (Sunday #13 re-take, both phones):** each brother has the post open when the other locks
  in: the other's lantern rises bright with "u/name" over it for 3 s, and no faint copy of them
  stays. While still playing, the small lit lantern rises beside the hint line, clear of the
  islets. Tap a lantern at the screen's edge: its name stays fully on screen.
  **Result Sun Dec 6 (iPhone + Android, #13 Glade): PASS on the sky fix, one new P2.** Maulik's
  faint #12 lantern (with his picture) faded as his live one rose; the "u/Dry_Promotion2506" tag
  stayed on screen. **P2:** his live lantern rose on his brother's phone with a "D" seal, not his
  snoovatar. Cause: the server's only source for a lantern's picture was the address the phone
  sent at Lock in; PLATFORM.md promised fallbacks (the stored picture, Reddit's lookup) that were
  never built, so a phone that sent none (or a refused shape) showed the letter to everyone. The
  path had never run live before: every earlier live arrival was an account with no snoovatar.
  **Fixed Dec 6** (`snoovatarFor` in `server/core/game.ts`, used at Lock in and at Builder
  publish): the phone's address, else the stored picture, else `reddit.getSnoovatarUrl` (capped at
  `SKY.snoovatarLookupMs`), else the seal; a refused address is logged by shape. Five tests replay
  the Dec 6 case. **Confirm after upload:** the server log shows "Snoovatar: none usable from
  u/...'s phone" or "Snoovatar address refused" on the next Lock in that hits it, and the other
  phone sees the picture.
- **E2 on the iPhone (the JPEG path), Sun Dec 6: FAIL, P1.** Maulik published Petal Crossing
  from the iPhone (T3b): the post went out, but its card has no 3D picture (it draws the island
  from its rows), and the server log said nothing about a picture. Cause, measured locally with
  WebP refused as iOS Safari does: the snapshot takes 4.8-5.6 s on a Mac, longer on an iPhone,
  and Publish waited only 4 s after the tap, then sent the island without a picture and without
  a word. Each WebP attempt also cost a large PNG encode on Safari, and the JPEG steps fitted
  Chrome's sizes with almost no room (11.9 K of 12 K). **Fixed Dec 6:** a 1x1 probe finds that
  the browser can't make WebP and only JPEGs are tried (`canMakeWebp`, `pictureForms` in
  `client/game/picture.ts`); lower quality steps (0.34, 0.26); if no form fits, the smallest
  picture made is sent, never nothing; Publish waits up to 12 s (`COMMUNITY.pictureWaitMs`); a
  publish with no picture logs why ("Publish picture: none from the device (not ready in time /
  the device made none / never started / N sent, none usable)"). Tests: `picture.test.ts`
  (3 failed before the fix), `community.test.ts` "says why". Petal Crossing keeps its drawn card
  (a post's data is written once). **Re-check after upload:** publish a new island from the
  iPhone; the card shows its 3D picture, and the log has "Publish picture: form 1 of N (jpeg, ...)
  uploaded". The button may say "Publishing…" a few seconds longer than before: that is the wait.
  **Re-check Sun Dec 6, v0.0.1.124, iPhone: PASS (server side).** Maulik published the video
  session's T7 island from the iPhone at 11:01 IST: "Publish picture: form 1 of 2 (jpeg, 21231
  chars) uploaded" (the JPEG path, first try, under the 22 K target). The card itself is seen in
  the T7 recording. Its name went out as "Orchad Dusk" (typed on the phone; a post title can't be
  edited).

## 2. Fixed in code, never confirmed on a phone

| # | Test | How |
| --- | --- | --- |
| 10 | Sound after the phone locks | Lock the iPhone mid-island, unlock, tap: a click must sound |
| 11 | Daytime sky speckle gone, clouds and mist back | Look at the sky before Lock in on iPhone |
| 12 | Sky lanterns smooth and sharp | Your own lantern rising, others' lanterns, no jagged edges |
| 13 | Slow ending on a phone | The 7-second rise and hover after Lock in, with Reduce Motion on and off |
| 14 | Frame rate | Does anything stutter on iPhone or Android? (No number available on Reddit: judge by eye) |
| 14b | Light readable on snow (Nov 17 fix) | A snow day: beams have a soft shaded edge, two suns side by side stay two suns, on a real phone in daylight |
| 14d | Quiet-night line (Nov 18) | On a night with under 10 lanterns, Lock in: while your lantern rises, "First lantern tonight. The faint ones are last night's." (or "N lanterns tonight…"). A brand-new account sees the sky line for 2 s first, then this one by itself |
| 14c | "Practice · Name" and "Back to islands" (Nov 17 fix) | Explore past islands, open one: the top bar says Practice, the arrow and the result card's button go back to the map |

## 3. Built, never opened on Reddit

| # | Test | How |
| --- | --- | --- |
| 15 | Explore past islands (the night map) | Result card → Explore past islands: map draws, tap an island, play it for practice, back to tonight |
| 16 | Warm-up offer | A new account opening a Thursday, Friday or Saturday island is offered an easier one first |
| 17 | Trailer mode | Mod menu → trailer, then open a post: "Tap to start trailer", it plays through to the title |
| 18 | Pinned results comment | The count updates within about a minute after each Lock in |
| 19 | Streak styles | "Dev: preview lantern styles": five styles in your sky; and a real 3-night streak changes your lantern |
| 20 | Flair for a friend | After a friend's ranked Lock in, their flair shows medal and streak |
| 21 | Snow and the other biomes on a phone | "Dev: set today" to a snow day: colours, sky, readable pieces |
| 22 | Logged-out Share and board | Signed out: no Share button, board and See others' islands behave |
| 23 | Short phone screen | A small phone (or the smallest window): nothing covers the island, lists scroll |
| 24 | Desktop small dialog | If Reddit opens the 375 px dialog instead of the wide one, the game still fits |

## 4. Can't be tested before a publish (not during the event)

- Journeys receipts: they stay "denied" for an unpublished app. Nothing for players to notice.

## 5. Not built yet

- Island Builder (O-14), approved, to build after Nov 18. It gets its own tests when built.
