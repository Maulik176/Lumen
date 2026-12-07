<p align="center">
  <img src="docs/media/hero.jpg" width="100%" alt="Lumen: a new island every night. Three phones show a lit island, a paper lantern rising into the night sky over it, and tonight's board.">
</p>

<h3 align="center">A daily 3D light puzzle that lives inside a Reddit post</h3>

<p align="center">
  Bend the light into every lantern, then send your own lantern up into a sky<br>
  shared with everyone who lit tonight's island.
</p>

<p align="center">
  <a href="https://www.reddit.com/r/lumen_game_dev/"><b>Play tonight's island on r/lumen_game_dev</b></a>
  &nbsp;·&nbsp; <a href="https://youtu.be/QFJajQA6c0c"><b>Watch the 1-minute film</b></a>
  &nbsp;·&nbsp; <a href="#how-to-play">How to play</a>
  &nbsp;·&nbsp; <a href="#build-your-own-island">Build an island</a>
  &nbsp;·&nbsp; <a href="#how-it-uses-reddit">How it uses Reddit</a>
  &nbsp;·&nbsp; <a href="#running-it">Run it locally</a>
</p>

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="docs/media/bend-the-light.webp" width="260" alt="A third tap turns a mirror into a prism, and white light splits into red, green and blue routes that reach three lanterns."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/night-falls.webp" width="260" alt="All lit, five pieces at par. Lock in: night falls, the lanterns bloom, and the player's own lantern lifts off into the sky."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/others.webp" width="260" alt="See others' islands: a list of tonight's boards with a small picture each; tapping one lights that player's island."></td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>Bend the light</b><br><sub>Tap to place a mirror, tap again to turn it. A third tap makes a prism.</sub></td>
    <td align="center" valign="top"><b>Lock in, and night falls</b><br><sub>Your lantern carries your snoovatar up into tonight's sky.</sub></td>
    <td align="center" valign="top"><b>See how others lit it</b><br><sub>Every board tonight, and each one lit on the real island.</sub></td>
  </tr>
</table>

<p align="center"><sub>Every screen on this page is the live game on Reddit, recorded in the Reddit app on an iPhone and in a desktop browser on Dec 4, 2026, with real players.</sub></p>

## At a glance

- **A new island every night**, from a gentle Monday to a demanding Saturday, across five worlds.
  Every island is checked by an exact solver: it can be lit, and its par is proven minimal.
- **One shared sky.** Everyone who lit tonight's island is a paper lantern above it, arriving
  live as they solve. Tap one to see who it is.
- **Players build the islands too.** Anyone who has played can build an island and post it.
  Every week the best-voted one becomes Sunday's island for everyone, credited to its maker.
- **Fair by design.** The server re-traces every answer with the same engine the game uses and
  keeps its own clock. The client never scores itself.
- **No setup.** Tap "Light the lanterns" on the post. Signed out, every island plays for
  practice; sign in to be ranked.

Lumen was made for Reddit's Game of the Day hackathon on Devvit Web. As the hackathon asks, it is
uploaded and playtested on [r/lumen_game_dev](https://www.reddit.com/r/lumen_game_dev/), not
published (app listing:
[developers.reddit.com/apps/lumen-game](https://developers.reddit.com/apps/lumen-game)).

## How to play

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="docs/media/feed-card.jpg" width="260" alt="The feed card in the Reddit app: Lumen #11, Hoar Shallows, Friday, Tricky, with a picture of tonight's island and a Light the lanterns button."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/all-lit.jpg" width="260" alt="Every lantern lit with five pieces, par five. Two buttons: Keep refining and Lock in."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/live-arrival.webp" width="260" alt="While playing, a line appears for three seconds: u/mohak2605 just lit Hoar Shallows."></td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>It starts in the feed</b><br><sub>Tonight's island, how hard it is, and how many lit it.</sub></td>
    <td align="center" valign="top"><b>All lit: lock in, or keep refining</b><br><sub>Par is the fewest pieces that can do it.</sub></td>
    <td align="center" valign="top"><b>You are not alone on the island</b><br><sub>Others light it while you play.</sub></td>
  </tr>
</table>

Each night's island has suns, which send out light, and paper lanterns, which want it.

- **Tap grass to place a mirror.** It turns the light by a quarter.
- **Tap it again to turn it** the other way. A third tap makes it a **prism**, which splits
  white light into red, green and blue (and can turn light too).
- **Colours matter.** A red lantern needs red light; a two-colour lantern needs both its colours
  at once. Each colour has its own shape on the light and the lantern (triangle, circle, square),
  so colour is never the only clue.
- **Stone mirrors are fixed**, and light crosses water, but nothing stands on it.
- When every lantern is lit you may **Lock in**, or **keep refining** to use fewer pieces.
  Par is the fewest pieces that can do it. Lock in once: that is your result for the night.

Lit at par earns **Lamplighter**, one over earns **Glow**, more earns **Spark**.

The first visit opens with four ten-second islands that show how the light behaves before any
words, the last of them with no help at all. The week runs from a gentle Monday to a demanding
Saturday; newcomers who arrive late in the week are offered an easier island to warm up on.

## What happens after you lock in

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="docs/media/your-lantern.jpg" width="260" alt="Night over the lit island. The player's lantern, labelled You, carries their snoovatar into a sky with other players' lanterns."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/tonights-board.jpg" width="260" alt="Tonight's board with snoovatars: u/Dry_Promotion2506 first with 5 pieces in 1:08, then u/mohak2605 and u/SolariaHues."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/archipelago.webp" width="260" alt="The result card, then the Archipelago: a night map of earlier islands, each with its medal."></td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>One sky, shared</b><br><sub>Everyone who lit tonight's island is up there.</sub></td>
    <td align="center" valign="top"><b>Tonight's board</b><br><sub>Fewest pieces, then fastest, timed by the server.</sub></td>
    <td align="center" valign="top"><b>The Archipelago</b><br><sub>Every earlier island on one map, to play for practice.</sub></td>
  </tr>
</table>

Night falls, the island's lanterns bloom one by one, and your own lantern lifts off, carrying
your snoovatar (or your initial), and rises into the night. Everyone who lit tonight's island is
up there with you as a small paper lantern, live, as they solve. Tap one to see who it is.

Then:

- **Tonight's board:** fewest pieces, then fastest, with snoovatars; and an all-time board of
  nights at par. Times are measured by the server, from when your island appeared.
- **See others' islands:** your own island and the night's top ten, each with a small picture of
  where that player put their pieces. Tap one to see it lit on the real island.
- **Share to comments** posts your result as your own reply under the post's results comment.
  Only ever on your tap.
- **The Archipelago:** a night map of every earlier island, glowing by how many lit it, with
  your medals. Tap one to play it for practice.
- **Streaks** with a one-day grace earn lantern styles at 3, 7, 14 and 30 nights, and a flair
  with your medal and streak.

## Build your own island

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="docs/media/builder-build.webp" width="260" alt="The Island Builder: placing a sun, lanterns, rocks and water on a flat grass board, shown sped up."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/builder-check.webp" width="260" alt="Check island: the server's solver answers Par 4, 3 mirrors and 1 prism, Tricky."></td>
    <td align="center" valign="top" width="33%"><img src="docs/media/builder-test.webp" width="260" alt="Testing the island in 3D: the maker places mirrors and a prism until every lantern is lit at par."></td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>Build</b><br><sub>Suns, lanterns, rocks, trees, water and stone mirrors (sped up).</sub></td>
    <td align="center" valign="top"><b>Check</b><br><sub>The same exact solver proves it can be lit and sets its par.</sub></td>
    <td align="center" valign="top"><b>Light it yourself</b><br><sub>In 3D, before it can be published.</sub></td>
  </tr>
</table>

After you lock in, **Build an island**: place suns, lanterns, rocks, trees, water and stone
mirrors on a flat board, name it, pick its world and size. **Check island** runs the same exact
solver as the daily islands on the server: it proves the island can be lit, sets its par and its
label, and refuses copies of a daily island. Then you must light it yourself in 3D before
**Publish** posts it as its own Reddit post, credited to you, with its own board, sky and
"See others' islands" (your own solve shown first as the creator's board).

<table>
  <tr>
    <td align="center" valign="top" width="50%"><img src="docs/media/builder-ready.jpg" width="300" alt="Lit with 4, par 4, Tricky. Ready to publish. The Publish button is lit."></td>
    <td align="center" valign="top" width="50%"><img src="docs/media/community.jpg" width="300" alt="The Archipelago's Community view: this week's islands by votes, each credited to its maker, and more islands, newest first."></td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>Publish</b><br><sub>Its own Reddit post, credited to its maker.</sub></td>
    <td align="center" valign="top"><b>The week's islands, by votes</b><br><sub>The best one becomes Sunday's island for everyone.</sub></td>
  </tr>
</table>

Every Saturday at 20:00 UTC the best-voted island of the week becomes **Sunday's island for
everyone**: posted as that day's Lumen, credited to its maker, who earns the **Islandwright**
title in their flair. The maker's own Sunday play is never ranked, but it keeps their streak.
The Archipelago's **Community** view shows Sunday's pick, this week's islands by votes, and
every earlier one.

## The feed card and the world

Each post's card shows its own island: daily islands are rendered from the real 3D scene,
unsolved; a published island's card shows the picture its maker's device took at Publish,
uploaded to Reddit's image host. The air over each world has its own life (fireflies at dusk,
petals, snow, drifting motes, falling leaves), the stars breathe at night, and a soft wind
passes now and then. With Reduce Motion on, nothing drifts.

On a laptop it plays in Reddit's post window or fullscreen, with a wide layout of its own:

<p align="center">
  <img src="docs/media/desktop.jpg" width="100%" alt="Lumen fullscreen in a desktop browser on Reddit: the night sky with the player's lantern and others, and the Lamplighter result card.">
</p>

## How it uses Reddit

| Feature | How Lumen uses it |
| --- | --- |
| Realtime | Other players' lanterns rise in your sky as they solve |
| Scheduler | One post every night at 00:00 UTC, with a catch-up task so a missed tick never skips a day |
| Comments | One stickied results comment per post, kept up to date; players' shares reply under it |
| Flair | Medal and streak, set after a ranked solve |
| Snoovatars | On your sky lantern, other players' lanterns and the board |
| Redis | Results, boards, streaks, unfinished boards (so you can come back to one), the sky |
| Journeys | Start, progress per lantern, interactions and a server-verified end; see `JOURNEY_MAP.md` |
| Posts as the player | A published island is the maker's own post and a share is their own reply (`runAs: 'USER'`); in this unpublished playtest build Reddit posts them from the app for everyone but the owner, so every line names the player |
| Media upload | A published island's 3D picture becomes its card picture on Reddit's image host |
| Votes and triggers | The Sunday pick reads the week's post scores; a removed or deleted island leaves the running at once |
| Pins | Each day's post is pinned and yesterday's unpinned |

The server re-checks every answer with the same engine the game uses, and keeps its own clock.
The client never scores itself.

## Daily content

Ninety islands are generated ahead of time and checked by an exact solver: every one is
solvable, its par is proven minimal, and it sits in its weekday's difficulty band. Five biomes
(moss, snow, blossom, dune, autumn) rotate weekly. `npm run report` prints the ramp.

On Sundays the island is the community's pick when one qualifies (par 3 to 6, the most votes; in a
quiet week with no island at 2 votes, the best island with its maker's vote), and every builder of
the week is thanked by name in a comment on Sunday's post;
otherwise the generated Sunday island.

## Running it

Node 22.12 or newer.

```bash
npm install
npm run debug        # local play screen with a stand-in server
```

Then open `http://localhost:5199/game.html?day=7` (`&calm=1` for reduced motion,
`&biome=snow` for another biome, `&perf=1` for frame rate and draw calls).

| Command | Does |
| --- | --- |
| `npm test` | All tests (engine, server rules, client logic) |
| `npm run test:types` / `npm run lint` | Type check and lint |
| `npm run release` | The only way to upload: runs `npm run checks`, uploads once, tags the release (`docs/LAUNCH.md`) |
| `npm run report` | Par and difficulty per weekday |
| `npm run checks` | Everything an upload needs: launch-scale nights (10, 150, 500 players), all tests, types, lint, build, the four-seat and Sunday passes in a real browser |
| `npm run hero` | Re-render the stock feed card pictures (needs `npm run debug` running) |
| `npm run day-cards` | Re-render every daily island's card picture (needs `npm run debug` running) |

`HANDOFF.md` has the full tool list and a tuning guide for `src/shared/config.ts`.
`PLATFORM.md` records what Devvit really allows, as tested.

## Built with

Devvit Web, Three.js, Hono, Vite, TypeScript and Vitest. Every sound is synthesised with
WebAudio; every model is built from primitives in code. The display font is
[Young Serif](https://github.com/noirblancrouge/YoungSerif) (The Young Serif Project Authors),
under the SIL Open Font License (`src/client/assets/fonts/young-serif-LICENSE.txt`).

## Licence

BSD-3-Clause (see `LICENSE`).
