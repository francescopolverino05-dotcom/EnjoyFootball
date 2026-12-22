import type { OppositionSetPieces } from '../data/setPieces';
import type { OppositionClipSectionId } from '../i18n/oppositionClipSections';
import type { Localized } from '../i18n/translations';
import type { AnalysisVideo, PitchPlayer } from './match';
import type { MatchCompetitionId } from './match';
/** Competitions that have an Opposition directory (no Friendlies). */
export type OppositionCompetitionId = Extract<
  MatchCompetitionId,
  'primavera2' | 'coppaItalia' | 'uefaYouthLeague'
>;

/** Max reference tapes when the return-fixture “how we played them” slot applies. */
export const OPPOSITION_MAX_REFERENCE_MATCHES = 4;

/** Default: three recent games of theirs (no 4th return-fixture slot). */
export const OPPOSITION_BASE_REFERENCE_MATCHES = 3;

/** A ban from the Giudice Sportivo (official C.U.) that keeps a player out of upcoming games. */
export interface OppositionSuspension {
  /** Giornate effettive of the ban as published. */
  matches: number;
  /** ISO date of the last game the player misses (the tag disappears after that day). */
  through?: string;
  reason?: Localized;
  /** Official document the ban comes from (shown as a tooltip only). */
  source?: string;
}

export interface OppositionSquadPlayer {
  number?: number | null;
  name: string;
  position?: string;
  isGk?: boolean;
  /** Birth year (e.g. 2008). */
  birthYear?: number | null;
  /** Full date of birth as ISO YYYY-MM-DD, when known. */
  dateOfBirth?: string;
  /** Preferred foot as written on scout sheet (Destro / Sinistro / Ambidestro). */
  preferredFoot?: string;
  /** Height in cm. */
  heightCm?: number | null;
  /** Currently suspended (red tag, shown as unavailable). */
  suspension?: OppositionSuspension;
  /** Under warning (diffidato): one more yellow means a ban. Still available. */
  diffida?: boolean;
}

/** Structured substitution from a scouted XI (preferred over parsing notes). */
export interface OppositionFormationSub {
  playerIn: string;
  playerOut?: string;
  minute?: string;
  role?: string;
}

/** Named scouted XI (recent game or combined). */
export interface OppositionScoutedFormation {
  id: string;
  label: Localized;
  system: string;
  players: PitchPlayer[];
  notes?: Localized;
  /** Structured subs when known; OpponentPage falls back to parseSubs(notes). */
  subs?: OppositionFormationSub[];
}

/** One player in a depth slot, ordered by starts in that role. */
export interface OppositionDepthPlayer {
  name: string;
  /** Starts in this mapped slot across the scouted recent XIs. */
  starts: number;
}

/** Positional depth for a mapped system (e.g. combined last-3 XI into 3-4-2-1). */
export interface OppositionSquadDepthSlot {
  role: string;
  /** Pitch position (same coordinate system as PitchPlayer). */
  top: string;
  left: string;
  /** Optional shirt shown on the token, overriding the Primavera 2 position map. */
  shirt?: number;
  players: OppositionDepthPlayer[];
}

export interface OppositionSquadDepth {
  system: string;
  note?: Localized;
  slots: OppositionSquadDepthSlot[];
}

/** Games represented in a depth chart (sum of starts in the fullest slot). */
export function squadDepthMatchCount(depth: OppositionSquadDepth): number {
  return Math.max(0, ...depth.slots.map((s) => s.players.reduce((n, p) => n + p.starts, 0)));
}

export interface OppositionReferenceMatch {
  id: string;
  date?: string;
  title: Localized;
  competition?: Localized;
  score?: string;
  notes?: Localized;
  videoFile?: string;
}

export type GkShotType = 'outside-box' | 'inside-box' | 'penalty' | 'free-kick';
export type GkFootSide = 'left' | 'right';
export type GkFootZone = 'inside' | 'laces' | 'toe' | 'outside';
export type GkShotOutcome = 'goal' | 'saved' | 'off-target' | 'woodwork';

/** One finishing action, plotted on the pitch and (when known) the goal. */
export interface GkShot {
  id: string;
  title: Localized;
  videoFile?: string;
  type: GkShotType;
  /** 0 = left touchline, 100 = right, attacking toward the goal at the top. Omit if location unknown. */
  pitchX?: number;
  /** 0 = far from goal, 100 = goal line. Omit if location unknown. */
  pitchY?: number;
  /** 0 = left post, 100 = right post. Omit when goal target was not recorded. */
  goalX?: number;
  /** 0 = crossbar, 100 = ground. Off-target shots may sit outside 0–100. Omit when not recorded. */
  goalY?: number;
  /** Finish result, when recorded. */
  outcome?: GkShotOutcome;
  /** Which foot; omit for headers or when side was not recorded. */
  foot?: GkFootSide;
  /** Part of the foot (inside / laces / toe / outside). Omit when not recorded. */
  footZone?: GkFootZone;
  /** Set when the finish was with the head (no foot shading). */
  body?: 'head';
}

export interface GkStrikerClip {
  id: string;
  title: Localized;
  videoFile: string;
  comments?: Localized;
}

export interface GkStrikerProfile {
  id: string;
  name: string;
  number?: number | null;
  /** Visual draft only — not a real scouted player. */
  isSample?: boolean;
  shots: GkShot[];
  /** Individual finishing / movement clips for this striker. */
  clips: GkStrikerClip[];
}

/** Phase clip in the opposition library (tactical labels). */
export interface OppositionPhaseClip {
  id: string;
  title: Localized;
  comments?: Localized;
  videoFile: string;
  section: OppositionClipSectionId;
  tags?: string[];
}

/** Scout pack tied to one of *our* fixtures vs this club. */
export interface OppositionFixturePack {
  referenceMatches: OppositionReferenceMatch[];
  /** Written notes and/or video reports for this fixture. */
  reportItems: AnalysisVideo[];
  /** Staff written report (PDF) for this fixture. */
  writtenReports?: AnalysisVideo[];
}

/** One player on a raw match sheet, keyed by shirt number (role mapping pending). */
export interface OppositionLineupEntry {
  shirt: number;
  name: string;
  starter: boolean;
}

/** Recent game of theirs with raw line-up (before formation mapping). */
export interface OppositionRecentMatch {
  id: string;
  date: string;
  matchday?: number;
  label: Localized;
  score: string;
  notes: Localized;
  lineup: OppositionLineupEntry[];
}

export interface OppositionOpponent {
  /** Corners + free kicks diagrams (Area Piazzati tab). Omit = empty layout. */
  setPieces?: OppositionSetPieces;
  id: string;
  slug: string;
  name: Localized;
  shortName: string;
  logo: string;
  competitions: OppositionCompetitionId[];
  /** Primary shape shown first (e.g. 1-4-3-3). */
  formationSystem: string;
  /** Extra shapes when they rotate systems (e.g. 1-4-2-3-1). */
  alternateFormationSystems?: string[];
  starters: PitchPlayer[];
  /** Full named XIs for recent games / combined XI (shown on Formation tab). */
  scoutedFormations?: OppositionScoutedFormation[];
  /** Hide the pitch until the shirt-to-role mapping is known. */
  formationPending?: boolean;
  /** Recent games with raw XIs by shirt number. */
  recentMatches?: OppositionRecentMatch[];
  /** Depth chart from recent XIs mapped onto the primary system. */
  squadDepth?: OppositionSquadDepth;
  /**
   * When set, used for the most-subbed-on table/PDF instead of parsing
   * scouted-formation notes (e.g. counts from more sheets than the last XIs shown).
   */
  mostSubAppearances?: { name: string; count: number; role?: string }[];
  substitutes: OppositionSquadPlayer[];
  squad: OppositionSquadPlayer[];
  /** Club clip library (tactical phases). Not copied per fixture. */
  clips: OppositionPhaseClip[];
  /** Individual strikers for shot maps and finishing analysis. */
  gkStrikers: GkStrikerProfile[];
  /** Keyed by our match slug (e.g. campionato-avellino-vs-u19). */
  fixturePacks: Record<string, OppositionFixturePack>;
}
