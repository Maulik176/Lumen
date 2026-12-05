import { describe, expect, it } from 'vitest';
import { stylePreviewLanterns } from './api';
import { SKY } from './config';
import {
  arrivalPhase,
  climbAt,
  othersInSky,
  skyDraw,
  skyFade,
  tagSpot,
  type SkyDrawn,
  skyLook,
  skySize,
  skySpot,
  spreadLook,
  type SkyView,
} from './skyspot';

/** A portrait phone (430 x 701) with the camera aloft, as after the release. */
const tanHalf = Math.tan((14 * Math.PI) / 180);
const phone: SkyView = {
  aloft: 1,
  aimY: 10,
  dropTan: Math.tan((14 * Math.PI) / 180),
  camBack: 10.7,
  halfV: tanHalf,
  halfH: tanHalf * (430 / 701),
  count: 2,
};

/** Is a point inside the camera's picture? The camera looks at (0, aimY, 0) from +z. */
function onScreen(spot: { x: number; y: number; z: number }, view: SkyView) {
  const reach = -spot.z + view.camBack;
  const centre = view.aimY - view.dropTan * -spot.z;
  return (
    Math.abs(spot.x) <= view.halfH * reach &&
    Math.abs(spot.y - centre) <= view.halfV * reach
  );
}

describe('every lantern can be seen', () => {
  it('the two players from the Android report are on a portrait phone, at every moment', () => {
    for (const name of ['Dry_Promotion2506', 'mohak2605'])
      for (let second = 0; second < 600; second += 7)
        expect(onScreen(skySpot(skyLook(name), second, phone), phone)).toBe(
          true
        );
  });

  it('so are a thousand others, on a phone and on a wide desktop view', () => {
    const desktop: SkyView = { ...phone, halfH: tanHalf * (1100 / 700) };
    for (let i = 0; i < 1000; i++) {
      const look = skyLook(`player_${i}`);
      for (const view of [phone, desktop])
        expect(onScreen(skySpot(look, i * 3.1, view), view)).toBe(true);
    }
  });

  it('while playing, every lantern is inside the view from side to side', () => {
    const playing: SkyView = { ...phone, aloft: 0, camBack: 12 };
    for (let i = 0; i < 1000; i++) {
      const spot = skySpot(skyLook(`player_${i}`), i, playing);
      expect(Math.abs(spot.x)).toBeLessThanOrEqual(
        playing.halfH * (-spot.z + playing.camBack)
      );
    }
  });

  it('a new arrival starts at the bottom of its climb', () => {
    const look = skyLook('newcomer');
    const at = 123.4;
    expect(climbAt({ ...look, phase: arrivalPhase(look, at) }, at)).toBeCloseTo(
      SKY.arrivalClimb,
      5
    );
  });
});

describe('a quiet night: everyone who lit it is plain to see (Nov 20)', () => {
  // Maulik's desktop test: a friend's lantern was a speck at the very top of Reddit's phone-sized
  // window, or behind the result card, and faded away as its slow climb wrapped round.
  const modal: SkyView = { ...phone, halfH: tanHalf * (375 / 596), count: 2 };
  const wide: SkyView = { ...phone, halfH: tanHalf * (1100 / 700), count: 2 };

  it('each lantern hovers in its band around the line of sight, clear of every edge', () => {
    for (const view of [modal, wide, phone])
      for (let i = 0; i < 300; i++) {
        const look = skyLook(`player_${i}`);
        for (let second = 0; second < 900; second += 37) {
          const spot = skySpot(look, second, view);
          const reach = -spot.z + view.camBack;
          const up =
            (spot.y - (view.aimY - view.dropTan * -spot.z)) /
            (view.halfV * reach);
          // Since Nov 30 the band reaches below the line of sight too (it stayed empty).
          expect(up).toBeGreaterThanOrEqual(
            -SKY.quietBandBelow * SKY.quietFill - 0.001
          );
          expect(up).toBeLessThanOrEqual(0.6);
          expect(Math.abs(spot.x) / (view.halfH * reach)).toBeLessThanOrEqual(
            0.8
          );
        }
      }
  });

  it('never fades out, and is drawn larger than on a busy night', () => {
    const look = skyLook('mohak2605');
    for (let second = 0; second < 900; second += 5)
      expect(skyFade(look, second, 2)).toBe(1);
    expect(skySize(2)).toBeGreaterThanOrEqual(1.8);
    expect(skySize(300)).toBe(1);
  });
});

describe('a busy night', () => {
  it('shows about SKY.comfortable lanterns at once, never all three hundred', () => {
    const busy: SkyView = { ...phone, count: 300 };
    let shown = 0;
    for (let i = 0; i < 300; i++)
      if (onScreen(skySpot(skyLook(`player_${i}`), 40, busy), busy)) shown++;
    expect(shown).toBeGreaterThan(SKY.comfortable * 0.5);
    expect(shown).toBeLessThan(SKY.comfortable * 2);
  });
});

describe('othersInSky', () => {
  const sky = [
    {
      u: 'Dry_Promotion2506',
      s: 'plain',
      a: 'https://i.redd.it/snoovatar/x.png',
    },
    { u: 'mohak2605', s: 'plain', a: '' },
  ];
  it('hides only the viewer, and keeps a lantern whatever its snoovatar', () => {
    expect(othersInSky(sky, 'mohak2605').map((l) => l.u)).toEqual([
      'Dry_Promotion2506',
    ]);
    expect(othersInSky(sky, 'Dry_Promotion2506').map((l) => l.u)).toEqual([
      'mohak2605',
    ]);
    expect(othersInSky(sky, null)).toHaveLength(2);
  });
  it('shows each name once', () => {
    expect(othersInSky([...sky, ...sky], null)).toHaveLength(2);
  });
});

describe('the lantern style preview (dev only)', () => {
  it('has one lantern of each style, each labelled as a preview, never a player name', () => {
    const lanterns = stylePreviewLanterns();
    expect(lanterns.map((lantern) => lantern.s)).toEqual([
      'plain',
      'paper',
      'star',
      'koi',
      'comet',
    ]);
    expect(lanterns.every((lantern) => lantern.u.endsWith('(preview)'))).toBe(
      true
    );
  });
});

describe('a quiet night is spread out, never bunched (Maulik, Nov 30)', () => {
  // His walkthrough: with 4-5 players the other lanterns hovered in a knot round his own, one
  // hidden behind "You", while the rest of the sky stayed empty, on the phone and on desktop.
  const modal: SkyView = { ...phone, halfH: tanHalf * (375 / 596) };
  const wide: SkyView = { ...phone, halfH: tanHalf * (1100 / 700) };

  it("up to quietUpTo others: each keeps its own column, clear of the player's lantern", () => {
    for (let count = 1; count <= SKY.quietUpTo; count++)
      for (const base of [phone, modal, wide]) {
        const view = { ...base, count };
        const looks = Array.from({ length: count }, (_, i) =>
          spreadLook(`player_${i * 7 + count}`, i)
        );
        for (let second = 0; second < 900; second += 11) {
          const across = looks.map((look) => {
            const spot = skySpot(look, second, view);
            expect(onScreen(spot, view)).toBe(true);
            return spot.x / (view.halfH * (-spot.z + view.camBack));
          });
          for (const [i, a] of across.entries()) {
            // The player's own lantern rises in the middle of the picture.
            expect(Math.abs(a)).toBeGreaterThanOrEqual(SKY.spreadClearOfYou);
            for (const b of across.slice(i + 1))
              expect(Math.abs(a - b)).toBeGreaterThanOrEqual(SKY.spreadGap);
          }
        }
      }
  });

  it('they use the sky: the outermost reach most of the half-width', () => {
    const looks = Array.from({ length: SKY.quietUpTo }, (_, i) =>
      spreadLook(`p${i}`, i)
    );
    const widest = Math.max(...looks.map((look) => Math.abs(look.side)));
    expect(widest * SKY.quietFill).toBeGreaterThanOrEqual(0.7);
  });

  it('past the spread places, a lantern keeps its own look from its name', () => {
    const order = SKY.spreadSides.length + 3;
    expect(spreadLook('someone', order)).toEqual(skyLook('someone'));
  });
});

/**
 * Lumen #12, Dec 5 (T6): on a quiet night last night's lanterns are drawn faintly, and a player
 * who had played last night locked in live: their lantern stayed faint, as last night's, in
 * everyone else's sky. One lantern per player; tonight's always beats last night's.
 */
describe('one lantern per player in the sky, and tonight beats last night (Dec 5)', () => {
  /** Feeds lanterns through the rule, as the sky does, and returns what is drawn. */
  const draw = (
    steps: readonly { names: readonly string[]; past: boolean }[],
    self: string | null = 'me'
  ): { drawn: Map<string, SkyDrawn>; retired: string[] } => {
    const drawn = new Map<string, SkyDrawn>();
    const retired: string[] = [];
    for (const step of steps)
      for (const name of step.names) {
        const action = skyDraw(drawn.get(name), step.past, name === self);
        if (action === 'replace') retired.push(name);
        if (action !== 'skip') drawn.set(name, step.past ? 'past' : 'tonight');
      }
    return { drawn, retired };
  };

  it('a returning player who locks in live is drawn as tonight, and their faint copy is retired', () => {
    const { drawn, retired } = draw([
      { names: ['ana'], past: false },
      { names: ['ben', 'cy'], past: true },
      { names: ['ben'], past: false },
    ]);
    expect(drawn.get('ben')).toBe('tonight');
    expect(retired).toEqual(['ben']);
    expect([...drawn.keys()].sort()).toEqual(['ana', 'ben', 'cy']);
  });

  it('a live repeat of someone already drawn tonight changes nothing', () => {
    const { drawn, retired } = draw([
      { names: ['ana', 'ben'], past: false },
      { names: ['ben'], past: false },
    ]);
    expect(drawn.get('ben')).toBe('tonight');
    expect(retired).toEqual([]);
  });

  it('last night never overwrites tonight, whichever list comes first', () => {
    for (const steps of [
      [
        { names: ['ana', 'ben'], past: false },
        { names: ['ben', 'cy'], past: true },
      ],
      [
        { names: ['ben', 'cy'], past: true },
        { names: ['ana', 'ben'], past: false },
      ],
    ]) {
      const { drawn } = draw(steps);
      expect(drawn.get('ben')).toBe('tonight');
      expect(drawn.get('cy')).toBe('past');
      expect(drawn.size).toBe(3);
    }
  });

  it('never draws the viewer, tonight or last night', () => {
    const { drawn } = draw([
      { names: ['me', 'ana'], past: true },
      { names: ['me'], past: false },
    ]);
    expect(drawn.has('me')).toBe(false);
  });
});

/** "u/Dry_" was cut off at the edge of Mohak's screen (Dec 5): a name tag stays on screen. */
describe('a lantern name tag stays inside the screen', () => {
  it('beside the lantern when there is room, pulled in at either edge, never past one', () => {
    const view = { width: 360, height: 640 };
    expect(tagSpot(100, 300, 80, 22, view)).toEqual({
      x: 100 + SKY.tagOffsetX,
      y: 300 - SKY.tagOffsetY,
    });
    for (const x of [-40, 0, 5, 180, 300, 355, 360, 420])
      for (const width of [40, 120, 200]) {
        const at = tagSpot(x, 300, width, 22, view);
        expect(at.x, `${x}, ${width}`).toBeGreaterThanOrEqual(SKY.tagEdgePx);
        expect(at.x + width, `${x}, ${width}`).toBeLessThanOrEqual(
          view.width - SKY.tagEdgePx
        );
      }
    for (const y of [-20, 0, 8, 700]) {
      const at = tagSpot(100, y, 80, 22, view);
      expect(at.y).toBeGreaterThanOrEqual(SKY.tagEdgePx);
      expect(at.y + 22).toBeLessThanOrEqual(view.height - SKY.tagEdgePx);
    }
  });
});
