/**
 * Match-page "Main Stats" → Dashboard Tattica.
 *
 * Match reports keep their StatMan-tagged dynamics / teamStats untouched in match.json;
 * the mainStats block (match.mainStats) is layered on top at render time:
 * - Dinamiche di Gara: main-stats bars for Possesso, Field Tilt, Precisione passaggi and PPDA
 *   replace the tagged bars of the same metric; other tagged bars stay.
 * - Statistiche Squadra: a "Statistiche principali" section with all ten
 *   Main Stats goes first; tagged rows for the very same full-match metric (xG, Possesso %, PPDA)
 *   are hidden so the page shows one value per metric. Everything else tagged stays.
 * A value that is not available stays missing ("—"). Nothing is estimated here.
 */
import type {
  DynamicMetric,
  Localized,
  MatchData,
  TeamMainStats,
  TeamStat,
} from '../types/match';

const MISSING = '—';

const MAIN_CATEGORY: Localized = {
  en: 'Main Stats',
  it: 'Statistiche principali',
};

type Key = keyof TeamMainStats;

const ROWS: { key: Key; label: Localized; fmt: (v: number) => string }[] = [
  { key: 'xP', label: { en: 'Expected Points (xP)', it: 'Punti attesi (xP)' }, fmt: (v) => v.toFixed(2) },
  { key: 'xG', label: { en: 'Expected Goals (xG)', it: 'Gol attesi (xG)' }, fmt: (v) => v.toFixed(2) },
  { key: 'xGoT', label: { en: 'xG on Target (xGoT)', it: 'xG nello specchio (xGoT)' }, fmt: (v) => v.toFixed(2) },
  { key: 'shots', label: { en: 'Shots', it: 'Tiri' }, fmt: (v) => String(Math.round(v)) },
  { key: 'possessionPct', label: { en: 'Possession %', it: 'Possesso palla %' }, fmt: (v) => `${v}%` },
  { key: 'fieldTiltPct', label: { en: 'Field Tilt %', it: 'Field Tilt (dominio territoriale) %' }, fmt: (v) => `${v}%` },
  { key: 'touchesInOppBox', label: { en: 'Touches in opponent box', it: "Tocchi nell'area avversaria" }, fmt: (v) => String(Math.round(v)) },
  { key: 'passAccuracyPct', label: { en: 'Pass accuracy %', it: 'Precisione passaggi %' }, fmt: (v) => `${v}%` },
  { key: 'ppda', label: { en: 'PPDA', it: 'PPDA' }, fmt: (v) => v.toFixed(2) },
  { key: 'medianTimeToReleaseSec', label: { en: 'Median time to release (s)', it: 'Tempo mediano di rilascio (s)' }, fmt: (v) => `${v.toFixed(2)} s` },
];

const BARS: { key: Key; label: Localized; unit?: '%'; replaces: RegExp }[] = [
  { key: 'possessionPct', label: { en: 'Possession %', it: 'Possesso palla %' }, unit: '%', replaces: /^Possession %$/ },
  { key: 'fieldTiltPct', label: { en: 'Field Tilt %', it: 'Field Tilt %' }, unit: '%', replaces: /^Field Tilt/ },
  { key: 'passAccuracyPct', label: { en: 'Pass Accuracy %', it: 'Precisione passaggi %' }, unit: '%', replaces: /^Pass Accuracy %$/ },
  { key: 'ppda', label: { en: 'PPDA', it: 'PPDA' }, replaces: /^PPDA$/ },
];

/** Tagged full-match rows that measure exactly what a main-stats row shows. */
const TEAMSTAT_DUPLICATES: RegExp[] = [
  /^Expected Goals \(xG\)$/,
  /^Estimated xG$/,
  /^Possession %$/,
  /^PPDA$/,
  /^PPDA \(full match\)$/,
  /^Possession estimate % \(full match\)$/,
  /^xG \(estimated, distance\/angle model\)$/,
  /^PPDA full match$/,
  /^Shots \(full match\)$/,
];

const enName = (n: Localized): string => (typeof n === 'string' ? n : n.en);

export function applyMainStats(match: MatchData): MatchData {
  const main = match.mainStats;
  if (!main) return match;
  const { home, away } = main;

  const mainBars: DynamicMetric[] = [];
  const replaced: RegExp[] = [];
  for (const b of BARS) {
    const h = home[b.key];
    const a = away[b.key];
    if (h == null || a == null) continue;
    mainBars.push({ name: b.label, homeValue: h, awayValue: a, ...(b.unit ? { unit: b.unit } : {}) });
    replaced.push(b.replaces);
  }
  const keptBars = match.dynamics.filter((d) => !replaced.some((re) => re.test(enName(d.name))));

  const fmt = (v: number | null, f: (n: number) => string) => (v == null ? MISSING : f(v));
  const mainRows: TeamStat[] = ROWS.map((r) => ({
    category: MAIN_CATEGORY,
    name: r.label,
    home: fmt(home[r.key], r.fmt),
    away: fmt(away[r.key], r.fmt),
  }));
  const keptRows = match.teamStats.filter((s) => {
    const n = enName(s.name);
    if (!TEAMSTAT_DUPLICATES.some((re) => re.test(n))) return true;
    // Hide the tagged duplicate only when the main stats have that value for both teams.
    const key: Key = /^Shots/.test(n) ? 'shots' : /xG/.test(n) ? 'xG' : /^Possession/.test(n) ? 'possessionPct' : 'ppda';
    return home[key] == null || away[key] == null;
  });

  return {
    ...match,
    dynamics: [...mainBars, ...keptBars],
    teamStats: [...mainRows, ...keptRows],
  };
}
