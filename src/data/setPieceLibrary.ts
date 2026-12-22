import type { VideoClip } from '../types/match';
import { MATCH_CLIP_GROUPS } from '../i18n/clipLabels';
import { getAllMatchData } from './matches';
import { getAllOpponents } from './opposition';
import type { OppositionSetPieces } from './setPieces';

export type SetPieceTeam = 'napoli' | 'opponent';
export type SetPieceKind = 'corner' | 'freeKick' | 'other';
export type SetPieceSide = 'offensive' | 'defensive' | 'neutral';

export interface SetPieceClipItem {
  id: string;
  team: 'napoli';
  matchSlug: string;
  matchLabel: string;
  opponent: string;
  date: string;
  kind: SetPieceKind;
  side: SetPieceSide;
  sequence: number;
  clip: VideoClip;
}

export interface OpponentSetPiecePack {
  slug: string;
  name: string;
  data: OppositionSetPieces;
}

const SET_PIECE_SECTIONS = new Set(MATCH_CLIP_GROUPS.setPieces);

function isNapoliTeam(id: string, name: string): boolean {
  return id === 'u19' || id === 'napoli' || /napoli/i.test(name);
}

function classify(clip: VideoClip): { kind: SetPieceKind; side: SetPieceSide } {
  const section = clip.section ?? clip.labels[0] ?? '';
  if (section.includes('corner')) {
    return {
      kind: 'corner',
      side: section.startsWith('defending') ? 'defensive' : 'offensive',
    };
  }
  if (section.includes('free-kick')) {
    return {
      kind: 'freeKick',
      side: section.startsWith('defending') ? 'defensive' : 'offensive',
    };
  }
  const title = typeof clip.title === 'string' ? clip.title : `${clip.title.en} ${clip.title.it}`;
  if (/angolo|corner/i.test(title)) {
    return { kind: 'corner', side: 'neutral' };
  }
  if (/punizion|free kick/i.test(title)) {
    return { kind: 'freeKick', side: 'neutral' };
  }
  return { kind: 'other', side: 'neutral' };
}

function clipSort(a: VideoClip, b: VideoClip): number {
  return a.minute * 60 + (a.second ?? 0) - (b.minute * 60 + (b.second ?? 0));
}

let clipCache: SetPieceClipItem[] | undefined;

export function listNapoliSetPieceClips(): SetPieceClipItem[] {
  if (clipCache) return clipCache;
  const items: SetPieceClipItem[] = [];

  for (const match of getAllMatchData()) {
    const clips = (match.clips ?? []).filter((clip) => {
      const section = clip.section ?? clip.labels[0];
      return section != null && SET_PIECE_SECTIONS.has(section);
    });
    if (clips.length === 0) continue;

    const opponent = isNapoliTeam(match.homeTeam.id, match.homeTeam.shortName)
      ? match.awayTeam.shortName
      : match.homeTeam.shortName;
    const grouped = new Map<SetPieceKind, VideoClip[]>();
    for (const clip of clips) {
      const { kind } = classify(clip);
      const list = grouped.get(kind) ?? [];
      list.push(clip);
      grouped.set(kind, list);
    }
    for (const list of grouped.values()) list.sort(clipSort);

    for (const clip of [...clips].sort(clipSort)) {
      const { kind, side } = classify(clip);
      const sequence = (grouped.get(kind) ?? []).findIndex((item) => item.id === clip.id) + 1;
      items.push({
        id: `${match.slug}:${clip.id}`,
        team: 'napoli',
        matchSlug: match.slug,
        matchLabel: `${match.homeTeam.shortName}–${match.awayTeam.shortName}`,
        opponent,
        date: match.date,
        kind,
        side,
        sequence,
        clip,
      });
    }
  }

  clipCache = items.sort(
    (a, b) => b.date.localeCompare(a.date) || a.sequence - b.sequence
  );
  return clipCache;
}

export function listOpponentSetPiecePacks(): OpponentSetPiecePack[] {
  return getAllOpponents()
    .filter((opponent) => opponent.setPieces)
    .map((opponent) => ({
      slug: opponent.slug,
      name: opponent.shortName,
      data: opponent.setPieces!,
    }));
}

export function setPieceClipLabel(
  item: SetPieceClipItem,
  locale: 'en' | 'it',
  original: string
): string {
  if (item.kind === 'corner') {
    return locale === 'it' ? `Angolo ${item.sequence}` : `Corner ${item.sequence}`;
  }
  if (item.kind === 'freeKick') {
    return locale === 'it' ? `Punizione ${item.sequence}` : `Free kick ${item.sequence}`;
  }
  return original;
}

export function matchHasSetPieceClips(clips: VideoClip[] | undefined): boolean {
  return (clips ?? []).some((clip) => {
    const section = clip.section ?? clip.labels[0];
    return section != null && SET_PIECE_SECTIONS.has(section);
  });
}

/** Library URL for a match, including return fixtures that reuse first-leg clips. */
export function setPieceLibraryHref(match: {
  slug: string;
  clips?: VideoClip[];
  clipTabs?: { tabs: unknown[] };
  firstLegSlug?: string;
}): string | undefined {
  const clips = listNapoliSetPieceClips();
  if (clips.some((item) => item.matchSlug === match.slug)) {
    return `/set-pieces?team=napoli&match=${encodeURIComponent(match.slug)}`;
  }
  const firstLeg = match.firstLegSlug?.trim();
  if (firstLeg && clips.some((item) => item.matchSlug === firstLeg)) {
    return `/set-pieces?team=napoli&match=${encodeURIComponent(firstLeg)}`;
  }
  if (matchHasSetPieceClips(match.clips) || Boolean(match.clipTabs?.tabs.length)) {
    return '/set-pieces?team=napoli';
  }
  return undefined;
}
