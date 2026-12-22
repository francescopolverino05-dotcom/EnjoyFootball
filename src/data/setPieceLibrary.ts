import type { VideoClip } from '../types/match';
import type { OppositionPhaseClip } from '../types/opposition';
import { MATCH_CLIP_GROUPS } from '../i18n/clipLabels';
import { getAllMatchData } from './matches';
import { getAllOpponents } from './opposition';
import type { OppositionSetPieces } from './setPieces';

export type SetPieceTeam = 'napoli' | 'opponent';
export type SetPieceKind = 'corner' | 'freeKick';
export type SetPieceSide = 'offensive' | 'defensive';
export type SetPieceSource = 'match' | 'scouting';

export interface SetPieceClipItem {
  id: string;
  team: SetPieceTeam;
  matchSlug: string;
  matchLabel: string;
  opponent: string;
  opponentSlug: string;
  date: string;
  kind: SetPieceKind;
  /** Side from Napoli's perspective. */
  napoliSide: SetPieceSide;
  source: SetPieceSource;
  sequence: number;
  clip: VideoClip;
}

export interface OpponentSetPiecePack {
  slug: string;
  name: string;
  data: OppositionSetPieces;
}

const SET_PIECE_SECTIONS = new Set(MATCH_CLIP_GROUPS.setPieces);
const LIBRARY_SECTIONS = new Set([
  'attacking-corners',
  'defending-corners',
  'attacking-free-kicks',
  'defending-free-kicks',
]);

function isNapoliTeam(id: string, name: string): boolean {
  return id === 'u19' || id === 'napoli' || /napoli/i.test(name);
}

function vimeoId(url: string | undefined): string | undefined {
  const match = String(url || '').match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match?.[1];
}

function classifyMatchClip(
  clip: VideoClip
): { kind: SetPieceKind; side: SetPieceSide } | null {
  const section = clip.section ?? clip.labels[0] ?? '';
  if (section === 'attacking-corners') return { kind: 'corner', side: 'offensive' };
  if (section === 'defending-corners') return { kind: 'corner', side: 'defensive' };
  if (section === 'attacking-free-kicks') return { kind: 'freeKick', side: 'offensive' };
  if (section === 'defending-free-kicks') return { kind: 'freeKick', side: 'defensive' };
  return null;
}

function classifyOpponentClip(
  clip: OppositionPhaseClip
): { kind: SetPieceKind; opponentSide: SetPieceSide } | null {
  if (clip.section === 'attacking-corners') return { kind: 'corner', opponentSide: 'offensive' };
  if (clip.section === 'defending-corners') return { kind: 'corner', opponentSide: 'defensive' };
  if (clip.section === 'attacking-free-kicks') {
    return { kind: 'freeKick', opponentSide: 'offensive' };
  }
  if (clip.section === 'defending-free-kicks') {
    return { kind: 'freeKick', opponentSide: 'defensive' };
  }
  return null;
}

function clipSort(a: { minute?: number; second?: number }, b: { minute?: number; second?: number }): number {
  return (a.minute ?? 0) * 60 + (a.second ?? 0) - ((b.minute ?? 0) * 60 + (b.second ?? 0));
}

function opponentClipAsVideo(clip: OppositionPhaseClip): VideoClip {
  return {
    id: clip.id,
    title: clip.title,
    comments: clip.comments ?? clip.title,
    minute: 0,
    videoFile: clip.videoFile,
    section: clip.section as VideoClip['section'],
    labels: [clip.section as VideoClip['labels'][number]],
    tags: clip.tags,
  };
}

function scoutVideoIds(): Set<string> {
  const ids = new Set<string>();
  for (const opponent of getAllOpponents()) {
    for (const clip of opponent.clips ?? []) {
      const id = vimeoId(clip.videoFile);
      if (id) ids.add(id);
    }
  }
  return ids;
}

let napoliCache: SetPieceClipItem[] | undefined;
let opponentCache: SetPieceClipItem[] | undefined;

export function listNapoliSetPieceClips(): SetPieceClipItem[] {
  if (napoliCache) return napoliCache;
  const scoutIds = scoutVideoIds();
  const items: SetPieceClipItem[] = [];

  for (const match of getAllMatchData()) {
    const opponentIsHome = !isNapoliTeam(match.homeTeam.id, match.homeTeam.shortName);
    const opponentName = opponentIsHome ? match.homeTeam.shortName : match.awayTeam.shortName;
    const opponentSlug = opponentIsHome ? match.homeTeam.id : match.awayTeam.id;
    const clips = (match.clips ?? []).filter((clip) => {
      const classified = classifyMatchClip(clip);
      if (!classified) return false;
      const id = vimeoId(clip.videoFile);
      // Opposition scout reels stored on a match page are not Napoli match set pieces.
      if (id && scoutIds.has(id)) return false;
      return true;
    });
    if (clips.length === 0) continue;

    const grouped = new Map<string, VideoClip[]>();
    for (const clip of clips) {
      const classified = classifyMatchClip(clip)!;
      const key = `${classified.kind}:${classified.side}`;
      const list = grouped.get(key) ?? [];
      list.push(clip);
      grouped.set(key, list);
    }
    for (const list of grouped.values()) list.sort(clipSort);

    for (const clip of [...clips].sort(clipSort)) {
      const classified = classifyMatchClip(clip)!;
      const key = `${classified.kind}:${classified.side}`;
      const sequence = (grouped.get(key) ?? []).findIndex((item) => item.id === clip.id) + 1;
      items.push({
        id: `${match.slug}:${clip.id}`,
        team: 'napoli',
        matchSlug: match.slug,
        matchLabel: `${match.homeTeam.shortName}–${match.awayTeam.shortName}`,
        opponent: opponentName,
        opponentSlug,
        date: match.date,
        kind: classified.kind,
        napoliSide: classified.side,
        source: 'match',
        sequence,
        clip,
      });
    }
  }

  napoliCache = items.sort(
    (a, b) => b.date.localeCompare(a.date) || a.sequence - b.sequence
  );
  return napoliCache;
}

export function listOpponentSetPieceClips(): SetPieceClipItem[] {
  if (opponentCache) return opponentCache;
  const items: SetPieceClipItem[] = [];
  const napoliMatchClips = listNapoliSetPieceClips();
  const opponents = getAllOpponents();

  for (const opponent of opponents) {
    const scoutIds = new Set(
      (opponent.clips ?? []).map((clip) => vimeoId(clip.videoFile)).filter(Boolean)
    );

    for (const clip of opponent.clips ?? []) {
      const classified = classifyOpponentClip(clip);
      if (!classified) continue;
      items.push({
        id: `${opponent.slug}:scout:${clip.id}`,
        team: 'opponent',
        matchSlug: opponent.slug,
        matchLabel: opponent.shortName,
        opponent: opponent.shortName,
        opponentSlug: opponent.slug,
        date: '',
        kind: classified.kind,
        napoliSide: classified.opponentSide === 'offensive' ? 'defensive' : 'offensive',
        source: 'scouting',
        sequence: 0,
        clip: opponentClipAsVideo(clip),
      });
    }

    for (const item of napoliMatchClips) {
      if (item.opponentSlug !== opponent.slug && item.opponent !== opponent.shortName) continue;
      const id = vimeoId(item.clip.videoFile);
      if (id && scoutIds.has(id)) continue;
      items.push({
        ...item,
        id: `${opponent.slug}:match:${item.id}`,
        team: 'opponent',
        source: 'match',
      });
    }
  }

  opponentCache = items;
  return opponentCache;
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

function titleSequence(item: SetPieceClipItem): number | undefined {
  if (item.source !== 'scouting') return undefined;
  const title =
    typeof item.clip.title === 'string'
      ? item.clip.title
      : `${item.clip.title.it} ${item.clip.title.en}`;
  const match = title.match(/^(?:angolo|punizione|corner|free kick)\s+(\d+)/i);
  return match ? Number(match[1]) : undefined;
}

export function numberSetPieceClips(
  items: SetPieceClipItem[],
  sideFor: (item: SetPieceClipItem) => SetPieceSide
): SetPieceClipItem[] {
  const grouped = new Map<string, SetPieceClipItem[]>();
  for (const item of items) {
    const key = `${item.matchSlug}:${item.kind}:${sideFor(item)}:${item.source}`;
    const list = grouped.get(key) ?? [];
    list.push(item);
    grouped.set(key, list);
  }
  for (const list of grouped.values()) {
    list.sort((a, b) => {
      if (a.source !== b.source) return a.source === 'match' ? -1 : 1;
      return b.date.localeCompare(a.date) || clipSort(a.clip, b.clip);
    });
    list.forEach((item, index) => {
      item.sequence = titleSequence(item) ?? index + 1;
    });
    const used = new Set<number>();
    list.forEach((item, index) => {
      if (used.has(item.sequence)) item.sequence = index + 1;
      used.add(item.sequence);
    });
  }
  return items;
}

export function matchHasSetPieceClips(clips: VideoClip[] | undefined): boolean {
  return (clips ?? []).some((clip) => {
    const section = clip.section ?? clip.labels[0];
    return section != null && SET_PIECE_SECTIONS.has(section);
  });
}

export function isLibrarySetPieceSection(section: string | undefined): boolean {
  return section != null && LIBRARY_SECTIONS.has(section);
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
