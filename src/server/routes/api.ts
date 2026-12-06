import { Hono } from 'hono';
import { nowMs } from '../core/clock';
import { telemetry } from '@devvit/analytics/server/reddit';
import { context, realtime, reddit } from '@devvit/web/server';
import {
  readPostData,
  toCommunityPostData,
  toPublicIsland,
  toSundayPostData,
  type CommunityCredit,
  type CommunityResponse,
  type IslandResponse,
  type BoardResponse,
  type CardResponse,
  type OthersResponse,
  type LockInResponse,
  type Night,
  type PastResponse,
  type ShareResponse,
  toPostData,
  type SkyResponse,
} from '../../shared/api';
import { COPY, DEV, PAST } from '../../shared/config';
import type { PlayableIsland } from '../../shared/daily';
import { isRuleKind } from '../../shared/rules';
import { flairFor } from '../../shared/streak';
import { isCommunity, skyChannel } from '../../shared/community';
import { islandForDay, lastDay } from '../core/content';
import {
  creatorRow,
  creditOf,
  lookUpIsland,
  type IslandLookup,
} from '../core/community';
import { refreshResultsComment, resultsComment } from '../core/post';
import { communityShelf } from '../core/shelf';
import { islandOfDay } from '../core/sunday';
import { isJourneyId } from './journey';
import { commentUrl, shareText } from '../../shared/share';
import {
  currentDay,
  lockIn,
  markRuleSeen,
  markTutorialDone,
  pastIslands,
  playerState,
  claimShare,
  recordShare,
  releaseShare,
  readAllTime,
  readOthers,
  readLeaderboard,
  rankedOpen,
  readSky,
  recordStart,
  saveProgress,
  skyCount,
  type Effects,
  type Player,
} from '../core/game';
import { KEYS, redisStore as store } from '../core/store';

export const api = new Hono();

const MEDAL_NAME = {
  lamplighter: COPY.medalLamplighter,
  glow: COPY.medalGlow,
  spark: COPY.medalSpark,
} as const;

/** Who is asking, or null when logged out. */
export async function whoIsAsking(): Promise<Player> {
  const userId = context.userId;
  if (userId === undefined) return null;
  const username = await reddit.getCurrentUsername().catch(() => undefined);
  return username === undefined ? null : { userId, username };
}

function postDay(): number | undefined {
  return readPostData(context.postData)?.day;
}

/** The day this request is about: one asked for, else the post's own, else today. */
function requestedDay(explicit: unknown): number {
  if (
    typeof explicit === 'number' &&
    Number.isInteger(explicit) &&
    explicit >= 1
  )
    return explicit;
  return postDay() ?? currentDay(nowMs(), lastDay());
}

/**
 * Where a day stands today, and tonight's post when the day is not tonight's. A community island
 * is always open (it has no night), and tonight's daily post is offered beside it.
 */
async function nightOf(
  day: number
): Promise<{ night: Night; tonightPost: string | null }> {
  const today = currentDay(nowMs(), lastDay());
  if (day === today) return { night: 'tonight', tonightPost: null };
  const post = await store.get(KEYS.postForDay(today)).catch(() => undefined);
  return {
    night: isCommunity(day) ? 'tonight' : day < today ? 'past' : 'future',
    tonightPost: post ?? null,
  };
}

/** The island for a number: a daily day, or a community island while its post stands. */
function islandFor(day: number): Promise<IslandLookup> {
  return lookUpIsland(store, day).catch((): IslandLookup => ({
    ok: false,
    reason: 'not-found',
  }));
}

/** A daily Sunday picked from the community: its maker's credit (without their user id). */
function sundayCredit(found: IslandLookup): CommunityCredit | undefined {
  const winner = found.ok ? found.pick?.winner : undefined;
  if (winner === undefined || winner === null) return undefined;
  const { maker, makerAvatar, label, picture } = winner.credit;
  return { maker, makerAvatar, label, ...(picture ? { picture } : {}) };
}

async function body(request: {
  json: () => Promise<unknown>;
}): Promise<Record<string, unknown>> {
  const value: unknown = await request.json().catch(() => null);
  return typeof value === 'object' && value !== null ? { ...value } : {};
}

/** After a ranked solve: flair and the sky broadcast. Both are decoration and may fail quietly. */
const effects: Effects = {
  // Dec 6: the last fallback for a lantern's picture when the phone sent none.
  snoovatarOf: (username) => reddit.getSnoovatarUrl(username),
  async onRanked({ player, result, lantern, islandwright }) {
    await Promise.allSettled([
      realtime.send(skyChannel(result.day), lantern),
      // Flair tells the daily story (medal and streak); community islands leave it alone.
      context.subredditName === undefined || isCommunity(result.day)
        ? Promise.resolve()
        : reddit.setUserFlair({
            subredditName: context.subredditName,
            username: player.username,
            text: flairFor(
              MEDAL_NAME[result.medal],
              result.streak,
              islandwright
            ),
          }),
      context.postId === undefined
        ? Promise.resolve()
        : refreshResultsComment(context.postId, result.day),
    ]);
  },
};

api.get('/island', async (c) => {
  const fromQuery = Number(c.req.query('day'));
  const day = requestedDay(Number.isInteger(fromQuery) ? fromQuery : undefined);
  const found = await islandFor(day);
  if (!found.ok)
    return c.json<IslandResponse>({ ok: false, reason: found.reason }, 404);
  const { island, record } = found;
  const player = await whoIsAsking();
  const [me, count] = await Promise.all([
    playerState(store, player, day, island),
    skyCount(store, day),
  ]);
  const open =
    postDay() === day &&
    rankedOpen(day, nowMs(), lastDay(), undefined) &&
    me.result === null;
  // Trailer mode plays once for the moderator who armed it; the flag is used up here.
  let armed = false;
  if (player !== null) {
    armed = (await store.get(KEYS.trailer(player.userId))) !== undefined;
    if (armed) await store.del(KEYS.trailer(player.userId));
  }
  // Playtest subreddit only: the lantern-style preview a moderator turned on from the menu.
  const stylePreview =
    player !== null &&
    context.subredditName === DEV.resetSubreddit &&
    (await store
      .get(KEYS.stylePreview(player.userId))
      .catch(() => undefined)) !== undefined;
  return c.json<IslandResponse>({
    ok: true,
    island: toPublicIsland(
      island,
      record === null ? undefined : creditOf(record),
      sundayCredit(found)
    ),
    me,
    rankedOpen: open && me.loggedIn,
    skyCount: count,
    ...(await nightOf(day)),
    ...(stylePreview ? { stylePreview: true } : {}),
    sharedUrl:
      me.sharedComment !== null && context.postId !== undefined
        ? commentUrl(context.postId, me.sharedComment)
        : null,
    ...(armed ? { trailer: { solution: island.solution } } : {}),
  });
});

api.post('/start', async (c) => {
  const fields = await body(c.req);
  const day = requestedDay(fields['day']);
  if (postDay() === day && (await islandFor(day)).ok) {
    await recordStart(store, await whoIsAsking(), day, nowMs()).catch(
      () => undefined
    );
  }
  return c.json({ ok: true });
});

api.post('/tutorial-done', async (c) => {
  await markTutorialDone(store, await whoIsAsking()).catch(() => undefined);
  return c.json({ ok: true });
});

api.post('/lock-in', async (c) => {
  const fields = await body(c.req);
  const found = await islandFor(requestedDay(fields['day']));
  if (!found.ok)
    return c.json<LockInResponse>({ ok: false, reason: 'not-found' }, 404);
  const { island } = found;
  const makerId = found.pick?.winner?.credit.makerId;
  const outcome = await lockIn(
    store,
    await whoIsAsking(),
    {
      island,
      placements: fields['placements'],
      snoovatar: fields['snoovatar'],
      wantsRanked: fields['ranked'] !== false,
      postDay: postDay(),
      lastDay: lastDay(),
      nowMs: nowMs(),
      // The maker of a Sunday pick: kept, not ranked, streak continued (E5).
      ...(makerId === undefined ? {} : { makerId }),
    },
    effects
  );
  if (!outcome.ok)
    return c.json<LockInResponse>({ ok: false, reason: outcome.reason }, 400);
  // Journeys: the completed end is sent here, after the server has checked the answer.
  const journeyId = c.req.header('x-devvit-journey-id');
  if (isJourneyId(journeyId))
    await telemetry
      .endJourney({
        journeyId,
        complete: true,
        game: { win: true, score: outcome.result.pieces },
      })
      .catch((error: unknown) =>
        console.error(`Journey end failed: ${String(error)}`)
      );
  return c.json<LockInResponse>({ ok: true, ...outcome.result });
});

api.get('/sky', async (c) => {
  const fromQuery = Number(c.req.query('day'));
  const day = requestedDay(Number.isInteger(fromQuery) ? fromQuery : undefined);
  const sky = await readSky(store, day);
  return c.json<SkyResponse>({ ok: true, day, ...sky });
});

/** Islands before the given day (the post's own by default), newest first. */
api.get('/past', async (c) => {
  const fromQuery = Number(c.req.query('before'));
  const asked = requestedDay(
    Number.isInteger(fromQuery) ? fromQuery : undefined
  );
  // From a community post: the islands before tonight's, never anything still to come.
  const before = isCommunity(asked) ? currentDay(nowMs(), lastDay()) : asked;
  const islands: PlayableIsland[] = [];
  // A Sunday picked from the community is shown as it was played, with its maker's badge.
  const makers = new Map<number, { maker: string; makerAvatar: string }>();
  for (let day = before - 1; day >= 1 && islands.length < PAST.max; day--) {
    const found = await islandOfDay(store, day).catch(() => undefined);
    const island = found?.island ?? islandForDay(day);
    if (island === undefined) continue;
    islands.push(island);
    const credit = found?.pick?.winner?.credit;
    if (credit !== undefined)
      makers.set(day, { maker: credit.maker, makerAvatar: credit.makerAvatar });
  }
  const list = await pastIslands(
    store,
    await whoIsAsking(),
    islands,
    makers
  ).catch(() => pastIslands(store, null, islands, makers));
  return c.json<PastResponse>({ ok: true, islands: list });
});

/**
 * The Archipelago's Community view: the latest Sunday pick, this week's islands by score, then
 * older ones (?after= for the next page). 404 while the community side is switched off.
 */
api.get('/community', async (c) => {
  const after = Number(c.req.query('after') ?? 0);
  const shelf = await communityShelf(
    store,
    nowMs(),
    Number.isInteger(after) && after > 0 ? after : 0
  ).catch((): CommunityResponse => ({ ok: false, reason: 'resting' }));
  return c.json<CommunityResponse>(shelf, shelf.ok ? 200 : 404);
});

/** Tonight's board (scope=day, the default) or the all-time board (scope=alltime). */
api.get('/leaderboard', async (c) => {
  const fromQuery = Number(c.req.query('day'));
  const day = requestedDay(Number.isInteger(fromQuery) ? fromQuery : undefined);
  const username = (await whoIsAsking())?.username ?? null;
  if (c.req.query('scope') === 'alltime') {
    const board = await readAllTime(store, username);
    return c.json<BoardResponse>({ ok: true, scope: 'alltime', ...board });
  }
  const board = await readLeaderboard(store, day, username);
  return c.json<BoardResponse>({ ok: true, scope: 'day', ...board });
});

/** "See others' islands": 403 until the player has locked in tonight's island. */
api.get('/others', async (c) => {
  const fromQuery = Number(c.req.query('day'));
  const found = await islandFor(
    requestedDay(Number.isInteger(fromQuery) ? fromQuery : undefined)
  );
  if (!found.ok)
    return c.json<OthersResponse>({ ok: false, reason: 'not-found' }, 404);
  const { island, record } = found;
  const others = await readOthers(
    store,
    await whoIsAsking(),
    island,
    nowMs(),
    lastDay(),
    // The maker's own test, pinned first: a community island's, or a Sunday pick's (E5).
    record === null ? (found.pick?.winner?.creator ?? null) : creatorRow(record)
  );
  if (!others.ok)
    return c.json<OthersResponse>({ ok: false, reason: 'locked' }, 403);
  return c.json<OthersResponse>({
    ok: true,
    day: island.day,
    top: others.top,
    me: others.me,
    solves: others.solves,
    parHits: others.parHits,
    parSolution: others.parSolution,
    creator: others.creator,
  });
});

/**
 * Share to comments: the player's ranked result for this post's island, posted as their own
 * reply under the post's results comment. Only ever on their explicit tap, and only once.
 */
api.post('/share', async (c) => {
  const day = postDay();
  const postId = context.postId;
  const player = await whoIsAsking();
  const found = day === undefined ? null : await islandFor(day);
  if (found === null || !found.ok || postId === undefined)
    return c.json<ShareResponse>({ ok: false, reason: 'nothing-to-share' });
  const { island, record } = found;
  const claim = await claimShare(store, player, island.day);
  if (!claim.ok || player === null)
    return c.json<ShareResponse>({
      ok: false,
      reason: claim.ok ? 'signed-out' : claim.reason,
    });
  try {
    const parent = await resultsComment(postId, island.day);
    const reply = await reddit.submitComment({
      id: parent,
      text: shareText(
        claim.result,
        toPostData(island).lanterns,
        player.username,
        record === null
          ? undefined
          : { island: record.name, maker: record.maker }
      ),
      runAs: 'USER',
    });
    await recordShare(store, player, island.day, reply.id).catch(
      () => undefined
    );
    return c.json<ShareResponse>({
      ok: true,
      url: commentUrl(postId, reply.id),
    });
  } catch (error) {
    console.error(`Share failed: ${String(error)}`);
    await releaseShare(store, player, island.day).catch(() => undefined);
    return c.json<ShareResponse>({ ok: false, reason: 'failed' });
  }
});

const MS_PER_DAY = 86_400_000;

/** For the feed card, after it has painted from the post's own data. Small and quick. */
api.get('/card', async (c) => {
  const fromQuery = Number(c.req.query('day'));
  const day = requestedDay(Number.isInteger(fromQuery) ? fromQuery : undefined);
  const found = await islandFor(day);
  if (!found.ok)
    return c.json<CardResponse>({ ok: false, reason: found.reason }, 404);
  const { island, record } = found;
  const now = nowMs();
  const [me, count] = await Promise.all([
    playerState(store, await whoIsAsking(), day),
    skyCount(store, day),
  ]);
  return c.json<CardResponse>({
    ok: true,
    ...(await nightOf(day)),
    post:
      record !== null
        ? toCommunityPostData(island, creditOf(record))
        : found.pick?.winner
          ? toSundayPostData(island, found.pick.winner.credit)
          : toPostData(island),
    // An island picked for a Sunday says so on its own card.
    ...(record !== null && record.sunday > 0
      ? { chosenFor: record.sunday }
      : {}),
    skyCount: count,
    nextInMs:
      currentDay(now, lastDay()) === day
        ? MS_PER_DAY - (now % MS_PER_DAY)
        : null,
    streak: me.streak,
    result:
      me.result === null
        ? null
        : {
            pieces: me.result.pieces,
            par: me.result.par,
            rank: me.result.rank,
            streak: me.result.streak,
          },
  });
});

/** The unfinished board, saved a moment after each change. Only for the post's own island. */
api.post('/progress', async (c) => {
  const fields = await body(c.req);
  const found = await islandFor(requestedDay(fields['day']));
  if (!found.ok || postDay() !== found.island.day) return c.json({ ok: false });
  const { island } = found;
  const saved = await saveProgress(
    store,
    await whoIsAsking(),
    island,
    fields['placements']
  ).catch(() => false);
  return c.json({ ok: saved });
});

api.post('/rule-seen', async (c) => {
  const { rule } = await body(c.req);
  if (isRuleKind(rule) || rule === 'sky')
    await markRuleSeen(store, await whoIsAsking(), rule).catch(() => undefined);
  return c.json({ ok: true });
});
