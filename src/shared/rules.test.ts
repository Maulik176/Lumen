import { describe, expect, it } from 'vitest';
import { isRuleKind, rulesOn } from './rules';

const island = (rows: string[], prisms = 0) => ({
  rows,
  inventory: { mirrors: 2, prisms },
});

describe('rulesOn', () => {
  it('finds what an island holds, in teaching order', () => {
    expect(rulesOn(island(['>..W', '....']))).toEqual([]);
    expect(rulesOn(island(['>.~W', '.\\..']))).toEqual(['fixed', 'water']);
    expect(rulesOn(island(['>..R', '.Y~/'], 1))).toEqual([
      'fixed',
      'water',
      'prism',
      'colour',
      'mixed',
    ]);
  });
  it('teaches which way a prism sends each colour on an island with a prism to place (u/SolariaHues, Nov 30)', () => {
    // The tutorial shows how to make a prism, never where its colours go.
    expect(rulesOn(island(['>..R'], 1))).toEqual(['prism', 'colour']);
    expect(rulesOn(island(['>..R'], 0))).toEqual(['colour']);
    expect(isRuleKind('prism')).toBe(true);
  });
  it('knows only its own words', () => {
    expect(isRuleKind('water')).toBe(true);
    expect(isRuleKind('anything')).toBe(false);
  });
});
