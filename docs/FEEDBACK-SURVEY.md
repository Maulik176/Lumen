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

**8** (Maulik, Dec 7: kept the suggestion). The core worked: Three.js, realtime, snoovatars,
flair, the scheduler and media uploads all held up on a live subreddit since Nov 26. The points
lost are the rough edges in the next answer.

## 2. Why or why not?

> Devvit Web let me, building alone, ship a live daily 3D game in two weeks: Three.js, Hono and Redis
> just worked, realtime reached a second phone in 0.2-0.4 s, snoovatars loaded as WebGL textures,
> flair and the scheduler did what the docs say, and media.upload took a data URL straight from a
> canvas. Lumen (r/lumen_game_dev) used all of them on real players.
>
> What cost me days, each with a fix I'd suggest:
> 1. **Playtest builds behave differently from published ones, silently.** runAs: 'USER' posts as
>    the app for everyone but the owner, and Journeys answer "not recorded for playtest". I found
>    both by testing. A banner in the docs, or a dev-only log line when the fallback happens,
>    would save every hackathon team the same hunt.
> 2. **media.upload has an unwritten size limit.** A JPEG data URL of about 40,000 characters
>    failed with "unable to get media lease", while 10,000-22,000 went through. I now cap at
>    22,000 and send a smaller backup. Please document the limit, or return an error that names it.
> 3. **After a Reddit sign-out and back in, user actions fail** ("refresh token does not exist")
>    until the Reddit app is reopened. canRunAsUser exists but is experimental. A stable check,
>    and a documented message to show players, would help.
> 4. **Post scores can come back unreadable.** Lumen's Sunday pick ranks players' islands by votes;
>    on Dec 5 some scores didn't come back, so I had to build retries. An upvote from a related
>    account also seemed not to count, which may be right but is invisible. A note on both would help anyone
>    building "the community chooses".
> 5. **No way to look at your own app's live data.** To read my own player counts I pasted a
>    script into the browser console inside the game's frame. A read-only Redis viewer (or
>    `devvit redis get`) in the CLI or on developers.reddit.com would be a big help.
> 6. **Small traps:** a realtime channel name with a hyphen throws synchronously and stops the
>    module; sessionStorage written in the feed view is gone in the expanded view on iOS; the
>    expanded view's size can't be chosen; the CLI login expires within hours; `devvit logs` keeps
>    about a week; a comment hit a 5-second rate limit once (RESOURCE_EXHAUSTED). Each is one line
>    in the docs.

## 3. If we ran another Hackathon, what would you like the category to be? (required)

Maulik (Dec 7): "something reddit hasn't done already". Player-made content is out: last winter's
Daily Games hackathon already had a "Best Use of User Contributions" prize. Three that, as far as
the hackathon pages read so far show, Reddit hasn't run yet. Pick one, or write your own:

**A. Live together: chosen (Maulik, Dec 7).** Paste this:

> Live together: apps for the moments a whole subreddit shares at once, like a match thread, a
> finale, a launch or an AMA. Everyone in the thread acts in the same few seconds and sees each
> other do it, using realtime. Reddit is where people gather when something happens; no other
> platform has the crowd already in the room. I built Lumen's shared sky on realtime and it
> reached a second phone in under half a second, so the platform is ready for it.

**B. Subreddit vs subreddit:**

> Subreddit vs subreddit: apps where communities play, build or compete against each other, not
> just within themselves. Today an app's data lives inside one install, so this would also push
> Devvit to support shared state across subreddits.

**C. Welcome the newcomer:**

> Welcome the newcomer: apps that help a subreddit greet, teach and keep its new members, like a
> playable rules tour, a first-week quest or a buddy system. Every community needs one, and
> moderators would install it.

## 4. How did you hear about the hackathon? (required)

**A post on reddit** (Maulik, Dec 7: "I heard about it from a subreddit itself").

---

## Page 2: Developer Experience

### How satisfied are you with the developer experience? (1-5, required)

**4** (Maulik's choice, Dec 7).

### Why did you choose this rating?

Page 1 covered what the platform can do; this answer is about the day-to-day tooling.

> Four, because the loop from code to a live post is short and the template got me running in
> an hour. One point lost to tooling I had to build myself:
> 1. **No local runtime.** Redis, realtime, the scheduler and the Reddit API only exist on Reddit,
>    so I wrote my own in-memory stand-in to run the server code locally and test with fake
>    crowds. An official local emulator (or mocks in the SDK) would save every developer that work.
> 2. **No way to test a daily game's calendar.** Cron jobs fire only on real time, so I built my
>    own dev clock and mod-menu triggers to post "tomorrow" today. A "run this scheduled job now"
>    button, or a simulated date for a playtest install, would help every daily game.
> 3. **Playtest uploads on every file change.** Vite empties its output folder while rebuilding,
>    and one upload went out without a page. I now build to a staging folder and copy only a
>    checked build. An upload-on-command mode, or an upload that refuses a missing entry page,
>    would prevent it.
> 4. **The CLI login expires within hours**, and the docs site refuses automated readers, so AI
>    coding assistants can't read it (the devvit-docs repo on GitHub worked). An llms.txt or a
>    docs bundle would help.

## Page 3: Documentation

### How satisfied are you with the devvit documentation? (1-5, required)

**Your call.** My suggestion: **3**. The docs got Lumen started fast, but many limits were only
found by testing on Reddit.

### Why did you choose this rating?

> Three. The quickstart and the three.js template had me running in an hour, and the
> devvit-docs repo on GitHub is easy to search. But most of what cost me time was undocumented,
> and I learned it by testing on Reddit. Each would be one line in the docs:
> 1. Realtime channel names accept only letters, digits and underscores; a hyphen throws
>    synchronously and stops the module.
> 2. Cron is not exactly-once: in ten one-minute firings one was skipped. A daily game has to
>    catch up on its own.
> 3. The expanded view is not full screen (Reddit's bars take about 230 px of a 932 px phone),
>    and requestExpandedMode accepts only a title, so the app can't choose its size.
> 4. sessionStorage written in the feed view is gone in the expanded view on iOS; localStorage
>    carries.
> 5. Limits with no numbers: media.upload's size, the comment rate limit (RESOURCE_EXHAUSTED,
>    5 seconds).
> 6. Journeys: journeyInteraction needs actionDetails even when empty, and the ready-made
>    telemetry router is Express only, so a Hono app writes its own routes.
> 7. What changes in a playtest build: runAs: 'USER' posts as the app, and Journeys are not
>    recorded.
> A "Limits and gotchas" page with these would save every new developer a week.
