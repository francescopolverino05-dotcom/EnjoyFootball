import type { PitchPlayer } from '../../types/match';
import type {
  OppositionCompetitionId,
  OppositionFixturePack,
  OppositionOpponent,
} from '../../types/opposition';
import {
  OPPOSITION_CLIP_SECTION_LABELS,
  type OppositionClipSectionId,
} from '../../i18n/oppositionClipSections';

export const OPPOSITION_COMPETITION_ORDER: OppositionCompetitionId[] = [
  'primavera2',
  'coppaItalia',
  'uefaYouthLeague',
];

/** Empty 1-4-3-3 slots so the pitch is visible before a scouted XI exists. */
export function placeholder1433(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'RB', teamId, top: '22%', left: '18%' },
    { number: 4, name: 'CB', teamId, top: '20%', left: '38%' },
    { number: 5, name: 'CB', teamId, top: '20%', left: '62%' },
    { number: 3, name: 'LB', teamId, top: '22%', left: '82%' },
    { number: 6, name: 'CM', teamId, top: '42%', left: '28%' },
    { number: 8, name: 'CM', teamId, top: '40%', left: '50%' },
    { number: 10, name: 'CM', teamId, top: '42%', left: '72%' },
    { number: 7, name: 'RW', teamId, top: '68%', left: '22%' },
    { number: 9, name: 'ST', teamId, top: '78%', left: '50%' },
    { number: 11, name: 'LW', teamId, top: '68%', left: '78%' },
  ];
}

/** Empty 1-4-1-2-3 (4-3-3 with a holding midfielder). */
export function placeholder14123(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'LB', teamId, top: '22%', left: '18%' },
    { number: 5, name: 'CB', teamId, top: '20%', left: '38%' },
    { number: 6, name: 'CB', teamId, top: '20%', left: '62%' },
    { number: 3, name: 'RB', teamId, top: '22%', left: '82%' },
    { number: 4, name: 'CDM', teamId, top: '38%', left: '50%' },
    { number: 10, name: 'CM', teamId, top: '50%', left: '32%' },
    { number: 8, name: 'CM', teamId, top: '50%', left: '68%' },
    { number: 7, name: 'LW', teamId, top: '68%', left: '18%' },
    { number: 9, name: 'ST', teamId, top: '78%', left: '50%' },
    { number: 11, name: 'RW', teamId, top: '68%', left: '82%' },
  ];
}

/** Empty 1-4-2-3-1 slots (double pivot + attacking mid three). */
export function placeholder14231(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'RB', teamId, top: '22%', left: '18%' },
    { number: 4, name: 'CB', teamId, top: '20%', left: '38%' },
    { number: 5, name: 'CB', teamId, top: '20%', left: '62%' },
    { number: 3, name: 'LB', teamId, top: '22%', left: '82%' },
    { number: 6, name: 'CDM', teamId, top: '40%', left: '36%' },
    { number: 8, name: 'CDM', teamId, top: '40%', left: '64%' },
    { number: 7, name: 'RW', teamId, top: '60%', left: '20%' },
    { number: 10, name: 'CAM', teamId, top: '58%', left: '50%' },
    { number: 11, name: 'LW', teamId, top: '60%', left: '80%' },
    { number: 9, name: 'ST', teamId, top: '78%', left: '50%' },
  ];
}

/** Empty 4-4-2 slots. */
export function placeholder442(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'LB', teamId, top: '22%', left: '18%' },
    { number: 4, name: 'CB', teamId, top: '20%', left: '38%' },
    { number: 5, name: 'CB', teamId, top: '20%', left: '62%' },
    { number: 3, name: 'RB', teamId, top: '22%', left: '82%' },
    { number: 7, name: 'LM', teamId, top: '48%', left: '18%' },
    { number: 6, name: 'CM', teamId, top: '45%', left: '38%' },
    { number: 8, name: 'CM', teamId, top: '45%', left: '62%' },
    { number: 11, name: 'RM', teamId, top: '48%', left: '82%' },
    { number: 9, name: 'ST', teamId, top: '75%', left: '38%' },
    { number: 10, name: 'ST', teamId, top: '75%', left: '62%' },
  ];
}

/** Empty 4-3-1-2 slots (back four, mid three, 10, two strikers).
 * Pitch attacks downward: team-left = screen-right. #2 RB, #3 LB.
 */
export function placeholder4312(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'RB', teamId, top: '22%', left: '18%' },
    { number: 5, name: 'RCB', teamId, top: '20%', left: '38%' },
    { number: 6, name: 'LCB', teamId, top: '20%', left: '62%' },
    { number: 3, name: 'LB', teamId, top: '22%', left: '82%' },
    { number: 7, name: 'RCM', teamId, top: '42%', left: '28%' },
    { number: 4, name: 'CDM', teamId, top: '38%', left: '50%' },
    { number: 8, name: 'LCM', teamId, top: '42%', left: '72%' },
    { number: 10, name: 'CAM', teamId, top: '58%', left: '50%' },
    { number: 9, name: 'RST', teamId, top: '75%', left: '38%' },
    { number: 11, name: 'LST', teamId, top: '75%', left: '62%' },
  ];
}

/**
 * Empty 1-3-4-2-1 (back three + wing-backs, double pivot, two 10s, 9).
 * Pitch attacks downward: team-left = screen-right.
 */
export function placeholder13421(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'RCB', teamId, top: '20%', left: '28%' },
    { number: 4, name: 'CB', teamId, top: '18%', left: '50%' },
    { number: 5, name: 'LCB', teamId, top: '20%', left: '72%' },
    { number: 11, name: 'RWB', teamId, top: '38%', left: '12%' },
    { number: 16, name: 'LWB', teamId, top: '38%', left: '88%' },
    { number: 8, name: 'RCM', teamId, top: '42%', left: '38%' },
    { number: 6, name: 'LCM', teamId, top: '42%', left: '62%' },
    { number: 28, name: 'RW', teamId, top: '62%', left: '28%' },
    { number: 15, name: 'LW', teamId, top: '62%', left: '72%' },
    { number: 9, name: 'ST', teamId, top: '78%', left: '50%' },
  ];
}

/** Empty 1-5-3-2 slots (wing-backs, back three, mid three, two strikers).
 * Pitch attacks downward: team-left = screen-right.
 */
export function placeholder532(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', role: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'RWB', role: 'RWB', teamId, top: '32%', left: '10%' },
    { number: 5, name: 'RCB', role: 'RCB', teamId, top: '20%', left: '30%' },
    { number: 6, name: 'CB', role: 'CB', teamId, top: '18%', left: '50%' },
    { number: 4, name: 'LCB', role: 'LCB', teamId, top: '20%', left: '70%' },
    { number: 3, name: 'LWB', role: 'LWB', teamId, top: '32%', left: '90%' },
    { number: 8, name: 'RCM', role: 'RCM', teamId, top: '48%', left: '30%' },
    { number: 7, name: 'CM', role: 'CM', teamId, top: '44%', left: '50%' },
    { number: 10, name: 'LCM', role: 'LCM', teamId, top: '48%', left: '70%' },
    { number: 9, name: 'RS', role: 'RS', teamId, top: '74%', left: '40%' },
    { number: 11, name: 'LS', role: 'LS', teamId, top: '74%', left: '60%' },
  ];
}

/** Empty 1-3-5-2 slots (back three, wing-backs, mid three, two strikers).
 * Pitch attacks downward: team-left = screen-right.
 */
export function placeholder352(teamId: string): PitchPlayer[] {
  return [
    { number: 1, name: 'GK', role: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 5, name: 'RCB', role: 'RCB', teamId, top: '20%', left: '30%' },
    { number: 6, name: 'CB', role: 'CB', teamId, top: '18%', left: '50%' },
    { number: 4, name: 'LCB', role: 'LCB', teamId, top: '20%', left: '70%' },
    { number: 2, name: 'RWB', role: 'RWB', teamId, top: '44%', left: '10%' },
    { number: 3, name: 'LWB', role: 'LWB', teamId, top: '44%', left: '90%' },
    { number: 8, name: 'RCM', role: 'RCM', teamId, top: '50%', left: '32%' },
    { number: 7, name: 'CM', role: 'CM', teamId, top: '40%', left: '50%' },
    { number: 10, name: 'LCM', role: 'LCM', teamId, top: '50%', left: '68%' },
    { number: 9, name: 'RS', role: 'RS', teamId, top: '74%', left: '40%' },
    { number: 11, name: 'LS', role: 'LS', teamId, top: '74%', left: '60%' },
  ];
}

export function placeholderPlayersForSystem(
  system: string,
  teamId: string
): PitchPlayer[] {
  const key = system.trim().replace(/–/g, '-');
  if (key === '1-4-2-3-1' || key === '4-2-3-1') {
    return placeholder14231(teamId);
  }
  if (key === '1-4-1-2-3' || key === '4-1-2-3' || key === '4-3-3') {
    return placeholder14123(teamId);
  }
  if (key === '1-4-3-1-2' || key === '4-3-1-2') {
    return placeholder4312(teamId);
  }
  if (key === '1-4-4-2' || key === '4-4-2') {
    return placeholder442(teamId);
  }
  if (key === '1-5-3-2' || key === '5-3-2') {
    return placeholder532(teamId);
  }
  if (key === '1-3-5-2' || key === '3-5-2') {
    return placeholder352(teamId);
  }
  if (key === '1-3-4-2-1' || key === '3-4-2-1') {
    return placeholder13421(teamId);
  }
  return placeholder1433(teamId);
}

export function formationSystemsFor(opponent: OppositionOpponent): string[] {
  const alts = opponent.alternateFormationSystems ?? [];
  return [opponent.formationSystem, ...alts].filter(Boolean);
}

export function club(
  id: string,
  shortName: string,
  competitions: OppositionCompetitionId[],
  formationSystem = '1-4-3-3',
  alternateFormationSystems?: string[]
): OppositionOpponent {
  return {
    id,
    slug: id,
    name: { en: shortName, it: shortName },
    shortName,
    logo: `logos/${id}.png`,
    competitions,
    formationSystem,
    ...(alternateFormationSystems?.length
      ? { alternateFormationSystems }
      : {}),
    starters: [],
    substitutes: [],
    squad: [],
    clips: [],
    gkStrikers: [],
    fixturePacks: {},
  };
}

export const EMPTY_FIXTURE_PACK: OppositionFixturePack = {
  referenceMatches: [],
  reportItems: [],
};

export function getFixturePack(
  opponent: OppositionOpponent,
  matchSlug: string | null
): OppositionFixturePack {
  if (!matchSlug) return EMPTY_FIXTURE_PACK;
  const pack = opponent.fixturePacks[matchSlug];
  if (!pack) return EMPTY_FIXTURE_PACK;
  return pack;
}

export function oppositionClipSectionLabel(id: OppositionClipSectionId) {
  return OPPOSITION_CLIP_SECTION_LABELS[id];
}
