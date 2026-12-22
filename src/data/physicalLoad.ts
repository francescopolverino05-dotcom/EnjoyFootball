/**
 * Unified physical-load view: match GPS, RPE session load, TQR readiness, and
 * Gacon VAM, joined on roster slug. Missing rows stay missing — nothing is
 * interpolated or invented.
 */
import type { Localized } from '../i18n/translations';
import type { GpsPlayerRow, MatchData } from '../types/match';
import type { Player } from '../types/player';
import { getAllGaconSessions } from './gaconLoad';
import { getAllMatchData, hasMatchScore } from './matches';
import { resolvePlayerSlug } from './playerMatchStats';
import { getAllPlayers } from './players';
import { getAllRpeSessions } from './rpeLoad';
import { getAllTqrSessions } from './tqrLoad';
import {
  getTrainingWeekNumber,
  getWeekStartMonday,
} from './trainingWeeks';

export interface DateCoverage {
  from: string | null;
  to: string | null;
  count: number;
}

export interface PhysicalLoadCoverage {
  gps: DateCoverage;
  rpe: DateCoverage;
  tqr: DateCoverage;
  gacon: DateCoverage;
}

export interface GpsMatchRow {
  playerSlug: string;
  totalDistanceM: number;
  distanceOver16KmhM: number;
  distanceOver24KmhM: number;
  maxSpeedKmh: number;
  accelerationsOver3: number;
  decelerationsUnder3: number;
  metabolicPowerWkg: number;
  /** True when the match has no Full Match GPS row and only recorded halves were used. */
  partial: boolean;
}

export interface GpsMatch {
  slug: string;
  date: string;
  title: Localized;
  partial: boolean;
  players: GpsMatchRow[];
}

export interface WeekPlayerLoad {
  playerSlug: string;
  displayName: string;
  squad: Player['squad'];
  rpeSessions: number;
  avgRpe: number | null;
  sessionLoad: number | null;
  tqrSamples: number;
  avgTqr: number | null;
  gpsMatches: number;
  distanceM: number | null;
  highSpeedM: number | null;
  sprintM: number | null;
  maxSpeedKmh: number | null;
  acc: number | null;
  dec: number | null;
  metabolicPowerWkg: number | null;
}

export interface PhysicalWeek {
  weekStart: string;
  weekEnd: string;
  weekNumber: number;
  rpeSessions: number;
  avgSessionLoad: number | null;
  avgRpe: number | null;
  tqrSamples: number;
  avgTqr: number | null;
  gpsMatches: GpsMatch[];
  players: WeekPlayerLoad[];
}

export interface PlayerPhysicalMatch {
  slug: string;
  date: string;
  title: Localized;
  partial: boolean;
  row: GpsMatchRow;
}

export interface PlayerPhysicalLoad {
  player: Player;
  gaconVamKmh: number | null;
  gaconDate: string | null;
  gpsMatches: PlayerPhysicalMatch[];
  avgDistanceM: number | null;
  peakDistanceM: number | null;
  avgHighSpeedM: number | null;
  peakHighSpeedM: number | null;
  avgSprintM: number | null;
  peakSprintM: number | null;
  maxSpeedKmh: number | null;
  weeks: {
    weekStart: string;
    weekNumber: number;
    sessionLoad: number | null;
    avgRpe: number | null;
    avgTqr: number | null;
    distanceM: number | null;
  }[];
}

function halfLabel(half: Localized | undefined): string {
  if (half == null) return '';
  if (typeof half === 'string') return half;
  return `${half.en} ${half.it}`;
}

function coverageFromDates(dates: string[]): DateCoverage {
  if (dates.length === 0) return { from: null, to: null, count: 0 };
  const sorted = [...dates].sort();
  return { from: sorted[0], to: sorted[sorted.length - 1], count: dates.length };
}

function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function gpsRowsForMatch(match: MatchData): { rows: GpsPlayerRow[]; partial: boolean } {
  const reports = match.gpsStats ?? [];
  if (reports.length === 0) return { rows: [], partial: false };
  const full = reports.find((report) =>
    /full match|partita intera/i.test(halfLabel(report.half))
  );
  if (full) return { rows: full.players, partial: false };

  const byName = new Map<string, GpsPlayerRow & { halves: number }>();
  for (const report of reports) {
    for (const row of report.players) {
      const prev = byName.get(row.player);
      if (!prev) {
        byName.set(row.player, { ...row, halves: 1 });
        continue;
      }
      byName.set(row.player, {
        ...prev,
        totalDistanceM: prev.totalDistanceM + row.totalDistanceM,
        distanceOver16KmhM: prev.distanceOver16KmhM + row.distanceOver16KmhM,
        distanceOver24KmhM: prev.distanceOver24KmhM + row.distanceOver24KmhM,
        accelerationsOver3: prev.accelerationsOver3 + row.accelerationsOver3,
        decelerationsUnder3: prev.decelerationsUnder3 + row.decelerationsUnder3,
        maxSpeedKmh: Math.max(prev.maxSpeedKmh, row.maxSpeedKmh),
        metabolicPowerWkg: prev.metabolicPowerWkg + row.metabolicPowerWkg,
        halves: prev.halves + 1,
      });
    }
  }
  return {
    partial: true,
    rows: [...byName.values()].map(({ halves, ...row }) => ({
      ...row,
      metabolicPowerWkg: halves > 0 ? row.metabolicPowerWkg / halves : row.metabolicPowerWkg,
    })),
  };
}

function collectGpsMatches(players: Player[]): GpsMatch[] {
  const matches: GpsMatch[] = [];
  for (const match of getAllMatchData()) {
    if (!hasMatchScore(match.score)) continue;
    if (!match.gpsStats?.length) continue;
    const { rows, partial } = gpsRowsForMatch(match);
    const mapped: GpsMatchRow[] = [];
    for (const row of rows) {
      const playerSlug = resolvePlayerSlug(row.player, players);
      if (!playerSlug) continue;
      mapped.push({
        playerSlug,
        totalDistanceM: row.totalDistanceM,
        distanceOver16KmhM: row.distanceOver16KmhM,
        distanceOver24KmhM: row.distanceOver24KmhM,
        maxSpeedKmh: row.maxSpeedKmh,
        accelerationsOver3: row.accelerationsOver3,
        decelerationsUnder3: row.decelerationsUnder3,
        metabolicPowerWkg: row.metabolicPowerWkg,
        partial,
      });
    }
    if (mapped.length === 0) continue;
    matches.push({
      slug: match.slug,
      date: match.date,
      title: match.title,
      partial,
      players: mapped,
    });
  }
  return matches.sort((a, b) => a.date.localeCompare(b.date));
}

function addUtcDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  const yy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

let cache:
  | {
      coverage: PhysicalLoadCoverage;
      weeks: PhysicalWeek[];
      gpsMatches: GpsMatch[];
      players: Player[];
    }
  | undefined;

function load() {
  if (cache) return cache;
  const players = getAllPlayers();
  const bySlug = new Map(players.map((player) => [player.slug, player]));
  const gpsMatches = collectGpsMatches(players);
  const rpeSessions = getAllRpeSessions();
  const tqrSessions = getAllTqrSessions();
  const gaconSessions = getAllGaconSessions();

  const weekStarts = new Set<string>();
  for (const session of rpeSessions) weekStarts.add(getWeekStartMonday(session.date));
  for (const session of tqrSessions) weekStarts.add(getWeekStartMonday(session.date));
  for (const match of gpsMatches) weekStarts.add(getWeekStartMonday(match.date));

  const weeks: PhysicalWeek[] = [...weekStarts].sort().map((weekStart) => {
    const weekEnd = addUtcDays(weekStart, 6);
    const inWeek = (date: string) => date >= weekStart && date <= weekEnd;
    const weekRpe = rpeSessions.filter((session) => inWeek(session.date));
    const weekTqr = tqrSessions.filter((session) => inWeek(session.date));
    const weekGps = gpsMatches.filter((match) => inWeek(match.date));

    const rpeLoads: number[] = [];
    const rpeScores: number[] = [];
    const tqrScores: number[] = [];
    const playerMap = new Map<string, WeekPlayerLoad>();

    const ensure = (slug: string): WeekPlayerLoad | null => {
      const player = bySlug.get(slug);
      if (!player) return null;
      const existing = playerMap.get(slug);
      if (existing) return existing;
      const created: WeekPlayerLoad = {
        playerSlug: slug,
        displayName: player.displayName,
        squad: player.squad,
        rpeSessions: 0,
        avgRpe: null,
        sessionLoad: null,
        tqrSamples: 0,
        avgTqr: null,
        gpsMatches: 0,
        distanceM: null,
        highSpeedM: null,
        sprintM: null,
        maxSpeedKmh: null,
        acc: null,
        dec: null,
        metabolicPowerWkg: null,
      };
      playerMap.set(slug, created);
      return created;
    };

    const rpeByPlayer = new Map<string, { rpe: number[]; load: number[] }>();
    for (const session of weekRpe) {
      for (const entry of session.players) {
        const row = ensure(entry.playerSlug);
        if (!row) continue;
        const bucket = rpeByPlayer.get(entry.playerSlug) ?? { rpe: [], load: [] };
        bucket.rpe.push(entry.rpe);
        rpeScores.push(entry.rpe);
        if (entry.sessionLoad != null) {
          bucket.load.push(entry.sessionLoad);
          rpeLoads.push(entry.sessionLoad);
        }
        rpeByPlayer.set(entry.playerSlug, bucket);
      }
    }
    for (const [slug, bucket] of rpeByPlayer) {
      const row = playerMap.get(slug);
      if (!row) continue;
      row.rpeSessions = bucket.rpe.length;
      row.avgRpe = mean(bucket.rpe);
      row.sessionLoad = bucket.load.length ? bucket.load.reduce((a, b) => a + b, 0) : null;
    }

    const tqrByPlayer = new Map<string, number[]>();
    for (const session of weekTqr) {
      for (const entry of session.players) {
        const row = ensure(entry.playerSlug);
        if (!row) continue;
        const bucket = tqrByPlayer.get(entry.playerSlug) ?? [];
        bucket.push(entry.tqr);
        tqrByPlayer.set(entry.playerSlug, bucket);
        tqrScores.push(entry.tqr);
      }
    }
    for (const [slug, scores] of tqrByPlayer) {
      const row = playerMap.get(slug);
      if (!row) continue;
      row.tqrSamples = scores.length;
      row.avgTqr = mean(scores);
    }

    const gpsByPlayer = new Map<string, GpsMatchRow[]>();
    for (const match of weekGps) {
      for (const entry of match.players) {
        const row = ensure(entry.playerSlug);
        if (!row) continue;
        const bucket = gpsByPlayer.get(entry.playerSlug) ?? [];
        bucket.push(entry);
        gpsByPlayer.set(entry.playerSlug, bucket);
      }
    }
    for (const [slug, rows] of gpsByPlayer) {
      const row = playerMap.get(slug);
      if (!row) continue;
      row.gpsMatches = rows.length;
      row.distanceM = rows.reduce((sum, item) => sum + item.totalDistanceM, 0);
      row.highSpeedM = rows.reduce((sum, item) => sum + item.distanceOver16KmhM, 0);
      row.sprintM = rows.reduce((sum, item) => sum + item.distanceOver24KmhM, 0);
      row.maxSpeedKmh = Math.max(...rows.map((item) => item.maxSpeedKmh));
      row.acc = rows.reduce((sum, item) => sum + item.accelerationsOver3, 0);
      row.dec = rows.reduce((sum, item) => sum + item.decelerationsUnder3, 0);
      row.metabolicPowerWkg = mean(rows.map((item) => item.metabolicPowerWkg));
    }

    const weekPlayers = [...playerMap.values()].sort(
      (a, b) =>
        (b.distanceM ?? -1) - (a.distanceM ?? -1) ||
        a.displayName.localeCompare(b.displayName, 'it')
    );

    return {
      weekStart,
      weekEnd,
      weekNumber: getTrainingWeekNumber(weekStart),
      rpeSessions: weekRpe.length,
      avgSessionLoad: mean(rpeLoads),
      avgRpe: mean(rpeScores),
      tqrSamples: weekTqr.length,
      avgTqr: mean(tqrScores),
      gpsMatches: weekGps,
      players: weekPlayers,
    };
  });

  cache = {
    players,
    gpsMatches,
    weeks,
    coverage: {
      gps: coverageFromDates(gpsMatches.map((match) => match.date)),
      rpe: coverageFromDates(rpeSessions.map((session) => session.date)),
      tqr: coverageFromDates(tqrSessions.map((session) => session.date)),
      gacon: coverageFromDates(gaconSessions.map((session) => session.date)),
    },
  };
  return cache;
}

export function getPhysicalLoadCoverage(): PhysicalLoadCoverage {
  return load().coverage;
}

export function getPhysicalLoadWeeks(): PhysicalWeek[] {
  return load().weeks;
}

export function getPlayerPhysicalLoad(slug: string): PlayerPhysicalLoad | null {
  const { players, gpsMatches, weeks } = load();
  const player = players.find((item) => item.slug === slug);
  if (!player) return null;

  const gacon = getAllGaconSessions()
    .flatMap((session) =>
      session.players
        .filter((entry) => entry.playerSlug === slug)
        .map((entry) => ({ date: session.date, vamKmh: entry.vamKmh }))
    )
    .sort((a, b) => a.date.localeCompare(b.date));
  const latestGacon = gacon[gacon.length - 1];

  const playerMatches: PlayerPhysicalMatch[] = [];
  for (const match of gpsMatches) {
    const row = match.players.find((entry) => entry.playerSlug === slug);
    if (!row) continue;
    playerMatches.push({
      slug: match.slug,
      date: match.date,
      title: match.title,
      partial: match.partial,
      row,
    });
  }

  const distances = playerMatches.map((match) => match.row.totalDistanceM);
  const high = playerMatches.map((match) => match.row.distanceOver16KmhM);
  const sprint = playerMatches.map((match) => match.row.distanceOver24KmhM);
  const speeds = playerMatches.map((match) => match.row.maxSpeedKmh);

  return {
    player,
    gaconVamKmh: latestGacon?.vamKmh ?? null,
    gaconDate: latestGacon?.date ?? null,
    gpsMatches: playerMatches,
    avgDistanceM: distances.length ? Math.round(mean(distances)!) : null,
    peakDistanceM: distances.length ? Math.max(...distances) : null,
    avgHighSpeedM: high.length ? Math.round(mean(high)!) : null,
    peakHighSpeedM: high.length ? Math.max(...high) : null,
    avgSprintM: sprint.length ? Math.round(mean(sprint)!) : null,
    peakSprintM: sprint.length ? Math.max(...sprint) : null,
    maxSpeedKmh: speeds.length ? round1(Math.max(...speeds)) : null,
    weeks: weeks
      .map((week) => {
        const row = week.players.find((item) => item.playerSlug === slug);
        if (!row) return null;
        return {
          weekStart: week.weekStart,
          weekNumber: week.weekNumber,
          sessionLoad: row.sessionLoad,
          avgRpe: row.avgRpe,
          avgTqr: row.avgTqr,
          distanceM: row.distanceM,
        };
      })
      .filter((row): row is NonNullable<typeof row> => row != null),
  };
}

export function teamAverageRow(players: WeekPlayerLoad[]): WeekPlayerLoad {
  const withGps = players.filter((row) => row.distanceM != null);
  const avg = (pick: (row: WeekPlayerLoad) => number | null) => {
    const values = players.map(pick).filter((value): value is number => value != null);
    return mean(values);
  };
  return {
    playerSlug: '__team__',
    displayName: '',
    squad: null,
    rpeSessions: players.reduce((sum, row) => sum + row.rpeSessions, 0),
    avgRpe: avg((row) => row.avgRpe),
    sessionLoad: avg((row) => row.sessionLoad),
    tqrSamples: players.reduce((sum, row) => sum + row.tqrSamples, 0),
    avgTqr: avg((row) => row.avgTqr),
    gpsMatches: withGps.length,
    distanceM: avg((row) => row.distanceM),
    highSpeedM: avg((row) => row.highSpeedM),
    sprintM: avg((row) => row.sprintM),
    maxSpeedKmh: avg((row) => row.maxSpeedKmh),
    acc: avg((row) => row.acc),
    dec: avg((row) => row.dec),
    metabolicPowerWkg: avg((row) => row.metabolicPowerWkg),
  };
}
