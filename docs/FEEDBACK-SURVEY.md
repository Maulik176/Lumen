# Developer Feedback Survey: draft answers (rewritten Mon Dec 7, 2026)

**SUBMITTED Mon Dec 7 evening by Maulik.** Proof: Google Forms' "Your response has been recorded"
screen, `captures/2026-12-07-submission/feedback-survey-recorded.png` (local, gitignored).

The survey enters Lumen for the Feedback Awards (5 x $200). It is optional, and separate from the
Devpost form. Maulik submits it from his own Google account; Claude only drafts the answers.

- Link (from the hackathon page, "What to submit"): https://forms.gle/dW45UgK6SctevE756
- Every fact comes from `PLATFORM.md`, `docs/TESTS-TO-RUN.md` or the live logs. Change anything
  that doesn't match your own view: the scores are yours.
- **Rewritten Dec 7 evening (Maulik: the first drafts read as AI, repetitive).** Now each page
  covers different problems, nothing is said twice, and the answers read like a person typing:
  plain sentences, no bold, no "problem + fix" pattern on every line, one short list in the whole
  survey (page 3). Edit freely in your own words: anything that sounds more like you is better.

Where each problem is now, so nothing repeats:

| Page | Covers |
|---|---|
| 1 Why 8 | What worked; playtest vs published; the upload size limit; no way to see your own data |
| 2 Developer experience | No local runtime; testing a daily schedule; playtest uploading on every save; CLI login |
| 3 Documentation | Undocumented limits (channel names, expanded view, sessionStorage, cron, Journeys); docs blocked to AI tools |
| 4 Community and support | The r/Devvit feedback request; known-issues list (the sign-out error) |

---

## Page 1

### How likely are you to recommend Reddit's Developer Platform to another dev? (1-10)

**8** (Maulik, Dec 7).

### Why or why not?

> I built a full 3D game that runs inside a Reddit post, on my own, in about two weeks, and most
> of the platform did what it said it would. Three.js, Hono and Redis worked out of the box. The
> moment that sold me was locking in on one phone and seeing my lantern turn up on a second phone
> a fraction of a second later.
>
> It's an 8 and not higher because the things that cost me the most time weren't written down
> anywhere. Playtest builds behave differently from published ones without telling you: runAs:
> 'USER' quietly posts as the app for everyone except the owner, and Journeys just aren't
> recorded. I only found both by testing. Media uploads have a size limit nobody mentions. A
> picture of about 40,000 characters failed with "unable to get media lease" and I worked out
> what fits by trial and error. And there's no way to look at your own app's data. To check how
> many people had played I ended up pasting a script into the browser console inside my game's
> iframe.

### If we ran another Hackathon, what would you like the category to be?

Live together (Maulik, Dec 7). Paste:

> Live together: apps for the moments when a whole subreddit is online at once, like a match
> thread, a finale, a launch or an AMA, where everyone does something in the same few seconds and
> sees everyone else doing it. Reddit already has the crowd in the room for those, and realtime is
> fast enough (under half a second phone to phone in my game). I'd love to see what people build.

### How did you hear about the hackathon?

**A post on reddit** (Maulik, Dec 7).

---

## Page 2: Developer Experience

### How satisfied are you with the developer experience? (1-5)

**4** (Maulik, Dec 7).

### Why did you choose this rating?

> Getting from code to a real post is quick, and the three.js template had me running in about an
> hour. What I missed most was a way to run things locally. Redis, realtime, the scheduler and the
> Reddit API only exist on Reddit, so I wrote my own in-memory stand-in for them just to run my
> server on my laptop and test it with fake crowds.
>
> Daily games have it worse because cron only fires on real time. To see tomorrow's island
> I built my own dev clock and some mod menu items that post it now. A "run this job now" button
> in playtest would help anyone making a daily game.
>
> Playtest also uploads on every save, and early on one upload went out in the middle of a Vite
> rebuild, so the post was missing its feed page. I now build to a separate folder and only copy
> over a build that passes a check. Smaller thing: the CLI login expiring every few hours.

---

## Page 3: Documentation

### How satisfied are you with the devvit documentation? (1-5)

**Your call.** Suggested: **3**.

### Why did you choose this rating?

> Getting started was easy. The quickstart and the template were enough, and searching the
> devvit-docs repo on GitHub was often quicker than the site. Where I struggled was limits and
> edge cases, which I mostly found by testing on Reddit:
>
> - realtime channel names can't have a hyphen (it throws synchronously and stops the module)
> - the expanded view isn't full screen (Reddit's bars take about 230 px of a 932 px phone) and
>   I can't pick its size
> - sessionStorage set in the feed view is gone in the expanded view on iOS
> - cron can skip a run (one in ten in my test), so a daily game has to catch up by itself
> - journeyInteraction needs actionDetails even when it's empty, and the telemetry router only
>   comes for Express, so on Hono I wrote my own routes
>
> One page of limits and gotchas would cover most of it. Also, the docs site blocks AI coding
> assistants, and a lot of people code with one now. An llms.txt would fix that.

---

## Page 4: Community and Tech Support

### How satisfied are you with support in our communities? (1-5)

**Your call.** Suggested: **4**.

### Why did you choose this rating?

> The Create Feedback Request tool on r/Devvit was the best part. I posted Lumen with it on launch
> day and other developers were playing within a day or two. One of them found a real bug (after
> a player-made island there was no way back to the menu without leaving the post) and I fixed it
> the next day. Another, u/SolariaHues, kept coming back, built five islands and made the first
> Sunday island chosen by players' votes.
>
> What I'd add is a public list of known platform issues. After signing out of Reddit and back in,
> sharing failed with "refresh token does not exist" until the Reddit app was reopened, and I
> couldn't tell whether it was my code or a known bug.

Maulik, Dec 7: never asked Discord or r/Devvit for help, so the answer stays as it is.

Facts: the feedback request (Nov 26, `docs/PROMO.md`); the missing way back, reported Nov 28 and
built Nov 29 (`docs/TESTS-TO-RUN.md`, "Nov 28, P1" and "Nov 29, decided by Maulik and built");
u/SolariaHues' five islands and Glade, Sunday #13 (`docs/DEVPOST.md` section 9); the sign-out error
(`PLATFORM.md` line 77, `CLAUDE.md` "Fix after the test session" item 3).
