import type { MatchSummary } from '../types/match';
import type { OppositionOpponent } from '../types/opposition';
import { activeSuspension } from '../utils/availability';
import { getFixturePack, todayIsoDate } from './opposition';

export type ReadinessKey =
  | 'report'
  | 'squad'
  | 'tapes'
  | 'formations'
  | 'setPieces'
  | 'discipline';

export interface ReadinessItem {
  key: ReadinessKey;
  ready: boolean;
}

function hasSetPieces(opponent: OppositionOpponent): boolean {
  const data = opponent.setPieces;
  if (!data) return false;
  return Boolean(
    data.corners ||
      data.freeKicks ||
      (data.keyNotes && data.keyNotes.length > 0)
  );
}

function packHasReport(pack: ReturnType<typeof getFixturePack>): boolean {
  return pack.reportItems.length > 0 || (pack.writtenReports ?? []).length > 0;
}

function hasScoutReport(
  opponent: OppositionOpponent,
  matchSlug: string | null
): boolean {
  const pack = getFixturePack(opponent, matchSlug);
  if (packHasReport(pack)) return true;
  if (Object.values(opponent.fixturePacks).some(packHasReport)) return true;
  return (opponent.scoutedFormations ?? []).some((formation) => {
    const notes = formation.notes;
    if (!notes) return false;
    if (typeof notes === 'string') return notes.trim().length > 0;
    return Boolean(notes.en?.trim() || notes.it?.trim());
  });
}

function hasReferenceTapes(
  opponent: OppositionOpponent,
  matchSlug: string | null
): boolean {
  const pack = getFixturePack(opponent, matchSlug);
  if (pack.referenceMatches.length > 0) return true;
  return Object.values(opponent.fixturePacks).some(
    (item) => item.referenceMatches.length > 0
  );
}

/** Ready vs missing scout items for one opponent + fixture. */
export function opponentReadiness(
  opponent: OppositionOpponent,
  match: Pick<MatchSummary, 'slug'> | null
): ReadinessItem[] {
  const scouted = opponent.scoutedFormations?.length ?? 0;
  return [
    { key: 'report', ready: hasScoutReport(opponent, match?.slug ?? null) },
    { key: 'squad', ready: opponent.squad.length > 0 },
    { key: 'tapes', ready: hasReferenceTapes(opponent, match?.slug ?? null) },
    {
      key: 'formations',
      ready: scouted >= 3 || Boolean(opponent.squadDepth),
    },
    { key: 'setPieces', ready: hasSetPieces(opponent) },
    {
      key: 'discipline',
      ready: opponent.squad.length > 0,
    },
  ];
}

export function opponentSuspensions(
  opponent: OppositionOpponent,
  today = todayIsoDate()
) {
  return opponent.squad.flatMap((player) => {
    const suspension = activeSuspension(player, today);
    return suspension ? [{ player, suspension }] : [];
  });
}

export function opponentDiffidati(opponent: OppositionOpponent) {
  return opponent.squad.filter((player) => player.diffida);
}
