import { describe, expect, it } from 'vitest';
import { difficultyLabel } from '../../shared/builder';
import { COPY } from '../../shared/config';
import { islandForDay, lastDay } from './content';
import { communityTitle, dailyTitle, sundayTitle } from '../../shared/titles';

describe('post titles say how hard the island is, in Lumen words (Maulik, Dec 3)', () => {
  // BridgeDit put the difficulty in every title ("[HARD] ..."); Maulik wanted Lumen's own
  // words, the Builder's labels, not easy, medium and hard.
  it('names the label on a daily, a Sunday pick and a community island', () => {
    expect(
      dailyTitle(
        { day: 11, name: 'Hoar Shallows', weekday: 'friday' },
        'tricky'
      )
    ).toBe('Lumen #11 · Hoar Shallows · Friday · Tricky');
    expect(
      sundayTitle({ day: 13, name: 'Glade' }, 'SolariaHues', 'gentle')
    ).toBe('Lumen #13 · Glade · Sunday · Gentle · Island by u/SolariaHues');
    expect(communityTitle('ana', 'Frost Hollow', 'fiendish')).toBe(
      'Island by u/ana · Frost Hollow · Fiendish'
    );
  });

  it('every daily island’s title carries the label of its own difficulty', () => {
    const labels = Object.values(COPY.builderLabels);
    for (let day = 1; day <= lastDay(); day++) {
      const island = islandForDay(day);
      if (island === undefined) continue;
      const label = difficultyLabel(island.difficulty.score);
      const title = dailyTitle(island, label);
      expect(title, `day ${day}`).toContain(` · ${COPY.builderLabels[label]}`);
      expect(
        labels.filter((word) => title.includes(word)),
        `day ${day}`
      ).toHaveLength(1);
    }
  });
});
