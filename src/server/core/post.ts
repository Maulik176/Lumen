/**
 * The daily post. Creating it is safe to ask for any number of times: the scheduler, the
 * catch-up task and the mod menu all call `ensureDailyPost`, and only one post is ever made
 * for a day.
 */
import { reddit } from '@devvit/web/server';
import { toPostData, toSundayPostData } from '../../shared/api';
import { difficultyLabel } from '../../shared/builder';
import { COMMENT, COMMUNITY } from '../../shared/config';
import { isCommunity, communityIndex } from '../../shared/community';
import {
  communityResultsText,
  resultsText,
  sundayCreditLine,
} from '../../shared/share';
import { nowMs } from './clock';
import { readCommunity } from './community';
import { skyCount } from './game';
import { pickOptions, pickReddit } from './pick-reddit';
import { pinDaily, type PinReddit } from './pins';
import { KEYS, redisStore as store } from './store';
import { islandForDay } from './content';
import { dailyTitle, sundayTitle } from '../../shared/titles';
import {
  islandOfDay,
  isSunday,
  markPosted,
  runPick,
  thankBuilders,
} from './sunday';

/** Pinning through Reddit: today's post into the top slot (or the free one), and unpinning. */
const pinReddit: PinReddit = {
  async sticky(postId, top) {
    const post = await reddit.getPostById(`t3_${postId.replace(/^t3_/, '')}`);
    await (top ? post.sticky(1) : post.sticky());
  },
  async unsticky(postId) {
    const post = await reddit.getPostById(`t3_${postId.replace(/^t3_/, '')}`);
    await post.unsticky();
  },
};

/**
 * Pin a day's post if it is not pinned yet (PHASE3_PLAN.md E8). Called when the post is made and
 * again by the half-hourly task, so a failed pin is tried again. Decoration: never throws.
 */
export async function pinToday(day: number): Promise<void> {
  const outcome = await pinDaily(store, pinReddit, day, undefined, (line) =>
    console.error(line)
  ).catch((error: unknown) => {
    console.error(`Pinning day ${day} failed: ${String(error)}`);
    return 'failed';
  });
  if (outcome === 'pinned') console.log(`Pinned day ${day}'s post`);
}

/** Seconds a claim on "I am creating today's post" lasts before another caller may try. */
const CLAIM_SECONDS = 120;

/**
 * Post an island with no bookkeeping. For test posts of any day. A Sunday picked from the
 * community is posted as its pick: the maker's island, credited in the title and the card.
 */
export async function createIslandPost(day: number): Promise<string> {
  const found = await islandOfDay(store, day);
  if (found === undefined) throw new Error(`No island for day ${day}.`);
  const { island, pick } = found;
  const credit = pick?.winner?.credit;
  // The generated island's own difficulty; a picked Sunday carries its maker's label.
  const generated = islandForDay(day);
  const title =
    credit === undefined
      ? dailyTitle(
          island,
          generated === undefined
            ? 'gentle'
            : difficultyLabel(generated.difficulty.score)
        )
      : sundayTitle(island, credit.maker, credit.label);
  const post = await reddit.submitCustomPost({
    title,
    entry: 'default',
    postData:
      credit === undefined
        ? toPostData(island)
        : toSundayPostData(island, credit),
  });
  await store.set(KEYS.dayOfPost(post.id), String(day));
  await resultsComment(post.id, day).catch((error: unknown) =>
    console.error(`Results comment failed for day ${day}: ${String(error)}`)
  );
  return post.id;
}

/**
 * The post's one stickied comment from the app; players' shared results go under it as
 * replies. Made with the post, or now if the post is older than that. Returns its id.
 */
export async function resultsComment(
  postId: `t3_${string}`,
  day: number
): Promise<`t1_${string}`> {
  const known = await store.get(KEYS.stickyOfPost(postId));
  if (known !== undefined && isCommentId(known)) return known;
  const sticky = await reddit.submitComment({
    id: postId,
    text: await resultsNow(day),
    runAs: 'APP',
  });
  await sticky.distinguish(true);
  await store.set(KEYS.stickyOfPost(postId), sticky.id);
  return sticky.id;
}

async function resultsNow(day: number): Promise<string> {
  const [stats, solves] = await Promise.all([
    store.hGetAll(KEYS.stats(day)),
    skyCount(store, day),
  ]);
  const parHits = Math.max(0, Number(stats['parHits'] ?? 0) || 0);
  if (isCommunity(day)) {
    const record = await readCommunity(store, communityIndex(day));
    return communityResultsText(
      record?.name ?? 'the island',
      record?.maker ?? '',
      solves,
      Math.min(parHits, solves)
    );
  }
  const found = await islandOfDay(store, day);
  const text = resultsText(
    day,
    found?.island.name ?? 'the island',
    solves,
    Math.min(parHits, solves)
  );
  // A Sunday picked from the community credits its maker, with the original island while its
  // post stands.
  const winner = found?.pick?.winner;
  if (winner === undefined || winner === null) return text;
  const source = await readCommunity(store, winner.index);
  return `${text}\n\n${sundayCreditLine(
    winner.credit.maker,
    source !== null && source.active ? winner.url : ''
  )}`;
}

/**
 * Rewrite the results comment with the night's counts. Called after each ranked solve, but
 * does the work at most once a minute per post; the half-hourly task calls it with `always`
 * so the last solves of a quiet spell are counted too. Decoration: callers ignore failures.
 */
export async function refreshResultsComment(
  postId: `t3_${string}`,
  day: number,
  always = false
): Promise<boolean> {
  const first =
    (await store.count(KEYS.stickyFresh(postId), COMMENT.minGapSeconds)) === 1;
  if (!first && !always) return false;
  const id = await resultsComment(postId, day);
  const comment = await reddit.getCommentById(id);
  const text = await resultsNow(day);
  if (comment.body === text) return false;
  await comment.edit({ text });
  return true;
}

function isCommentId(id: string): id is `t1_${string}` {
  return id.startsWith('t1_');
}

/** Sunday's thank-you comment to the week's builders. Decoration: a failure is only logged. */
export async function sundayThanks(day: number, postId: string): Promise<void> {
  await thankBuilders(store, pickReddit(), day, postId, (line) =>
    console.log(line)
  ).catch((error: unknown) =>
    console.error(`Sunday thanks failed: ${String(error)}`)
  );
}

/** The post for a day, creating it if it does not exist yet. Returns its id. */
export async function ensureDailyPost(
  day: number
): Promise<{ postId: string; created: boolean }> {
  const existing = await store.get(KEYS.postForDay(day));
  if (existing !== undefined) return { postId: existing, created: false };

  // The first caller in a short window gets 1 and goes on; anyone else waits for its result.
  const claim = await store.count(KEYS.postLock(day), CLAIM_SECONDS);
  if (claim !== 1) {
    const soon = await store.get(KEYS.postForDay(day));
    if (soon !== undefined) return { postId: soon, created: false };
    throw new Error(`Another task is creating day ${day}'s post.`);
  }
  // Sunday: the last chance for its pick if every Saturday run was missed. Never holds up the
  // post: a pick that fails leaves the generated island.
  if (isSunday(day) && COMMUNITY.enabled)
    await runPick(store, pickReddit(), day, nowMs(), {
      ...pickOptions(),
      final: true,
    }).catch((error: unknown) =>
      console.error(`Sunday pick before the post failed: ${String(error)}`)
    );
  const postId = await createIslandPost(day);
  await store.set(KEYS.postForDay(day), postId);
  // From now on Sunday's pick is frozen; its comment gets the post's address.
  if (isSunday(day))
    await markPosted(
      store,
      pickReddit(),
      day,
      `https://www.reddit.com/comments/${postId.replace(/^t3_/, '')}`,
      (line) => console.log(line)
    ).catch((error: unknown) =>
      console.error(`Freezing Sunday's pick failed: ${String(error)}`)
    );
  // Sunday thanks every builder of the week by name, picked or not (Maulik, Nov 29).
  if (isSunday(day)) await sundayThanks(day, postId);
  await pinToday(day);
  return { postId, created: true };
}
