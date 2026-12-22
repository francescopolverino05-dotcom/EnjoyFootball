import type { MatchSummary } from '../types/match';
import type {
  OppositionCompetitionId,
  OppositionOpponent,
} from '../types/opposition';
import {
  OPPOSITION_BASE_REFERENCE_MATCHES,
  OPPOSITION_MAX_REFERENCE_MATCHES,
} from '../types/opposition';
import { getAllMatches } from './matches';
import { arsenalOpponent } from './opponents/arsenal';
import { ascoliOpponent } from './opponents/ascoli';
import { avellinoOpponent } from './opponents/avellino';
import { bariOpponent } from './opponents/bari';
import { beneventoOpponent } from './opponents/benevento';
import { bodoGlimtOpponent } from './opponents/bodo-glimt';
import { catanzaroOpponent } from './opponents/catanzaro';
import { clubBruggeOpponent } from './opponents/club-brugge';
import { cosenzaOpponent } from './opponents/cosenza';
import { frosinoneOpponent } from './opponents/frosinone';
import { latinaOpponent } from './opponents/latina';
import { manCityOpponent } from './opponents/man-city';
import { monopoliOpponent } from './opponents/monopoli';
import { palermoOpponent } from './opponents/palermo';
import { perugiaOpponent } from './opponents/perugia';
import { pescaraOpponent } from './opponents/pescara';
import { pisaOpponent } from './opponents/pisa';
import { portoOpponent } from './opponents/porto';
import { salernitanaOpponent } from './opponents/salernitana';
import { speziaOpponent } from './opponents/spezia';
import { villarrealOpponent } from './opponents/villarreal';

export {
  EMPTY_FIXTURE_PACK,
  OPPOSITION_COMPETITION_ORDER,
  formationSystemsFor,
  getFixturePack,
  oppositionClipSectionLabel,
  placeholder13421,
  placeholder14123,
  placeholder14231,
  placeholder1433,
  placeholder352,
  placeholder4312,
  placeholder442,
  placeholder532,
  placeholderPlayersForSystem,
} from './opponents/helpers';

/** Primavera 2 Girone B + Coppa Italia (Spezia, Bari) + UYL league-phase opponents. */
const OPPONENTS: OppositionOpponent[] = [
  ascoliOpponent,
  avellinoOpponent,
  bariOpponent,
  beneventoOpponent,
  catanzaroOpponent,
  cosenzaOpponent,
  frosinoneOpponent,
  latinaOpponent,
  monopoliOpponent,
  palermoOpponent,
  perugiaOpponent,
  pescaraOpponent,
  pisaOpponent,
  salernitanaOpponent,
  speziaOpponent,
  arsenalOpponent,
  villarrealOpponent,
  bodoGlimtOpponent,
  portoOpponent,
  manCityOpponent,
  clubBruggeOpponent,
];

export function getAllOpponents(): OppositionOpponent[] {
  return [...OPPONENTS].sort((a, b) => a.shortName.localeCompare(b.shortName));
}

export function getOpponentsByCompetition(
  competitionId: OppositionCompetitionId
): OppositionOpponent[] {
  return getAllOpponents().filter((o) => o.competitions.includes(competitionId));
}

export function isPrimavera2TeamId(id: string): boolean {
  return Boolean(
    OPPONENTS.find((o) => o.id === id)?.competitions.includes('primavera2')
  );
}

export function getOpponentBySlug(slug: string): OppositionOpponent | undefined {
  return OPPONENTS.find((o) => o.slug === slug);
}

export function getOurFixturesVsOpponent(opponent: OppositionOpponent) {
  const needle = opponent.shortName.toLowerCase();
  return getAllMatches()
    .filter(
      (m) =>
        m.homeTeam.toLowerCase() === needle ||
        m.awayTeam.toLowerCase() === needle
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * How many reference-match slots to show for a fixture.
 * UYL + first 15 Primavera 2 games: 3 (theirs only).
 * Later Primavera 2 (return) / Coppa: 4 (includes “how we played them” slot).
 */
export function referenceMatchSlotLimit(
  match: Pick<MatchSummary, 'competitionId' | 'slug'> | null
): number {
  if (!match) return OPPOSITION_BASE_REFERENCE_MATCHES;
  if (match.competitionId === 'uefaYouthLeague') {
    return OPPOSITION_BASE_REFERENCE_MATCHES;
  }
  if (match.competitionId === 'primavera2') {
    const firstFifteen = getAllMatches()
      .filter((m) => m.competitionId === 'primavera2')
      .sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug))
      .slice(0, 15);
    if (firstFifteen.some((m) => m.slug === match.slug)) {
      return OPPOSITION_BASE_REFERENCE_MATCHES;
    }
    return OPPOSITION_MAX_REFERENCE_MATCHES;
  }
  return OPPOSITION_MAX_REFERENCE_MATCHES;
}

export function isNapoliHomeVsOpponent(
  match: MatchSummary,
  opponent: OppositionOpponent
): boolean {
  return match.homeTeam.toLowerCase() !== opponent.shortName.toLowerCase();
}

export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Earliest upcoming official fixture vs a listed opponent. */
export function getNextOppositionTarget(today = todayIsoDate()): {
  opponent: OppositionOpponent;
  match: MatchSummary;
} | null {
  let best: { opponent: OppositionOpponent; match: MatchSummary } | null = null;
  for (const opponent of getAllOpponents()) {
    for (const match of getOurFixturesVsOpponent(opponent)) {
      if (match.date < today) continue;
      if (!best || match.date < best.match.date) {
        best = { opponent, match };
      }
    }
  }
  return best;
}

/** Upcoming Primavera 2 fixtures vs listed opponents, soonest first. */
export function getUpcomingPrimavera2Targets(today = todayIsoDate()): {
  opponent: OppositionOpponent;
  match: MatchSummary;
}[] {
  const out: { opponent: OppositionOpponent; match: MatchSummary }[] = [];
  for (const opponent of getOpponentsByCompetition('primavera2')) {
    for (const match of getOurFixturesVsOpponent(opponent)) {
      if (match.competitionId !== 'primavera2') continue;
      if (match.date < today) continue;
      if (match.score != null) continue;
      out.push({ opponent, match });
    }
  }
  return out.sort(
    (a, b) => a.match.date.localeCompare(b.match.date) || a.match.slug.localeCompare(b.match.slug)
  );
}
