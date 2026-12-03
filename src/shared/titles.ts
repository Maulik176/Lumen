/**
 * Post titles. Each one says how hard its island is in Lumen's own words, the Builder's labels
 * (Gentle, Tricky, Fiendish), so the feed tells a player before they open it (Maulik, Dec 3;
 * BridgeDit, the last winner, put the difficulty in every title).
 */
import type { DifficultyLabel } from './builder';
import { weekdayLabel, type Weekday } from './calendar';
import { COPY } from './config';

function labelWord(label: DifficultyLabel): string {
  return COPY.builderLabels[label];
}

/** "Lumen #11 · Hoar Shallows · Friday · Tricky". */
export function dailyTitle(
  island: { day: number; name: string; weekday: Weekday },
  label: DifficultyLabel
): string {
  return COPY.postTitle
    .replace('{day}', String(island.day))
    .replace('{name}', island.name)
    .replace('{weekday}', weekdayLabel(island.weekday))
    .replace('{label}', labelWord(label));
}

/** "Lumen #13 · Glade · Sunday · Gentle · Island by u/SolariaHues": a Sunday picked from the community. */
export function sundayTitle(
  island: { day: number; name: string },
  maker: string,
  label: DifficultyLabel
): string {
  return COPY.sundayTitle
    .replace('{day}', String(island.day))
    .replace('{name}', island.name)
    .replace('{maker}', maker)
    .replace('{label}', labelWord(label));
}

/** "Island by u/ana · Frost Hollow · Tricky": a player's island in its own post. */
export function communityTitle(
  maker: string,
  name: string,
  label: DifficultyLabel
): string {
  return COPY.communityTitle
    .replace('{maker}', maker)
    .replace('{name}', name)
    .replace('{label}', labelWord(label));
}
