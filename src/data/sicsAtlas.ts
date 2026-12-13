import raw from './sics-atlas-p2.json';
import type { Localized } from '../i18n/translations';

/**
 * SICS Atlas (Soccerment) Primavera 2 team table — Total variant, exported 13 Dec 2026.
 * Generated from the exported CSVs by /workspace/sics-atlas/build.py; values are copied verbatim.
 * Ranks are computed here (1 = best; ties share the rank).
 */
export type SicsGroupId = 'general' | 'shooting' | 'possession' | 'defence' | 'duels' | 'goalkeeping';

export interface SicsMetric {
  id: string;
  /** Column name in the SICS Atlas export. */
  column: string;
  group: SicsGroupId;
  label: { en: string; it: string };
  unit?: string;
  higherIsBetter: boolean;
}

export interface SicsTeam {
  teamId: string;
  name: string;
  /** SICS group letter (Primavera 2 girone). */
  group: string;
  matches: number;
  values: Record<string, number>;
}

export interface SicsDataset {
  source: string;
  sourceUrl: string;
  exportedAt: string;
  groups: { id: SicsGroupId; label: Localized }[];
  metrics: SicsMetric[];
  teams: SicsTeam[];
}

const data = raw as SicsDataset;

export const SICS_US = 'napoli';
export const SICS_GIRONE = 'B';

export function getSicsAtlas(): SicsDataset {
  return data;
}

export function sicsGironeTeams(group = SICS_GIRONE): SicsTeam[] {
  return data.teams.filter((t) => t.group === group);
}

/** Competition rank (1 = best, ties share) of every team in the pool. */
export function sicsRanks(pool: SicsTeam[], metric: SicsMetric): Map<string, number> {
  const out = new Map<string, number>();
  for (const t of pool) {
    const v = t.values[metric.id];
    const better = pool.filter((o) =>
      metric.higherIsBetter ? o.values[metric.id] > v : o.values[metric.id] < v
    ).length;
    out.set(t.teamId, better + 1);
  }
  return out;
}

export function formatSicsValue(value: number, unit?: string): string {
  return unit === '%' ? `${value}%` : String(value);
}
