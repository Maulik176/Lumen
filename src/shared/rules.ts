/**
 * The things an island can hold that the tutorial does not teach. The first time a player
 * meets each, the game shows one short line about it, once. The tutorial shows how to make a
 * prism but never where its colours go (u/SolariaHues asked, Nov 30), so the prism has a card.
 */
export const RULE_KINDS = ['fixed', 'water', 'prism', 'colour', 'mixed'] as const;
export type RuleKind = (typeof RULE_KINDS)[number];

export function isRuleKind(value: unknown): value is RuleKind {
  return RULE_KINDS.some((kind) => kind === value);
}

/**
 * Which of them an island has, from its rows of text (see puzzle-text.ts) and the pieces the
 * player gets, in teaching order. Prisms are only ever placed by the player, never fixed.
 */
export function rulesOn(island: {
  rows: readonly string[];
  inventory: { prisms: number };
}): RuleKind[] {
  const all = island.rows.join('');
  const found: RuleKind[] = [];
  if (/[/\\]/.test(all)) found.push('fixed');
  if (all.includes('~')) found.push('water');
  if (island.inventory.prisms > 0) found.push('prism');
  if (/[RGB]/.test(all)) found.push('colour');
  if (/[MCY]/.test(all)) found.push('mixed');
  return found;
}
