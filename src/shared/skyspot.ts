/**
 * Where a lantern in the Shared Night Sky is, given the camera's view. Pure, so it can be
 * tested; the sky's shader (`client/game/skyfield.ts`) repeats exactly these formulas, and the
 * client uses this function to find a tapped lantern.
 *
 * Every lantern is placed inside what the camera can actually see. Its sideways place is a
 * share of the view's real half-width at its distance, so a narrow portrait phone and a wide
 * desktop both show every lantern. Once the camera is aloft (after the release), each lantern
 * rises through the band the camera sees at its distance; while playing, through a tall band
 * behind the island.
 */
import { SKY } from './config';

/** What the sky needs to know about the camera, as it is this frame. */
export type SkyView = {
  /** 0 while playing, 1 once the camera has followed the lantern up. */
  aloft: number;
  /** The height the camera looks at, and how steeply it looks down (tan of the angle). */
  aimY: number;
  dropTan: number;
  /** The camera's horizontal distance back from the island's centre. */
  camBack: number;
  /** tan of half the vertical and half the horizontal field of view. */
  halfV: number;
  halfH: number;
  /** How many lanterns are in the sky tonight. */
  count: number;
};

/** How much taller than the picture the climb band is, so about SKY.comfortable show at once. */
export function crowdScale(count: number): number {
  return Math.max(1, count / SKY.comfortable);
}

/**
 * 1 on a quiet night (each lantern hovers in clear view, larger), 0 on a busy one (they climb
 * through a tall band and wrap round), a blend between SKY.quietUpTo and SKY.busyFrom.
 */
export function quietness(count: number): number {
  const share = (SKY.busyFrom - count) / (SKY.busyFrom - SKY.quietUpTo);
  return Math.min(1, Math.max(0, share));
}

/** How far a lantern sways side to side tonight: barely at all on a quiet night (Nov 30). */
export function swayFor(count: number): number {
  return SKY.sway * (1 - (1 - SKY.quietSway) * quietness(count));
}

/** How much larger than usual the other players' lanterns are drawn tonight. */
export function skySize(count: number): number {
  return 1 + (SKY.quietSize - 1) * quietness(count);
}

function smoothstep(from: number, to: number, value: number): number {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

/**
 * How visible a lantern is: on a busy night it fades in at the bottom of its climb and out at
 * the top, so wrapping round is never seen; on a quiet night it never fades.
 */
export function skyFade(look: SkyLook, seconds: number, count: number): number {
  const wrap = climbAt(look, seconds);
  const edge = smoothstep(0, 0.08, wrap) * smoothstep(1, 0.9, wrap);
  return 1 - (1 - edge) * (1 - quietness(count));
}

/** A repeatable number in 0..1 from a name. */
export function nameHash(name: string, salt: number): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < name.length; i++)
    h = Math.imul(h ^ name.charCodeAt(i), 16777619);
  return ((h >>> 0) % 100000) / 100000;
}

/** The fixed facts about one player's lantern, from their name. */
export type SkyLook = {
  /** -1..1: left edge to right edge of the view. */
  side: number;
  /** 0..1: where in its slow climb it starts. */
  phase: number;
  /** Distance beyond the island, in tiles. */
  depth: number;
  /** 0..1: its own speed and sway. */
  seed: number;
};

export function skyLook(name: string): SkyLook {
  return {
    side: (nameHash(name, 1) - 0.5) * 2,
    phase: nameHash(name, 4),
    depth: SKY.ringNear + nameHash(name, 2) * (SKY.ringFar - SKY.ringNear),
    seed: nameHash(name, 3),
  };
}

/**
 * A lantern's look by its place among tonight's (Nov 30): the first ones take the spread sides,
 * at the middle depth and nearly one speed, so on a quiet night they keep apart; the rest keep
 * the look from their name.
 */
export function spreadLook(name: string, order: number): SkyLook {
  const own = skyLook(name);
  const side = SKY.spreadSides[order];
  if (side === undefined) return own;
  const phase = 0.13 + order * SKY.spreadPhaseStep;
  return {
    side,
    phase: phase - Math.floor(phase),
    depth: (SKY.ringNear + SKY.ringFar) / 2,
    // Nearly one speed (so their heights keep their order), each its own sway.
    seed: 0.45 + own.seed * 0.1,
  };
}

/** How far through its climb a lantern is, 0..1, at `seconds`. It wraps round at 1. */
export function climbAt(look: SkyLook, seconds: number): number {
  const span = SKY.heightHigh - SKY.heightLow;
  const rate = (SKY.riseSpeed * (0.6 + look.seed * 0.8)) / span;
  const t = look.phase + seconds * rate;
  return t - Math.floor(t);
}

/** The phase that puts a new arrival at the bottom of its climb right now. */
export function arrivalPhase(look: SkyLook, seconds: number): number {
  const span = SKY.heightHigh - SKY.heightLow;
  const rate = (SKY.riseSpeed * (0.6 + look.seed * 0.8)) / span;
  const t = SKY.arrivalClimb - seconds * rate;
  return t - Math.floor(t);
}

/** The lantern's place in the sky's own space (before it turns with the camera). */
export function skySpot(
  look: SkyLook,
  seconds: number,
  view: SkyView
): { x: number; y: number; z: number } {
  // On a quiet night the climb becomes a slow hover up and down, so nothing wraps round.
  const quiet = quietness(view.count);
  const wrap = climbAt(look, seconds);
  const hover = 0.5 - 0.5 * Math.cos(2 * Math.PI * wrap);
  const t = wrap + (hover - wrap) * quiet;
  const below = SKY.bandBelow + (SKY.quietBandBelow - SKY.bandBelow) * quiet;
  const above = SKY.bandAbove + (SKY.quietBandAbove - SKY.bandAbove) * quiet;
  const fill = SKY.viewFill + (SKY.quietFill - SKY.viewFill) * quiet;
  const reach = look.depth + view.camBack;
  const sway = Math.sin(seconds * 0.25 + look.seed * 40) * swayFor(view.count);
  const x = look.side * view.halfH * fill * reach + sway;
  const play = SKY.heightLow + t * (SKY.heightHigh - SKY.heightLow);
  const aloft =
    view.aimY -
    view.dropTan * look.depth +
    (t * (below + above) - below) *
      view.halfV *
      fill *
      reach *
      crowdScale(view.count);
  return {
    x,
    y: play + (aloft - play) * view.aloft,
    z: -look.depth,
  };
}

/** How a lantern already in the sky is drawn: as tonight's (bright) or last night's (faint). */
export type SkyDrawn = 'tonight' | 'past';

/**
 * What the sky does with one more lantern (Dec 5, Lumen #12): one lantern per player, and
 * tonight's always beats last night's. A player already drawn faintly from last night who lights
 * tonight's island is drawn again as tonight's and their faint copy is retired ('replace');
 * last night's never displaces tonight's; a repeat changes nothing; the viewer is never drawn
 * (their own is the big lantern that rose from the island).
 */
export function skyDraw(
  drawn: SkyDrawn | undefined,
  past: boolean,
  isViewer: boolean
): 'add' | 'replace' | 'skip' {
  if (isViewer) return 'skip';
  if (drawn === undefined) return 'add';
  if (drawn === 'past' && !past) return 'replace';
  return 'skip';
}

/**
 * Where a lantern's name tag goes (top left, CSS pixels): beside the lantern, pulled in so it
 * never leaves the screen (Dec 5: "u/Dry_" was cut off at the right edge).
 */
export function tagSpot(
  x: number,
  y: number,
  width: number,
  height: number,
  view: { width: number; height: number }
): { x: number; y: number } {
  const edge = SKY.tagEdgePx;
  const inside = (at: number, size: number, room: number): number =>
    Math.max(edge, Math.min(at, room - edge - size));
  return {
    x: inside(x + SKY.tagOffsetX, width, view.width),
    y: inside(y - SKY.tagOffsetY, height, view.height),
  };
}

/**
 * The lanterns to draw for a viewer: everyone but themselves (their own is the big lantern that
 * rose from their island), each name once.
 */
export function othersInSky<T extends { u: string }>(
  lanterns: readonly T[],
  self: string | null
): T[] {
  const seen = new Set<string>();
  const kept: T[] = [];
  for (const lantern of lanterns) {
    if (lantern.u === self || seen.has(lantern.u)) continue;
    seen.add(lantern.u);
    kept.push(lantern);
  }
  return kept;
}
