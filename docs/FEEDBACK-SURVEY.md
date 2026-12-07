# Developer Feedback Survey: draft answers (Mon Dec 7, 2026)

The survey enters Lumen for the Feedback Awards (5 x $200). It is optional, and separate from the
Devpost form. Maulik submits it from his own Google account; Claude only drafts the answers.

- Link (from the hackathon page, "What to submit"): https://forms.gle/dW45UgK6SctevE756
- Page 1 holds four questions. The later pages open only after page 1 is answered: paste them
  here and Claude drafts those too.
- Every fact below comes from `PLATFORM.md`, `docs/TESTS-TO-RUN.md` or the live logs. Nothing is
  made up. Change anything that doesn't match your own view: the score and the source are yours.

---

## 1. How likely are you to recommend Reddit's Developer Platform to another dev? (1-10, required)

**Your call.** My suggestion is **8**. The core worked: Three.js, realtime, snoovatars, flair, the
scheduler and media uploads all held up on a live subreddit since Nov 26. The points lost are the
rough edges in the next answer.

## 2. Why or why not?

> Devvit Web let a solo developer ship a live daily 3D game in two weeks: Three.js, Hono and Redis
> just worked, realtime reached a second phone in 0.2-0.4 s, snoovatars loaded as WebGL textures,
> flair and the scheduler did what the docs say, and media.upload took a data URL straight from a
> canvas. Lumen (r/lumen_game_dev) used all of them on real players.
>
> What cost us days, each with a fix we'd suggest:
> 1. **Playtest builds behave differently from published ones, silently.** runAs: 'USER' posts as
>    the app for everyone but the owner, and Journeys answer "not recorded for playtest". We found
>    both by testing. A banner in the docs, or a dev-only log line when the fallback happens,
>    would save every hackathon team the same hunt.
> 2. **media.upload has an unwritten size limit.** A JPEG data URL of about 40,000 characters
>    failed with "unable to get media lease", while 10,000-22,000 went through. We now cap at
>    22,000 and send a smaller backup. Please document the limit, or return an error that names it.
> 3. **After a Reddit sign-out and back in, user actions fail** ("refresh token does not exist")
>    until the Reddit app is reopened. canRunAsUser exists but is experimental. A stable check,
>    and a documented message to show players, would help.
> 4. **Post scores can come back unreadable.** Our Sunday pick ranks players' islands by votes;
>    on Dec 5 some scores didn't come back, so we had to build retries. An upvote from a related
>    account also seemed not to count, which may be right but is invisible. A note on both would help anyone
>    building "the community chooses".
> 5. **No way to look at your own app's live data.** To read our own player counts we pasted a
>    script into the browser console inside the game's frame. A read-only Redis viewer (or
>    `devvit redis get`) in the CLI or on developers.reddit.com would be a big help.
> 6. **Small traps:** a realtime channel name with a hyphen throws synchronously and stops the
>    module; sessionStorage written in the feed view is gone in the expanded view on iOS; the
>    expanded view's size can't be chosen; the CLI login expires within hours; `devvit logs` keeps
>    about a week; a comment hit a 5-second rate limit once (RESOURCE_EXHAUSTED). Each is one line
>    in the docs.

## 3. If we ran another Hackathon, what would you like the category to be? (required)

**Your call.** My suggestion:

> **Player-made content:** games where players build the levels, puzzles or maps for each other,
> and the subreddit plays, votes on and remixes them. That is the most Reddit-native thing a game
> can do, and it would push the platform's posting, voting and moderation tools further than any
> other theme.

Other options, if you prefer: realtime multiplayer for one subreddit at a time, or games built
around comments.

## 4. How did you hear about the hackathon? (required)

**Only you know this.** Options: Dev Post; The Devvit community; developers.reddit.com; A post on
reddit; Via a private message; From a notification in my Reddit feed; Other.
