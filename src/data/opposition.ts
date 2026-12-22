import type { PitchPlayer } from '../types/match';
import type { MatchSummary } from '../types/match';
import type {
  OppositionCompetitionId,
  OppositionFixturePack,
  OppositionOpponent,
} from '../types/opposition';
import {
  OPPOSITION_BASE_REFERENCE_MATCHES,
  OPPOSITION_MAX_REFERENCE_MATCHES,
} from '../types/opposition';
import { EMPTY_STRENGTHS_WEAKNESSES } from '../types/scoutNotes';
import { getAllMatches } from './matches';
import { manCitySetPiecesDraft } from './manCitySetPieces';
import { perugiaSetPiecesDraft } from './perugiaSetPieces';
import { perugiaGkStrikers } from './perugiaGkStrikers';
import {
  OPPOSITION_CLIP_SECTION_LABELS,
  type OppositionClipSectionId,
} from '../i18n/oppositionClipSections';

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

function club(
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
  strengthsWeaknesses: EMPTY_STRENGTHS_WEAKNESSES,
};

export function getFixturePack(
  opponent: OppositionOpponent,
  matchSlug: string | null
): OppositionFixturePack {
  if (!matchSlug) return EMPTY_FIXTURE_PACK;
  const pack = opponent.fixturePacks[matchSlug];
  if (!pack) return EMPTY_FIXTURE_PACK;
  return {
    ...pack,
    strengthsWeaknesses:
      pack.strengthsWeaknesses ?? EMPTY_STRENGTHS_WEAKNESSES,
  };
}

export function oppositionClipSectionLabel(id: OppositionClipSectionId) {
  return OPPOSITION_CLIP_SECTION_LABELS[id];
}

/** Primavera 2 Girone B + Coppa Italia (Spezia, Bari) + UYL league-phase opponents. */
const OPPONENTS: OppositionOpponent[] = [
  club('ascoli', 'Ascoli', ['primavera2'], '1-4-2-3-1'),
  club('avellino', 'Avellino', ['primavera2'], '1-4-3-3', ['1-4-2-3-1']),
  club('bari', 'Bari', ['primavera2', 'coppaItalia'], '1-4-3-1-2'),
  club('benevento', 'Benevento', ['primavera2']),
  club('catanzaro', 'Catanzaro', ['primavera2']),
  club('cosenza', 'Cosenza', ['primavera2']),
  club('frosinone', 'Frosinone', ['primavera2'], '1-4-2-3-1'),
  club('latina', 'Latina', ['primavera2']),
  club('monopoli', 'Monopoli', ['primavera2'], '1-5-3-2'),
  club('palermo', 'Palermo', ['primavera2']),
  club('perugia', 'Perugia', ['primavera2']),
  club('pescara', 'Pescara', ['primavera2']),
  club('pisa', 'Pisa', ['primavera2'], '4-4-2'),
  club('salernitana', 'Salernitana', ['primavera2']),
  club('spezia', 'Spezia', ['primavera2', 'coppaItalia']),
  club('arsenal', 'Arsenal', ['uefaYouthLeague'], '1-4-2-3-1'),
  club('villarreal', 'Villarreal', ['uefaYouthLeague'], '1-3-4-2-1'),
  club('bodo-glimt', 'Bodø/Glimt', ['uefaYouthLeague'], '1-4-3-3'),
  club('porto', 'Porto', ['uefaYouthLeague']),
  club('man-city', 'Manchester City', ['uefaYouthLeague']),
  club('club-brugge', 'Club Brugge', ['uefaYouthLeague']),
];

/** Arsenal UEFA U19 squad — Transfermarkt verein/41571 (season 26/27). */
const arsenal = OPPONENTS.find((o) => o.id === 'arsenal');
if (arsenal) {
  arsenal.starters = placeholder14231('arsenal').map((p) =>
    p.isGk ? { ...p, name: 'Porter', number: 1 } : p
  );
  arsenal.substitutes = [
    { name: 'Jack Talbot', position: 'GK', isGk: true },
  ];
  arsenal.squad = [
    { name: 'Jack Porter', position: 'GK', isGk: true },
    { name: 'Jack Talbot', position: 'GK', isGk: true },
    { name: 'Charlie Phillips', position: 'GK', isGk: true },
    { name: 'Marli Salmon', position: 'CB' },
    { name: 'Brayden Clarke', position: 'CB' },
    { name: 'Marcell Washington', position: 'LB' },
    { name: 'Josh Ogunnaike', position: 'LB' },
    { name: 'Joshua Tahou', position: 'LB' },
    { name: 'Callan Hamill', position: 'RB' },
    { name: 'Abraham Owusu-Gyasi', position: 'RB' },
    { name: 'Josiah King', position: 'RB' },
    { name: 'Ife Ibrahim', position: 'CDM' },
    { name: 'Teshaun Murisa', position: 'CDM' },
    { number: 97, name: 'Mikael Yetna', position: 'CM' },
    { name: 'Theo Julienne', position: 'CM' },
    { name: 'Maalik Hashi', position: 'CM' },
    { name: 'Demiane Agustien', position: 'CAM' },
    { number: 98, name: 'Luis Muñoz', position: 'CAM' },
    { name: 'Brando Bailey-Joseph', position: 'LW' },
    { name: 'Max Dowman', position: 'RW' },
    { name: 'Louis Zečević-John', position: 'RW' },
    { name: 'Andre Harriman-Annous', position: 'ST' },
    { name: "Ceadach O'Neill", position: 'ST' },
    { name: 'Marley Frohock', position: 'ST' },
    { number: 95, name: 'Jaden Maghoma', position: 'ST' },
  ];
}

/** Villarreal scouted XI — 3-4-2-1 / out-of-possession 5-3-2 vs Borussia Dortmund. */
const villarreal = OPPONENTS.find((o) => o.id === 'villarreal');
if (villarreal) {
  const dortmund = [
    {
      number: 1,
      name: 'Polo',
      teamId: 'villarreal',
      isGk: true,
      top: '8%',
      left: '50%',
    },
    {
      number: 2,
      name: 'Toni',
      teamId: 'villarreal',
      top: '20%',
      left: '28%',
    },
    {
      number: 4,
      name: 'Vergun',
      teamId: 'villarreal',
      top: '18%',
      left: '50%',
    },
    {
      number: 5,
      name: 'Anadon',
      teamId: 'villarreal',
      top: '20%',
      left: '72%',
    },
    {
      number: 11,
      name: 'Vivo',
      teamId: 'villarreal',
      top: '38%',
      left: '12%',
    },
    {
      number: 16,
      name: 'Llopis',
      teamId: 'villarreal',
      top: '38%',
      left: '88%',
    },
    {
      number: 8,
      name: 'Traore',
      teamId: 'villarreal',
      top: '42%',
      left: '38%',
    },
    {
      number: 6,
      name: 'Alcaide',
      teamId: 'villarreal',
      top: '42%',
      left: '62%',
    },
    {
      number: 28,
      name: 'Iker',
      teamId: 'villarreal',
      top: '62%',
      left: '28%',
    },
    {
      number: 15,
      name: 'Edu',
      teamId: 'villarreal',
      top: '62%',
      left: '72%',
    },
    {
      number: 9,
      name: 'Raul',
      teamId: 'villarreal',
      top: '78%',
      left: '50%',
    },
  ];
  villarreal.starters = dortmund;
  const elche = [
    {
      number: 1,
      name: 'Ursu',
      teamId: 'villarreal',
      isGk: true,
      top: '8%',
      left: '50%',
    },
    {
      number: 28,
      name: 'Luengo',
      teamId: 'villarreal',
      top: '22%',
      left: '18%',
    },
    {
      number: 2,
      name: 'Toni',
      teamId: 'villarreal',
      top: '20%',
      left: '38%',
    },
    {
      number: 24,
      name: 'Vergun',
      teamId: 'villarreal',
      top: '20%',
      left: '62%',
    },
    {
      number: 3,
      name: 'Pilili',
      teamId: 'villarreal',
      top: '22%',
      left: '82%',
    },
    {
      number: 7,
      name: 'Vivo',
      teamId: 'villarreal',
      top: '48%',
      left: '18%',
    },
    {
      number: 6,
      name: 'Ioan',
      teamId: 'villarreal',
      top: '45%',
      left: '38%',
    },
    {
      number: 22,
      name: 'Koné',
      teamId: 'villarreal',
      top: '45%',
      left: '62%',
    },
    {
      number: 10,
      name: 'Edu',
      teamId: 'villarreal',
      top: '48%',
      left: '82%',
    },
    {
      number: 19,
      name: 'Iker',
      teamId: 'villarreal',
      top: '75%',
      left: '38%',
    },
    {
      number: 20,
      name: 'Yuri',
      teamId: 'villarreal',
      top: '75%',
      left: '62%',
    },
  ];
  /**
   * Latest DH starting XI (broadcast graphic). 4-4-2 —
   * pitch attacks downward; team-right = screen-left.
   * Nicknames on pitch; full names in squad table.
   */
  const latest = [
    {
      number: 1,
      name: 'Ursu',
      teamId: 'villarreal',
      isGk: true,
      top: '8%',
      left: '50%',
    },
    {
      number: 28,
      name: 'Luengo',
      teamId: 'villarreal',
      top: '22%',
      left: '18%',
    },
    {
      number: 2,
      name: 'Toni',
      teamId: 'villarreal',
      top: '20%',
      left: '38%',
    },
    {
      number: 5,
      name: 'Juanma',
      teamId: 'villarreal',
      top: '20%',
      left: '62%',
    },
    {
      number: 23,
      name: 'Iván',
      teamId: 'villarreal',
      top: '22%',
      left: '82%',
    },
    {
      number: 7,
      name: 'Vivo',
      teamId: 'villarreal',
      top: '48%',
      left: '18%',
    },
    {
      number: 6,
      name: 'Ioan',
      teamId: 'villarreal',
      top: '45%',
      left: '38%',
    },
    {
      number: 22,
      name: 'Koné',
      teamId: 'villarreal',
      top: '45%',
      left: '62%',
    },
    {
      number: 11,
      name: 'Carrasco',
      teamId: 'villarreal',
      top: '48%',
      left: '82%',
    },
    {
      number: 9,
      name: 'Raul',
      teamId: 'villarreal',
      top: '75%',
      left: '38%',
    },
    {
      number: 17,
      name: 'Fode',
      teamId: 'villarreal',
      top: '75%',
      left: '62%',
    },
  ];
  /** 4-4-2 vs Murcia — pitch attacks downward; team-right = screen-left. */
  const murcia = [
    {
      number: 1,
      name: 'Ursu',
      teamId: 'villarreal',
      isGk: true,
      top: '8%',
      left: '50%',
    },
    {
      number: 28,
      name: 'Luengo',
      teamId: 'villarreal',
      top: '22%',
      left: '18%',
    },
    {
      number: 2,
      name: 'Toni',
      teamId: 'villarreal',
      top: '20%',
      left: '38%',
    },
    {
      number: 5,
      name: 'Juanma',
      teamId: 'villarreal',
      top: '20%',
      left: '62%',
    },
    {
      number: 24,
      name: 'Iván',
      teamId: 'villarreal',
      top: '22%',
      left: '82%',
    },
    {
      number: 7,
      name: 'Vivo',
      teamId: 'villarreal',
      top: '48%',
      left: '18%',
    },
    {
      number: 8,
      name: 'Jairo',
      teamId: 'villarreal',
      top: '45%',
      left: '38%',
    },
    {
      number: 6,
      name: 'Ioan',
      teamId: 'villarreal',
      top: '45%',
      left: '62%',
    },
    {
      number: 10,
      name: 'Edu',
      teamId: 'villarreal',
      top: '48%',
      left: '82%',
    },
    {
      number: 9,
      name: 'Raul',
      teamId: 'villarreal',
      top: '75%',
      left: '38%',
    },
    {
      number: 17,
      name: 'Fode',
      teamId: 'villarreal',
      top: '75%',
      left: '62%',
    },
  ];
  villarreal.alternateFormationSystems = ['1-4-4-2'];
  villarreal.starters = latest;
  /**
   * Depth = Castellón + Dortmund (mapped) + Elche + Murcia onto 4-4-2.
   * vs BVB: out-of-possession 5-3-2 (Toni RCB); when Vivo stepped up Toni slid to RB —
   * so Vivo’s Dortmund app counted at RM, and 1 of Toni’s 4 RCB apps moved to RB.
   * Elche ST: Iker (RST), Yuri (LST). Dortmund ST: Raul only (RST).
   * Vergun: 1× RCB (Dortmund CB) + 1× LCB (Elche).
   */
  villarreal.squadDepth = {
    system: '1-4-4-2',
    note: {
      en: 'Last 4 starting XIs (Castellón 4-4-2, Dortmund 3-4-2-1 / defensive 5-3-2, Elche 4-4-2, Murcia 4-4-2) mapped onto 4-4-2. vs BVB Toni stayed RCB in the back five; when Vivo stepped into midfield Toni covered RB — Vivo’s Dortmund start counted at RM, one Toni start at RB. Order = most starts in that slot. Short display names on pitch; full names in the squad table.',
      it: 'Ultime 4 formazioni (Castellón 4-4-2, Dortmund 3-4-2-1 / 5-3-2 in non possesso, Elche 4-4-2, Murcia 4-4-2) mappate sul 4-4-2. vs BVB Toni restava difensore centrale nel 5; quando Vivo saliva Toni copriva da terzino destro — la partenza Dortmund di Vivo è contata da esterno destro, una di Toni da terzino destro. Ordine = più partite in quel ruolo. Nomi corti sul campo; nomi completi in tabella rosa.',
    },
    slots: [
      {
        role: 'GK',
        top: '10%',
        left: '50%',
        players: [
          { name: 'Ursu', starts: 3 },
          { name: 'Pablo Polo', starts: 1 },
        ],
      },
      {
        role: 'RB',
        top: '26%',
        left: '18%',
        players: [
          { name: 'Luengo', starts: 3 },
          { name: 'Falcó Montanet', starts: 1 },
        ],
      },
      {
        role: 'RCB',
        top: '24%',
        left: '38%',
        players: [
          { name: 'Falcó Montanet', starts: 3 },
          { name: 'Vergún', starts: 1 },
        ],
      },
      {
        role: 'LCB',
        top: '24%',
        left: '62%',
        players: [
          { name: 'Juanma Barrios', starts: 2 },
          { name: 'Vergún', starts: 1 },
          { name: 'Anadón', starts: 1 },
        ],
      },
      {
        role: 'LB',
        top: '26%',
        left: '82%',
        players: [
          { name: 'Iván', starts: 2 },
          { name: 'Pilili', starts: 1 },
          { name: 'Llopis', starts: 1 },
        ],
      },
      {
        role: 'RM',
        top: '48%',
        left: '18%',
        players: [
          { name: 'Vivó Guillamón', starts: 4 },
          { name: 'Iker Pérez', starts: 1 },
        ],
      },
      {
        role: 'RCM',
        top: '45%',
        left: '38%',
        players: [
          { name: 'Ioan Precup', starts: 2 },
          { name: 'Moussa Traoré', starts: 1 },
          { name: 'Jairo', starts: 1 },
        ],
      },
      {
        role: 'LCM',
        top: '45%',
        left: '62%',
        players: [
          { name: 'Moussa Koné', starts: 2 },
          { name: 'Álvaro Alcaide', starts: 1 },
          { name: 'Ioan Precup', starts: 1 },
        ],
      },
      {
        role: 'LM',
        top: '48%',
        left: '82%',
        players: [
          { name: 'González García', starts: 3 },
          { name: 'Jorge Carrasco', starts: 1 },
        ],
      },
      {
        role: 'RST',
        top: '75%',
        left: '38%',
        players: [
          { name: 'García Palomar (c)', starts: 3 },
          { name: 'Iker Pérez', starts: 1 },
        ],
      },
      {
        role: 'LST',
        top: '75%',
        left: '62%',
        players: [
          { name: 'Fode', starts: 2 },
          { name: 'Yurii Kisak', starts: 1 },
        ],
      },
    ],
  };
  villarreal.scoutedFormations = [
    {
      id: 'villarreal-vs-castellon',
      label: {
        en: 'vs Castellón',
        it: 'vs Castellón',
      },
      system: '1-4-4-2',
      players: latest,
    },
    {
      id: 'villarreal-vs-dortmund',
      label: {
        en: 'vs Borussia Dortmund',
        it: 'vs Borussia Dortmund',
      },
      system: '1-3-4-2-1',
      notes: {
        en: 'Out of possession often 5-3-2: Toni as RCB; when Vivo stepped up Toni slid across to RB.',
        it: 'In non possesso spesso 5-3-2: Toni da RCB; quando Vivo saliva Toni scivolava a RB.',
      },
      players: dortmund,
    },
    {
      id: 'villarreal-vs-elche',
      label: {
        en: 'vs Elche',
        it: 'vs Elche',
      },
      system: '1-4-4-2',
      players: elche,
    },
    {
      id: 'villarreal-vs-murcia',
      label: {
        en: 'vs Murcia',
        it: 'vs Murcia',
      },
      system: '1-4-4-2',
      players: murcia,
    },
  ];
  villarreal.squad = [
    {
      number: 1,
      name: 'Pablo Polo Ortiz (Polo)',
      position: 'GK',
      isGk: true,
      heightCm: 194,
      preferredFoot: 'Destro',
    },
    {
      number: 13,
      name: 'Eduard Ursu (Ursu)',
      position: 'GK',
      isGk: true,
      heightCm: 192,
      preferredFoot: 'Destro',
    },
    {
      number: 2,
      name: 'Antoni Falcó Montanet (Toni)',
      position: 'RCB',
      preferredFoot: 'Destro',
    },
    {
      name: 'Lucas Pilili Rodríguez (Pilili)',
      position: 'LB',
      heightCm: 183,
      preferredFoot: 'Sinistro',
    },
    {
      number: 4,
      name: 'Román Martín Vergún (Vergun)',
      position: 'CB',
      heightCm: 196,
      preferredFoot: 'Destro',
    },
    {
      number: 5,
      name: 'Guillermo Anadón Angulo (Anadon)',
      position: 'LCB',
      heightCm: 179,
      preferredFoot: 'Destro',
    },
    {
      name: 'Juan Manuel Borrero Barrios (Juanma)',
      position: 'LCB',
      preferredFoot: 'Destro',
    },
    {
      name: 'Iván Jiménez Soriano (Iván)',
      position: 'LB',
      preferredFoot: 'Destro',
    },
    {
      number: 20,
      name: 'Álvaro Alcaide Valls (Alcaide)',
      position: 'LCM',
      heightCm: 183,
      preferredFoot: 'Destro',
    },
    {
      name: 'Ioan Precup (Ioan)',
      position: 'CM',
      heightCm: 180,
      preferredFoot: 'Destro',
    },
    {
      name: 'Adrián Vivó Guillamón (Vivo)',
      position: 'RW',
      heightCm: 175,
      preferredFoot: 'Destro',
    },
    {
      number: 21,
      name: 'Moussa Traoré Camara (Traore)',
      position: 'RCM',
      heightCm: 165,
      preferredFoot: 'Destro',
    },
    {
      name: 'Jairo Trujillo Molina (Jairo)',
      position: 'RCM',
      heightCm: 182,
      preferredFoot: 'Destro',
    },
    {
      number: 9,
      name: 'Raúl García Palomar (Raul)',
      position: 'ST',
      preferredFoot: 'Destro',
    },
    {
      number: 15,
      name: 'Eduardo González García (Edu)',
      position: 'LW',
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Seydou Llopis Gandia (Llopis)',
      position: 'LWB',
      heightCm: 177,
      preferredFoot: 'Destro',
    },
    {
      number: 27,
      name: 'Fode Minite Sabater (Fode)',
      position: 'ST / RW',
      heightCm: 185,
      preferredFoot: 'Destro',
    },
    {
      number: 19,
      name: 'Iker Pérez Espinosa (Iker)',
      position: 'AM',
      preferredFoot: 'Sinistro',
    },
    {
      number: 29,
      name: 'Yurii Kisak (Yuri)',
      position: 'ST',
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Moussa Koné Diabate (Koné)',
      position: 'LCM',
      preferredFoot: 'Destro',
    },
    {
      number: 28,
      name: 'Rubén Luengo Cordero (Luengo)',
      position: 'RB',
      preferredFoot: 'Destro',
    },
    /**
     * Appeared in Castellón XI (#11 mediapunta) + Elche/SF benches.
     * Foot: “juego a dos pies” (esportbase). Height not listed on BeSoccer/TM.
     */
    {
      number: 11,
      name: 'Jorge Carrasco González (Carrasco)',
      position: 'AM',
      preferredFoot: 'Ambidestro',
    },
    /**
     * Bench vs Elche + Castellón window (SF sub for Fode).
     * Height/foot from FM database only (BeSoccer/TM blank).
     */
    {
      name: 'Mario Barella Jiménez (Barella)',
      position: 'AM',
      heightCm: 174,
      preferredFoot: 'Destro',
    },
    /**
     * Bench vs Castellón + Elche; SF sub for Iván Jiménez (LB).
     * Full name as reported; height/foot not found.
     */
    {
      name: 'Alejandro A. Chavero (Chavero)',
      position: 'LB',
      preferredFoot: 'Destro',
    },
    /**
     * Bench vs Castellón (assist for Kisak). BeSoccer: ST, no height/foot.
     */
    {
      name: 'Sergio Serrano Acosta (Serrano)',
      position: 'ST',
      preferredFoot: 'Destro',
    },
  ];
}

/**
 * Bari usual XI and depth — 4-3-1-2 rombo (1 GK; 2 RB, 5 RCB, 6 LCB, 3 LB;
 * 10 LCM, 4 CDM, 7 RCM; 8 CAM; 11 LST, 9 RST). Numbers are by position, not
 * real shirts. Last 7 distinte (Napoli 17/10–Spezia 28/11); Spezia one-off
 * numbers omitted from those slots (Valoroso #3, Legrottaglie #7, Mundo #10,
 * Felice #8) and not remapped.
 */
const bari = OPPONENTS.find((o) => o.id === 'bari');
if (bari) {
  bari.formationSystem = '1-4-3-1-2';
  // Usual/most likely XI stays in starters (Coppa Italia, 2 Dec 2026). Last 7 printed XIs are in scoutedFormations.
  bari.starters = [
    { number: 1, name: 'Mezzapesa', role: 'GK', teamId: 'bari', isGk: true, top: '10%', left: '50%' },
    { number: 2, name: 'Dimonte', role: 'RB', teamId: 'bari', top: '26%', left: '18%' },
    { number: 5, name: 'Caputo', role: 'RCB', teamId: 'bari', top: '24%', left: '38%' },
    { number: 6, name: 'De Lucia', role: 'LCB', teamId: 'bari', top: '24%', left: '62%' },
    { number: 3, name: 'Legrottaglie', role: 'LB', teamId: 'bari', top: '26%', left: '82%' },
    { number: 7, name: 'Valoroso', role: 'RCM', teamId: 'bari', top: '45%', left: '28%' },
    { number: 4, name: 'Pizzo', role: 'CDM', teamId: 'bari', top: '42%', left: '50%' },
    { number: 10, name: 'Campagna', role: 'LCM', teamId: 'bari', top: '45%', left: '72%' },
    { number: 8, name: 'Grimaldi', role: 'CAM', teamId: 'bari', top: '60%', left: '50%' },
    { number: 9, name: 'Scifoni', role: 'RST', teamId: 'bari', top: '75%', left: '38%' },
    { number: 11, name: 'Keita', role: 'LST', teamId: 'bari', top: '75%', left: '62%' },
  ];
  const bari4312 = (p: {
    GK: string;
    RB: string;
    RCB: string;
    LCB: string;
    LB: string;
    RCM: string;
    CDM: string;
    LCM: string;
    CAM: string;
    RST: string;
    LST: string;
  }): PitchPlayer[] => {
    const teamId = 'bari';
    return [
      { number: 1, name: p.GK, role: 'GK', teamId, isGk: true, top: '10%', left: '50%' },
      { number: 2, name: p.RB, role: 'RB', teamId, top: '26%', left: '18%' },
      { number: 5, name: p.RCB, role: 'RCB', teamId, top: '24%', left: '38%' },
      { number: 6, name: p.LCB, role: 'LCB', teamId, top: '24%', left: '62%' },
      { number: 3, name: p.LB, role: 'LB', teamId, top: '26%', left: '82%' },
      { number: 7, name: p.RCM, role: 'RCM', teamId, top: '45%', left: '28%' },
      { number: 4, name: p.CDM, role: 'CDM', teamId, top: '42%', left: '50%' },
      { number: 10, name: p.LCM, role: 'LCM', teamId, top: '45%', left: '72%' },
      { number: 8, name: p.CAM, role: 'CAM', teamId, top: '60%', left: '50%' },
      { number: 9, name: p.RST, role: 'RST', teamId, top: '75%', left: '38%' },
      { number: 11, name: p.LST, role: 'LST', teamId, top: '75%', left: '62%' },
    ];
  };

  bari.scoutedFormations = [
    {
      id: 'bari-vs-spezia',
      label: { en: 'vs Spezia (3–4)', it: 'vs Spezia (3–4)' },
      system: '4-3-1-2',
      players: bari4312({
        GK: 'Mezzapesa', RB: 'Dimonte', RCB: 'Caputo', LCB: 'De Lucia', LB: 'Legrottaglie',
        RCM: 'Valoroso', CDM: 'Pizzo', LCM: 'Mundo', CAM: 'Felice', RST: 'Italia', LST: 'Keita',
      }),
      notes: {
        en: "Primavera 2 MD10, 28 Nov 2026, away at Stadio Ferdeghini, Spezia 3–4 Bari (official distinta). 4-3-1-2. Legrottaglie at left-back and Valoroso at right mezzala (roles swapped from the distinta shirts, which listed Valoroso #3 and Legrottaglie #7). Other one-off numbers as printed (Mundo #10, Felice #8): Mezzapesa 1; Dimonte 2, Caputo 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Pizzo 4, Mundo 10; Felice 8; Italia 9, Keita 11. HT 2–1. Bari goals as listed on the sheet: #10 45′ pt, #8 13′ st, #15 18′ st, #16 41′ st (the 45′ pt scorer is listed only as #10). Subs: De Ruvo for Pizzo HT, Campagna for Felice HT, Napoleone for Italia 32′ st, Scifoni for Keita 38′ st. The sheet also lists Felice (#8) off at HT and as scorer at 13′ st. Yellow: #10 30′ pt, #9 10′ st, #16 35′ st. No reds. Coach Anaclerio.",
        it: "Primavera 2 gior. 10, 28 nov 2026, trasferta allo Stadio Ferdeghini, Spezia 3–4 Bari (distinta ufficiale). 4-3-1-2. Legrottaglie terzino sinistro e Valoroso mezzala destra (ruoli scambiati rispetto ai numeri in distinta, che indicavano Valoroso n. 3 e Legrottaglie n. 7). Altri numeri eccezionali come in distinta (Mundo n. 10, Felice n. 8): Mezzapesa 1; Dimonte 2, Caputo 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Pizzo 4, Mundo 10; Felice 8; Italia 9, Keita 11. Intervallo 2–1. Gol del Bari come in distinta: n. 10 45′ pt, n. 8 13′ st, n. 15 18′ st, n. 16 41′ st (il marcatore del 45′ pt è indicato solo come n. 10). Sub: De Ruvo per Pizzo INT, Campagna per Felice INT, Napoleone per Italia 32′ st, Scifoni per Keita 38′ st. La distinta indica anche Felice (n. 8) uscito all'intervallo e marcatore al 13′ st. Gialli: n. 10 30′ pt, n. 9 10′ st, n. 16 35′ st. Nessun rosso. All. Anaclerio.",
      },
    },
    {
      id: 'bari-vs-catanzaro',
      label: { en: 'vs Catanzaro (1–1)', it: 'vs Catanzaro (1–1)' },
      system: '4-3-1-2',
      players: bari4312({
        GK: 'Mezzapesa', RB: 'Dimonte', RCB: 'Caputo', LCB: 'De Lucia', LB: 'Legrottaglie',
        RCM: 'Valoroso', CDM: 'Mundo', LCM: 'Campagna', CAM: 'De Ruvo', RST: 'Italia', LST: 'Keita',
      }),
      notes: {
        en: "Primavera 2 MD9, 21 Nov 2026, home, Bari 1–1 Catanzaro (distinta / official tabellino). 4-3-1-2: Mezzapesa 1; Dimonte 2, Caputo 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Mundo 4, Campagna 10; De Ruvo 8; Italia 9, Keita 11. Subs: Virginia for Legrottaglie 46′, Scarano for Campagna 46′, Felice for De Ruvo 63′, Scifoni for Keita 81′, Pizzo for Scarano 88′. Scarano had already replaced Campagna #10.",
        it: "Primavera 2 gior. 9, 21 nov 2026, casa, Bari 1–1 Catanzaro (distinta / tabellino ufficiale). 4-3-1-2: Mezzapesa 1; Dimonte 2, Caputo 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Mundo 4, Campagna 10; De Ruvo 8; Italia 9, Keita 11. Sub: Virginia per Legrottaglie 46′, Scarano per Campagna 46′, Felice per De Ruvo 63′, Scifoni per Keita 81′, Pizzo per Scarano 88′. Scarano aveva già sostituito Campagna n. 10.",
      },
    },
    {
      id: 'bari-vs-monopoli',
      label: { en: 'vs Monopoli (2–0)', it: 'vs Monopoli (2–0)' },
      system: '4-3-1-2',
      players: bari4312({
        GK: 'Mezzapesa', RB: 'Dimonte', RCB: 'Caputo', LCB: 'De Lucia', LB: 'Legrottaglie',
        RCM: 'Valoroso', CDM: 'Mundo', LCM: 'Campagna', CAM: 'De Ruvo', RST: 'Felice', LST: 'Keita',
      }),
      notes: {
        en: "Primavera 2 MD8, 7 Nov 2026, home, Bari 2–0 Monopoli (distinta / official tabellino). 4-3-1-2: Mezzapesa 1; Dimonte 2, Caputo 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Mundo 4, Campagna 10; De Ruvo 8; Felice 9, Keita 11. Subs: Barbera for Valoroso 63′, Scifoni for Felice 63′, Scarano for De Ruvo 73′, Italia for Keita 73′, Grimaldi for Campagna 85′.",
        it: "Primavera 2 gior. 8, 7 nov 2026, casa, Bari 2–0 Monopoli (distinta / tabellino ufficiale). 4-3-1-2: Mezzapesa 1; Dimonte 2, Caputo 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Mundo 4, Campagna 10; De Ruvo 8; Felice 9, Keita 11. Sub: Barbera per Valoroso 63′, Scifoni per Felice 63′, Scarano per De Ruvo 73′, Italia per Keita 73′, Grimaldi per Campagna 85′.",
      },
    },
    {
      id: 'bari-vs-pisa',
      label: { en: 'vs Pisa (1–2)', it: 'vs Pisa (1–2)' },
      system: '4-3-1-2',
      players: bari4312({
        GK: 'Mezzapesa', RB: 'Dimonte', RCB: 'Vilums', LCB: 'De Lucia', LB: 'Legrottaglie',
        RCM: 'Valoroso', CDM: 'Pizzo', LCM: 'De Ruvo', CAM: 'Mundo', RST: 'Scifoni', LST: 'Keita',
      }),
      notes: {
        en: "Primavera 2 MD7, 31 Oct 2026, away, Pisa 1–2 Bari (distinta for the XI and subs). 4-3-1-2: Mezzapesa 1; Dimonte 2, Vilums 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Pizzo 4, De Ruvo 10; Mundo 8; Scifoni 9, Keita 11. Subs: Barbera for Pizzo HT, Felice for Scifoni 67′, Scarano for De Ruvo 77′, Italia for Keita 83′.",
        it: "Primavera 2 gior. 7, 31 ott 2026, trasferta, Pisa 1–2 Bari (XI e sub dalla distinta). 4-3-1-2: Mezzapesa 1; Dimonte 2, Vilums 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Pizzo 4, De Ruvo 10; Mundo 8; Scifoni 9, Keita 11. Sub: Barbera per Pizzo INT, Felice per Scifoni 67′, Scarano per De Ruvo 77′, Italia per Keita 83′.",
      },
    },
    {
      id: 'bari-vs-torino-coppa',
      label: { en: 'vs Torino (1–1, 5–4 pens, Coppa)', it: 'vs Torino (1–1, 5–4 dcr, Coppa)' },
      system: '4-3-1-2',
      players: bari4312({
        GK: 'Falbo', RB: 'Emiliano', RCB: 'Vilums', LCB: 'De Lucia', LB: 'Legrottaglie',
        RCM: 'Valoroso', CDM: 'Pizzo', LCM: 'De Ruvo', CAM: 'Mundo', RST: 'Scifoni', LST: 'Keita',
      }),
      notes: {
        en: "Coppa Italia Primavera first round, 27 Oct 2026, away, Torino 1–1 Bari (Bari won 5–4 on penalties). 4-3-1-2: Falbo 1; Emiliano 2, Vilums 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Pizzo 4, De Ruvo 10; Mundo 8; Scifoni 9, Keita 11. Subs: Felice for De Ruvo 1′ st, Scarano for Pizzo 7′ st, Grimaldi for Scifoni 28′ st, Leone for Keita 28′ st, Napoleone for Emiliano. Scarano's minute is uncertain (Torino report 7′ st vs Transfermarkt +7). Napoleone came on for Emiliano through injury; the minute is unclear (reports conflict).",
        it: "Coppa Italia Primavera primo turno, 27 ott 2026, trasferta, Torino 1–1 Bari (Bari vince 5–4 dcr). 4-3-1-2: Falbo 1; Emiliano 2, Vilums 5, De Lucia 6, Legrottaglie 3; Valoroso 7, Pizzo 4, De Ruvo 10; Mundo 8; Scifoni 9, Keita 11. Sub: Felice per De Ruvo 1′ st, Scarano per Pizzo 7′ st, Grimaldi per Scifoni 28′ st, Leone per Keita 28′ st, Napoleone per Emiliano. Il minuto di Scarano è incerto (tabellino Torino 7′ st, Transfermarkt +7). Napoleone è entrato per Emiliano per infortunio; il minuto non è chiaro (fonti in conflitto).",
      },
    },
    {
      id: 'bari-vs-pescara',
      label: { en: 'vs Pescara (0–1)', it: 'vs Pescara (0–1)' },
      system: '4-3-1-2',
      players: bari4312({
        GK: 'Mezzapesa', RB: 'Emiliano', RCB: 'Dimonte', LCB: 'De Lucia', LB: 'Legrottaglie',
        RCM: 'Vitale', CDM: 'Pizzo', LCM: 'Campagna', CAM: 'Grimaldi', RST: 'Felice', LST: 'Keita',
      }),
      notes: {
        en: "Primavera 2 MD6, 24 Oct 2026, home, Bari 0–1 Pescara (distinta / official tabellino). 4-3-1-2: Mezzapesa 1; Emiliano 2, Dimonte 5, De Lucia 6, Legrottaglie 3; Vitale 7, Pizzo 4, Campagna 10; Grimaldi 8; Felice 9, Keita 11. Subs: Mundo for Vitale 8′, Italia for Grimaldi 46′, De Ruvo for Felice 63′, Leone for Keita 63′, Scarano for Campagna 85′.",
        it: "Primavera 2 gior. 6, 24 ott 2026, casa, Bari 0–1 Pescara (distinta / tabellino ufficiale). 4-3-1-2: Mezzapesa 1; Emiliano 2, Dimonte 5, De Lucia 6, Legrottaglie 3; Vitale 7, Pizzo 4, Campagna 10; Grimaldi 8; Felice 9, Keita 11. Sub: Mundo per Vitale 8′, Italia per Grimaldi 46′, De Ruvo per Felice 63′, Leone per Keita 63′, Scarano per Campagna 85′.",
      },
    },
    {
      id: 'bari-vs-napoli',
      label: { en: 'vs Napoli (1–1)', it: 'vs Napoli (1–1)' },
      system: '4-3-1-2',
      players: bari4312({
        GK: 'Mezzapesa', RB: 'Emiliano', RCB: 'Dimonte', LCB: 'De Lucia', LB: 'Legrottaglie',
        RCM: 'Vitale', CDM: 'Mundo', LCM: 'Campagna', CAM: 'Grimaldi', RST: 'Scifoni', LST: 'Keita',
      }),
      notes: {
        en: "Primavera 2 MD5, 17 Oct 2026, home, Bari 1–1 Napoli (our last meeting; distinta / official tabellino). 4-3-1-2: Mezzapesa 1; Emiliano 2, Dimonte 5, De Lucia 6, Legrottaglie 3; Vitale 7, Mundo 4, Campagna 10; Grimaldi 8; Scifoni 9, Keita 11. Subs: Scarano for Grimaldi 52′, Valoroso for Vitale 61′, Leone for Scifoni 61′, Caputo for Keita 77′.",
        it: "Primavera 2 gior. 5, 17 ott 2026, casa, Bari 1–1 Napoli (ultimo precedente; distinta / tabellino ufficiale). 4-3-1-2: Mezzapesa 1; Emiliano 2, Dimonte 5, De Lucia 6, Legrottaglie 3; Vitale 7, Mundo 4, Campagna 10; Grimaldi 8; Scifoni 9, Keita 11. Sub: Scarano per Grimaldi 52′, Valoroso per Vitale 61′, Leone per Scifoni 61′, Caputo per Keita 77′.",
      },
    },
  ];
  bari.squadDepth = {
    system: '1-4-3-1-2',
    note: {
      en: 'Last 7 matches (Napoli 17/10, Pescara 24/10, Torino Coppa 27/10, Pisa 1/11, Monopoli 7/11, Catanzaro 21/11, Spezia 28/11) from the distinte, mapped to 4-3-1-2. Spezia one-off numbers omitted from those slots (Valoroso #3, Legrottaglie #7, Mundo #10, Felice #8). Order = most starts in that slot.',
      it: 'Ultime 7 partite (Napoli 17/10, Pescara 24/10, Torino Coppa 27/10, Pisa 1/11, Monopoli 7/11, Catanzaro 21/11, Spezia 28/11) dalle distinte, mappate sul 4-3-1-2. Numeri eccezionali dello Spezia esclusi da quei ruoli (Valoroso n. 3, Legrottaglie n. 7, Mundo n. 10, Felice n. 8). Ordine = più titolari in quel ruolo.',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', shirt: 1, players: [{ name: 'Mezzapesa', starts: 6 }, { name: 'Falbo', starts: 1 }] },
      { role: 'RB', top: '26%', left: '18%', shirt: 2, players: [{ name: 'Dimonte', starts: 4 }, { name: 'Emiliano', starts: 3 }] },
      { role: 'RCB', top: '24%', left: '38%', shirt: 5, players: [{ name: 'Caputo', starts: 3 }, { name: 'Dimonte', starts: 2 }, { name: 'Vilums', starts: 2 }] },
      { role: 'LCB', top: '24%', left: '62%', shirt: 6, players: [{ name: 'De Lucia', starts: 7 }] },
      { role: 'LB', top: '26%', left: '82%', shirt: 3, players: [{ name: 'Legrottaglie', starts: 6 }] },
      { role: 'RCM', top: '45%', left: '28%', shirt: 7, players: [{ name: 'Valoroso', starts: 4 }, { name: 'Vitale', starts: 2 }] },
      { role: 'CDM', top: '42%', left: '50%', shirt: 4, players: [{ name: 'Pizzo', starts: 4 }, { name: 'Mundo', starts: 3 }] },
      { role: 'LCM', top: '45%', left: '72%', shirt: 10, players: [{ name: 'Campagna', starts: 4 }, { name: 'De Ruvo', starts: 2 }] },
      { role: 'CAM', top: '60%', left: '50%', shirt: 8, players: [{ name: 'Grimaldi', starts: 2 }, { name: 'De Ruvo', starts: 2 }, { name: 'Mundo', starts: 2 }] },
      { role: 'RST', top: '75%', left: '38%', shirt: 9, players: [{ name: 'Scifoni', starts: 3 }, { name: 'Felice', starts: 2 }, { name: 'Italia', starts: 2 }] },
      { role: 'LST', top: '75%', left: '62%', shirt: 11, players: [{ name: 'Keita', starts: 7 }] },
    ],
  };
  /** Squad bios from staff list (no shirt numbers — pitch uses role slots only). */
  bari.squad = [
    {
      name: 'Francesco Cipolla',
      position: 'GK',
      isGk: true,
      birthYear: 2009,
      heightCm: 182,
      preferredFoot: 'Destro',
    },
    {
      name: 'Francesco Falbo',
      position: 'GK',
      isGk: true,
      birthYear: 2009,
    },
    {
      name: 'Alessandro Mezzapesa',
      position: 'GK',
      isGk: true,
      birthYear: 2008,
      heightCm: 190,
      preferredFoot: 'Destro',
    },
    {
      name: 'Giovanni Scattarelli',
      position: 'GK',
      isGk: true,
      birthYear: 2009,
      heightCm: 183,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Leonardo Caputo',
      position: 'CB',
      birthYear: 2009,
      heightCm: 181,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Mattia De Lucia',
      position: 'CB',
      birthYear: 2008,
      preferredFoot: 'Ambidestro',
    },
    {
      name: 'Paolo Dimonte',
      position: 'CB',
      birthYear: 2008,
      preferredFoot: 'Destro',
    },
    {
      name: 'Francesco Napoleone',
      position: 'CB',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      name: 'Karlis Vilums',
      position: 'CB',
      birthYear: 2009,
      heightCm: 194,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Pantaleo Spadavecchia',
      position: 'RB',
      birthYear: 2007,
      heightCm: 180,
      preferredFoot: 'Destro',
    },
    {
      name: 'Gianmarco Emiliano',
      position: 'RB',
      birthYear: 2008,
    },
    {
      name: 'Cristian Valoroso',
      position: 'LB',
      birthYear: 2009,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Nicola Barbera',
      position: 'CM',
      birthYear: 2009,
    },
    {
      name: 'Leonardo Alonso Campagna',
      position: 'CM',
      birthYear: 2008,
      heightCm: 176,
      preferredFoot: 'Destro',
    },
    {
      name: 'Vincenzo Grimaldi',
      position: 'CDM',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      name: 'Umberto Legrottaglie',
      position: 'LM',
      birthYear: 2008,
      heightCm: 175,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Nicolò Mundo',
      position: 'CM',
      birthYear: 2008,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Alessandro Pietraniello',
      position: 'CM',
      birthYear: 2009,
      heightCm: 178,
      preferredFoot: 'Ambidestro',
    },
    {
      name: 'Benedetto Pizzo',
      position: 'CM',
      birthYear: 2008,
      heightCm: 186,
      preferredFoot: 'Destro',
    },
    {
      name: 'Giuseppe Scarano',
      position: 'CAM',
      birthYear: 2008,
      preferredFoot: 'Destro',
    },
    {
      name: 'Riccardo Vitale',
      position: 'CAM',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      name: 'Sakoba Keita',
      position: 'LW',
      birthYear: 2008,
      preferredFoot: 'Destro',
    },
    {
      name: 'Cristian Scifoni',
      position: 'RW',
      birthYear: 2008,
      heightCm: 189,
      preferredFoot: 'Destro',
    },
    {
      name: 'Giuseppe Felice',
      position: 'ST',
      birthYear: 2009,
      heightCm: 180,
      preferredFoot: 'Destro',
    },
    {
      name: 'Matteo Italia',
      position: 'ST',
      birthYear: 2008,
      heightCm: 175,
      preferredFoot: 'Destro',
    },
    {
      name: 'Gaetano Leone',
      position: 'ST',
      birthYear: 2009,
    },
    {
      name: 'Amara Kader Sanogo',
      position: 'ST',
      birthYear: 2010,
    },
    {
      name: 'Beniamino De Ruvo',
      position: 'CAM',
      birthYear: 2009,
      dateOfBirth: '2009-10-10',
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Kiswensida Virginia',
      position: 'ST',
      birthYear: 2007,
      dateOfBirth: '2007-12-31',
    },
  ];
}

/**
 * Pescara U19 — Primavera 2 girone B, next league opponent (5 Dec 2026).
 * 4-3-3 read from the distinta numbers; Francesco confirmed the numbering:
 * Pescara 2/3/5/6 = back four, 4/8/11 = midfield three, 7/9/10 = front three.
 * Pescara-only pitch numbers (override of the default P2 4-3-3 map): CDM 8, RCM 4, RW 7, LW 10, LCM 11.
 * Depth = last 7 distinte (Ascoli 10/10 – Pisa 28/11).
 */
const pescara = OPPONENTS.find((o) => o.id === 'pescara');
if (pescara) {
  pescara.formationSystem = '1-4-3-3';
  const pescara433 = (p: Record<'GK' | 'RB' | 'RCB' | 'LCB' | 'LB' | 'CDM' | 'RCM' | 'LCM' | 'RW' | 'ST' | 'LW', string>): PitchPlayer[] => {
    const teamId = 'pescara';
    return [
      { number: 1, name: p.GK, role: 'GK', teamId, isGk: true, top: '10%', left: '50%' },
      { number: 2, name: p.RB, role: 'RB', teamId, top: '24%', left: '18%' },
      { number: 5, name: p.RCB, role: 'RCB', teamId, top: '22%', left: '38%' },
      { number: 6, name: p.LCB, role: 'LCB', teamId, top: '22%', left: '62%' },
      { number: 3, name: p.LB, role: 'LB', teamId, top: '24%', left: '82%' },
      { number: 8, name: p.CDM, role: 'CDM', teamId, top: '40%', left: '50%' },
      { number: 4, name: p.RCM, role: 'RCM', teamId, top: '52%', left: '32%' },
      { number: 11, name: p.LCM, role: 'LCM', teamId, top: '52%', left: '68%' },
      { number: 7, name: p.RW, role: 'RW', teamId, top: '70%', left: '18%' },
      { number: 9, name: p.ST, role: 'ST', teamId, top: '78%', left: '50%' },
      { number: 10, name: p.LW, role: 'LW', teamId, top: '70%', left: '82%' },
    ];
  };

  const pescara4231 = (p: Record<'GK' | 'RB' | 'RCB' | 'LCB' | 'LB' | 'RDM' | 'LDM' | 'RW' | 'AM' | 'LW' | 'ST', string>): PitchPlayer[] => {
    const teamId = 'pescara';
    return [
      { number: 1, name: p.GK, role: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
      { number: 2, name: p.RB, role: 'RB', teamId, top: '22%', left: '18%' },
      { number: 5, name: p.RCB, role: 'RCB', teamId, top: '20%', left: '38%' },
      { number: 6, name: p.LCB, role: 'LCB', teamId, top: '20%', left: '62%' },
      { number: 3, name: p.LB, role: 'LB', teamId, top: '22%', left: '82%' },
      { number: 4, name: p.RDM, role: 'RDM', teamId, top: '40%', left: '36%' },
      { number: 8, name: p.LDM, role: 'LDM', teamId, top: '40%', left: '64%' },
      { number: 7, name: p.RW, role: 'RW', teamId, top: '60%', left: '20%' },
      { number: 10, name: p.AM, role: 'AM', teamId, top: '58%', left: '50%' },
      { number: 11, name: p.LW, role: 'LW', teamId, top: '60%', left: '80%' },
      { number: 9, name: p.ST, role: 'ST', teamId, top: '78%', left: '50%' },
    ];
  };
  // Usual / most likely XI (most starts per slot over the last 7; Rossi kept at LB as in the last 3 games, Muzi at RCB).
  pescara.starters = pescara433({ GK: "Doronzo", RB: "Servalli", RCB: "Muzi", LCB: "Valori", LB: "Rossi", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Morazzini", ST: "Shehaj", LW: "Giacalone" });
  pescara.scoutedFormations = [
    {
      id: 'pescara-at-napoli-md11',
      label: { en: "at Napoli (0–3)", it: "vs Napoli (0–3)" },
      system: '4-2-3-1',
      players: pescara4231({ GK: "Doronzo", RB: "Rossi", RCB: "Troiano", LCB: "Valori", LB: "La Barba", RDM: "Massini", LDM: "Lettieri", RW: "Morazzini", AM: "Shehaj", LW: "Giacalone", ST: "Bacalini" }),
      notes: {
        en: "Primavera 2 MD11, 5 Dec 2026, away, Napoli 3–0 Pescara (HT 0–0), 14:30 at Stadio G. Piccolo, Cercola (official distinta). Goals: Favicchio 66′, Chiummariello 72′ (pen), Chiummariello 84′. 4-2-3-1 (sheet numbering): Doronzo 1; Rossi 2 (VC), Troiano 5, Valori 6, La Barba 3; Massini 4, Lettieri 8; Morazzini 7, Shehaj 10 (C), Giacalone 11; Bacalini 9. Subs: Marrone for Rossi 45′, Centi for Bacalini 66′, Di Leonardo for Morazzini 66′, Tarantelli for Massini 80′, Turcu for Shehaj 80′.",
        it: "Primavera 2 gior. 11, 5 dic 2026, trasferta, Napoli 3–0 Pescara (intervallo 0–0), 14:30 allo Stadio G. Piccolo di Cercola (distinta ufficiale). Gol: Favicchio 66′, Chiummariello 72′ (rig.), Chiummariello 84′. 4-2-3-1 (numerazione della distinta): Doronzo 1; Rossi 2 (VC), Troiano 5, Valori 6, La Barba 3; Massini 4, Lettieri 8; Morazzini 7, Shehaj 10 (C), Giacalone 11; Bacalini 9. Sub: Marrone per Rossi 45′, Centi per Bacalini 66′, Di Leonardo per Morazzini 66′, Tarantelli per Massini 80′, Turcu per Shehaj 80′.",
      },
    },
    {
      id: 'pescara-vs-pisa',
      label: { en: "vs Pisa (1–6)", it: "vs Pisa (1–6)" },
      system: '4-3-3',
      players: pescara433({ GK: "Bonassi", RB: "Marrone", RCB: "Troiano", LCB: "Valori", LB: "Rossi", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Morazzini", ST: "Giacalone", LW: "Shehaj" }),
      notes: {
        en: "Primavera 2 MD10, 28 Nov 2026, away, Pisa 6–1 Pescara (official distinta). Goal: Shehaj 62′. 4-3-3 (Pescara numbering): Bonassi 1; Marrone 2, Troiano 5, Valori 6, Rossi 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Giacalone 9, Shehaj 10. Subs: Mantini for Rossi 60′, Centi for Morazzini 60′, Spinosi for Bonetto 60′, Tarantelli for Lettieri 72′, Muzi for Marrone 85′.",
        it: "Primavera 2 gior. 10, 28 nov 2026, trasferta, Pisa 6–1 Pescara (distinta ufficiale). Gol: Shehaj 62′. 4-3-3 (numerazione Pescara): Bonassi 1; Marrone 2, Troiano 5, Valori 6, Rossi 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Giacalone 9, Shehaj 10. Sub: Mantini per Rossi 60′, Centi per Morazzini 60′, Spinosi per Bonetto 60′, Tarantelli per Lettieri 72′, Muzi per Marrone 85′.",
      },
    },
    {
      id: 'pescara-vs-cosenza',
      label: { en: "vs Cosenza (5–0)", it: "vs Cosenza (5–0)" },
      system: '4-3-3',
      players: pescara433({ GK: "Bonassi", RB: "Marrone", RCB: "Muzi", LCB: "Valori", LB: "Rossi", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Morazzini", ST: "Bacalini", LW: "Giacalone" }),
      notes: {
        en: "Primavera 2 MD9, 21 Nov 2026, home, Pescara 5–0 Cosenza (distinta). Goals: Morazzini 2′, Lettieri 7′, Massini 10′, Giacalone 39′, Centi 72′. 4-3-3 (Pescara numbering): Bonassi 1; Marrone 2, Muzi 5, Valori 6, Rossi 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Bacalini 9, Giacalone 10. Subs: Centi for Morazzini 56′, Mantini for Marrone 56′, D'Aversa for Rossi 76′, Leonardi for Massini 76′, Graziano for Bacalini 76′.",
        it: "Primavera 2 gior. 9, 21 nov 2026, casa, Pescara 5–0 Cosenza (distinta). Gol: Morazzini 2′, Lettieri 7′, Massini 10′, Giacalone 39′, Centi 72′. 4-3-3 (numerazione Pescara): Bonassi 1; Marrone 2, Muzi 5, Valori 6, Rossi 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Bacalini 9, Giacalone 10. Sub: Centi per Morazzini 56′, Mantini per Marrone 56′, D'Aversa per Rossi 76′, Leonardi per Massini 76′, Graziano per Bacalini 76′.",
      },
    },
    {
      id: 'pescara-vs-perugia',
      label: { en: "vs Perugia (2–3)", it: "vs Perugia (2–3)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Marrone", RCB: "Muzi", LCB: "Valori", LB: "Rossi", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Morazzini", ST: "Bacalini", LW: "Shehaj" }),
      notes: {
        en: "Primavera 2 MD8, 7 Nov 2026, away, Perugia 3–2 Pescara (official distinta). 4-3-3 (Pescara numbering): Doronzo 1; Marrone 2, Muzi 5, Valori 6, Rossi 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Bacalini 9, Shehaj 10. Subs: Di Leonardo for Bonetto 66′, Giacalone for Bacalini 66′, Orsini for Morazzini 73′, Mantini for Marrone 73′, Turcu for Muzi 80′.",
        it: "Primavera 2 gior. 8, 7 nov 2026, trasferta, Perugia 3–2 Pescara (distinta ufficiale). 4-3-3 (numerazione Pescara): Doronzo 1; Marrone 2, Muzi 5, Valori 6, Rossi 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Bacalini 9, Shehaj 10. Sub: Di Leonardo per Bonetto 66′, Giacalone per Bacalini 66′, Orsini per Morazzini 73′, Mantini per Marrone 73′, Turcu per Muzi 80′.",
      },
    },
    {
      id: 'pescara-vs-spezia',
      label: { en: "vs Spezia (0–3)", it: "vs Spezia (0–3)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Servalli", RCB: "Rossi", LCB: "Valori", LB: "Gui", CDM: "Di Leonardo", RCM: "Massini", LCM: "Bonetto", RW: "Morazzini", ST: "Shehaj", LW: "Giacalone" }),
      notes: {
        en: "Primavera 2 MD7, 1 Nov 2026, home, Pescara 0–3 Spezia (distinta). 4-3-3 (Pescara numbering): Doronzo 1; Servalli 2, Rossi 5, Valori 6, Gui 3; Di Leonardo 8; Massini 4, Bonetto 11; Morazzini 7, Shehaj 9, Giacalone 10. Subs: Lettieri for Di Leonardo 46′, Centi for Massini 65′, Marrone for Servalli 71′, Orsini for Gui 77′, Tarantelli for Bonetto 77′.",
        it: "Primavera 2 gior. 7, 1 nov 2026, casa, Pescara 0–3 Spezia (distinta). 4-3-3 (numerazione Pescara): Doronzo 1; Servalli 2, Rossi 5, Valori 6, Gui 3; Di Leonardo 8; Massini 4, Bonetto 11; Morazzini 7, Shehaj 9, Giacalone 10. Sub: Lettieri per Di Leonardo 46′, Centi per Massini 65′, Marrone per Servalli 71′, Orsini per Gui 77′, Tarantelli per Bonetto 77′.",
      },
    },
    {
      id: 'pescara-vs-bari',
      label: { en: "vs Bari (1–0)", it: "vs Bari (1–0)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Servalli", RCB: "Valori", LCB: "Troiano", LB: "Gui", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Morazzini", ST: "Shehaj", LW: "Giacalone" }),
      notes: {
        en: "Primavera 2 MD6, 24 Oct 2026, away, Bari 0–1 Pescara (distinta; subs from MondoPrimavera live report). Goal: Shehaj 90+′. 4-3-3 (Pescara numbering): Doronzo 1; Servalli 2, Valori 5, Troiano 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Shehaj 9, Giacalone 10. Subs: Marrone for Servalli 57′, Di Leonardo for Bonetto 57′, Muzi for Valori 57′, Rossi for Gui 63′, Mantini for Troiano 71′.",
        it: "Primavera 2 gior. 6, 24 ott 2026, trasferta, Bari 0–1 Pescara (distinta; cambi dalla diretta MondoPrimavera). Gol: Shehaj 90+′. 4-3-3 (numerazione Pescara): Doronzo 1; Servalli 2, Valori 5, Troiano 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Shehaj 9, Giacalone 10. Sub: Marrone per Servalli 57′, Di Leonardo per Bonetto 57′, Muzi per Valori 57′, Rossi per Gui 63′, Mantini per Troiano 71′.",
      },
    },
    {
      id: 'pescara-vs-salernitana',
      label: { en: "vs Salernitana (3–3)", it: "vs Salernitana (3–3)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Servalli", RCB: "Rossi", LCB: "Valori", LB: "Gui", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Morazzini", ST: "Shehaj", LW: "Giacalone" }),
      notes: {
        en: "Primavera 2 MD5, 17 Oct 2026, home, Pescara 3–3 Salernitana (distinta). The sheet also lists a 46′ change \"4/18\" (Mantini for Massini), duplicated at 70′ – unclear. 4-3-3 (Pescara numbering): Doronzo 1; Servalli 2, Rossi 5, Valori 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Shehaj 9, Giacalone 10. Subs: Bacalini for Morazzini 57′, Mantini for Massini 70′, Muzi for Servalli 78′, Centi for Giacalone 78′.",
        it: "Primavera 2 gior. 5, 17 ott 2026, casa, Pescara 3–3 Salernitana (distinta). La distinta riporta anche \"4/18\" al 46′ (Mantini per Massini), ripetuto al 70′ – non chiaro. 4-3-3 (numerazione Pescara): Doronzo 1; Servalli 2, Rossi 5, Valori 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Shehaj 9, Giacalone 10. Sub: Bacalini per Morazzini 57′, Mantini per Massini 70′, Muzi per Servalli 78′, Centi per Giacalone 78′.",
      },
    },
    {
      id: 'pescara-vs-ascoli',
      label: { en: "vs Ascoli (5–2)", it: "vs Ascoli (5–2)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Servalli", RCB: "Rossi", LCB: "Valori", LB: "La Barba", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Giacalone", ST: "Turcu", LW: "Shehaj" }),
      notes: {
        en: "Primavera 2 MD4, 10 Oct 2026, home, Pescara 5–2 Ascoli (distinta). Troiano suspended. 4-3-3 (Pescara numbering): Doronzo 1; Servalli 2, Rossi 5, Valori 6, La Barba 3; Massini 8; Bonetto 4, Lettieri 11; Giacalone 7, Turcu 9, Shehaj 10. Subs: Centi for Turcu 54′, Di Leonardo for Bonetto 70′, Mantini for Massini 83′, Bacalini for Shehaj 83′.",
        it: "Primavera 2 gior. 4, 10 ott 2026, casa, Pescara 5–2 Ascoli (distinta). Troiano squalificato. 4-3-3 (numerazione Pescara): Doronzo 1; Servalli 2, Rossi 5, Valori 6, La Barba 3; Massini 8; Bonetto 4, Lettieri 11; Giacalone 7, Turcu 9, Shehaj 10. Sub: Centi per Turcu 54′, Di Leonardo per Bonetto 70′, Mantini per Massini 83′, Bacalini per Shehaj 83′.",
      },
    },
    {
      id: 'pescara-vs-monopoli',
      label: { en: "vs Monopoli (2–2)", it: "vs Monopoli (2–2)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Servalli", RCB: "Troiano", LCB: "Valori", LB: "Gui", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Giacalone", ST: "Bacalini", LW: "Shehaj" }),
      notes: {
        en: "Primavera 2 MD3, 19 Sep 2026, away, Monopoli 2–2 Pescara (distinta). Troiano sent off 83′. 4-3-3 (Pescara numbering): Doronzo 1; Servalli 2, Troiano 5, Valori 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Giacalone 7, Bacalini 9, Shehaj 10. Subs: Centi for Bonetto 46′, Turcu for Bacalini 66′, Muzi for Massini 66′, Mantini for Shehaj 79′, Cipollone for Servalli 84′.",
        it: "Primavera 2 gior. 3, 19 set 2026, trasferta, Monopoli 2–2 Pescara (distinta). Troiano espulso 83′. 4-3-3 (numerazione Pescara): Doronzo 1; Servalli 2, Troiano 5, Valori 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Giacalone 7, Bacalini 9, Shehaj 10. Sub: Centi per Bonetto 46′, Turcu per Bacalini 66′, Muzi per Massini 66′, Mantini per Shehaj 79′, Cipollone per Servalli 84′.",
      },
    },
    {
      id: 'pescara-vs-benevento',
      label: { en: "vs Benevento (3–1)", it: "vs Benevento (3–1)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Marrone", RCB: "Troiano", LCB: "Valori", LB: "Gui", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Giacalone", ST: "Bacalini", LW: "Shehaj" }),
      notes: {
        en: "Primavera 2 MD2, 12 Sep 2026, home, Pescara 3–1 Benevento (distinta). 4-3-3 (Pescara numbering): Doronzo 1; Marrone 2, Troiano 5, Valori 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Giacalone 7, Bacalini 9, Shehaj 10. Subs: Servalli for Marrone 61′, Orsini for Shehaj 71′, Mantini for Massini 71′, Turcu for Bacalini 87′, Di Leonardo for Lettieri 87′.",
        it: "Primavera 2 gior. 2, 12 set 2026, casa, Pescara 3–1 Benevento (distinta). 4-3-3 (numerazione Pescara): Doronzo 1; Marrone 2, Troiano 5, Valori 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Giacalone 7, Bacalini 9, Shehaj 10. Sub: Servalli per Marrone 61′, Orsini per Shehaj 71′, Mantini per Massini 71′, Turcu per Bacalini 87′, Di Leonardo per Lettieri 87′.",
      },
    },
    {
      id: 'pescara-vs-palermo',
      label: { en: "vs Palermo (1–3)", it: "vs Palermo (1–3)" },
      system: '4-3-3',
      players: pescara433({ GK: "Doronzo", RB: "Servalli", RCB: "Valori", LCB: "Troiano", LB: "Gui", CDM: "Massini", RCM: "Bonetto", LCM: "Lettieri", RW: "Morazzini", ST: "Bacalini", LW: "Shehaj" }),
      notes: {
        en: "Primavera 2 MD1, 5 Sep 2026, away, Palermo 3–1 Pescara (official tabellino). 4-3-3 (Pescara numbering): Doronzo 1; Servalli 2, Valori 5, Troiano 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Bacalini 9, Shehaj 10. Subs: Muzi for Troiano 46′, Turcu for Bacalini 58′, Giacalone for Morazzini 58′, Rossi for Valori 70′, Marrone for Gui 80′.",
        it: "Primavera 2 gior. 1, 5 set 2026, trasferta, Palermo 3–1 Pescara (tabellino ufficiale). 4-3-3 (numerazione Pescara): Doronzo 1; Servalli 2, Valori 5, Troiano 6, Gui 3; Massini 8; Bonetto 4, Lettieri 11; Morazzini 7, Bacalini 9, Shehaj 10. Sub: Muzi per Troiano 46′, Turcu per Bacalini 58′, Giacalone per Morazzini 58′, Rossi per Valori 70′, Marrone per Gui 80′.",
      },
    },
  ];
  pescara.squadDepth = {
    system: '1-4-3-3',
    note: {
      en: 'Last 7 matches (Ascoli 10/10, Salernitana 17/10, Bari 24/10, Spezia 1/11, Perugia 7/11, Cosenza 21/11, Pisa 28/11) from the distinte, 4-3-3 with Pescara numbering (4 RCM, 7 RW, 8 CDM, 10 LW, 11 LCM). Order = most starts in that slot.',
      it: 'Ultime 7 partite (Ascoli 10/10, Salernitana 17/10, Bari 24/10, Spezia 1/11, Perugia 7/11, Cosenza 21/11, Pisa 28/11) dalle distinte, 4-3-3 con la numerazione del Pescara (4 mezzala destra, 7 ala destra, 8 mediano, 10 ala sinistra, 11 mezzala sinistra). Ordine = più titolari in quel ruolo.',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', shirt: 1, players: [{ name: "Doronzo", starts: 5 }, { name: "Bonassi", starts: 2 }] },
      { role: 'RB', top: '24%', left: '18%', shirt: 2, players: [{ name: "Servalli", starts: 4 }, { name: "Marrone", starts: 3 }] },
      { role: 'RCB', top: '22%', left: '38%', shirt: 5, players: [{ name: "Rossi", starts: 3 }, { name: "Muzi", starts: 2 }, { name: "Valori", starts: 1 }, { name: "Troiano", starts: 1 }] },
      { role: 'LCB', top: '22%', left: '62%', shirt: 6, players: [{ name: "Valori", starts: 6 }, { name: "Troiano", starts: 1 }] },
      { role: 'LB', top: '24%', left: '82%', shirt: 3, players: [{ name: "Gui", starts: 3 }, { name: "Rossi", starts: 3 }, { name: "La Barba", starts: 1 }] },
      { role: 'CDM', top: '40%', left: '50%', shirt: 8, players: [{ name: "Massini", starts: 6 }, { name: "Di Leonardo", starts: 1 }] },
      { role: 'RCM', top: '52%', left: '32%', shirt: 4, players: [{ name: "Bonetto", starts: 6 }, { name: "Massini", starts: 1 }] },
      { role: 'LCM', top: '52%', left: '68%', shirt: 11, players: [{ name: "Lettieri", starts: 6 }, { name: "Bonetto", starts: 1 }] },
      { role: 'RW', top: '70%', left: '18%', shirt: 7, players: [{ name: "Morazzini", starts: 6 }, { name: "Giacalone", starts: 1 }] },
      { role: 'ST', top: '78%', left: '50%', shirt: 9, players: [{ name: "Shehaj", starts: 3 }, { name: "Bacalini", starts: 2 }, { name: "Turcu", starts: 1 }, { name: "Giacalone", starts: 1 }] },
      { role: 'LW', top: '70%', left: '82%', shirt: 10, players: [{ name: "Giacalone", starts: 4 }, { name: "Shehaj", starts: 3 }] },
    ],
  };
  /** Squad from the distinte (birth year as printed). Height/foot from Tuttocampo profiles, else Transfermarkt. No shirt numbers. */
  pescara.squad = [
    { name: "Leonardo Doronzo", position: 'GK', isGk: true, birthYear: 2009, heightCm: 191, preferredFoot: 'Destro' },
    { name: "Lorenzo Bonassi", position: 'GK', isGk: true, birthYear: 2009, heightCm: 190, preferredFoot: 'Destro' },
    { name: "Francesco Cappelletti", position: 'GK', isGk: true, birthYear: 2010 },
    { name: "Luca Russo", position: 'GK', isGk: true, birthYear: 2010, heightCm: 185, preferredFoot: 'Destro' },
    { name: "Alessandro Servalli", position: 'RB', birthYear: 2009, preferredFoot: 'Destro' },
    { name: "Lorenzo Marrone", position: 'RB', birthYear: 2009, preferredFoot: 'Destro' },
    { name: "Lapo Valori", position: 'LCB', birthYear: 2008, heightCm: 187 },
    { name: "Federico Muzi", position: 'RCB', birthYear: 2008 },
    { name: "Emanuele Pio Troiano", position: 'RCB', birthYear: 2010 },
    { name: "Simone D'Aversa", position: 'CB', birthYear: 2008 },
    { name: "Matteo Spinosi", position: 'CB', birthYear: 2010 },
    { name: "Christian Rossi", position: 'LB', birthYear: 2008, heightCm: 186, preferredFoot: 'Ambidestro' },
    { name: "George Lorenzo Gui", position: 'LB', birthYear: 2008, heightCm: 183, preferredFoot: 'Sinistro' },
    { name: "Jacopo La Barba", position: 'LB', birthYear: 2007, heightCm: 190, preferredFoot: 'Sinistro' },
    { name: "Nicolò Massini", position: 'CDM', birthYear: 2008, heightCm: 185, preferredFoot: 'Destro' },
    { name: "Lorenzo Di Leonardo", position: 'CDM', birthYear: 2008 },
    { name: "Felice Leonardi", position: 'CDM', birthYear: 2008, heightCm: 173, preferredFoot: 'Destro' },
    { name: "Matteo Bonetto", position: 'RCM', birthYear: 2008 },
    { name: "Alessandro Ferrante", position: 'ST', birthYear: 2008 },
    { name: "Francesco Mantini", position: 'RCM', birthYear: 2008, heightCm: 184, preferredFoot: 'Destro' },
    { name: "Christopher Lettieri", position: 'LCM', birthYear: 2009, preferredFoot: 'Destro' },
    { name: "Andrea Paolo Tarantelli", position: 'LCM', birthYear: 2008 },
    { name: "Pierpaolo Graziano", position: 'LCM', birthYear: 2009, heightCm: 158 },
    { name: "Manuel Orsini", position: 'CAM', birthYear: 2008 },
    { name: "Manuel Blasi", position: 'CAM', birthYear: 2008 },
    { name: "Luigi Morazzini", position: 'RW', birthYear: 2008, heightCm: 181, preferredFoot: 'Sinistro' },
    { name: "Alex Centi", position: 'RW', birthYear: 2010 },
    { name: "Matteo Maria Cipollone", position: 'RW', birthYear: 2010, heightCm: 176, preferredFoot: 'Destro' },
    { name: "Gabriele Giacalone", position: 'LW', birthYear: 2008, heightCm: 176, preferredFoot: 'Destro' },
    { name: "Alessandro Shehaj", position: 'ST', birthYear: 2008 },
    { name: "Lorenzo Bacalini", position: 'ST', birthYear: 2008, heightCm: 195 },
    { name: "Yanis Stefan Turcu", position: 'ST', birthYear: 2009, preferredFoot: 'Destro' },
  ];
}

/**
 * Palermo U19 — Primavera 2 girone B, next league opponent (Napoli v Palermo, 12 Dec 2026).
 * 4-3-3 mapped from the distinte numbers; Francesco's Palermo numbering: 1 GK, 2 RB, 3 LB, 4 CDM, 5 RCB, 6 LCB,
 * 7 RCM, 8 LCM, 9 ST, 10 LW, 11 RW. Palermo-only pitch numbers (override of the default P2 map): RCM 7, LCM 8, LW 10, RW 11.
 * Palermo's real shape rotates (3-5-2 / 4-4-2 / 4-3-2-1); all six sheets are read onto the 4-3-3 slots.
 * Depth = all six distinte (Salernitana 24/10 – Ascoli 5/12), starters only; subs are in mostSubAppearances.
 */
const palermo = OPPONENTS.find((o) => o.id === 'palermo');
if (palermo) {
  palermo.formationSystem = '1-4-3-3';
  const palermo433 = (p: Record<'GK' | 'RB' | 'RCB' | 'LCB' | 'LB' | 'CDM' | 'RCM' | 'LCM' | 'RW' | 'ST' | 'LW', string>): PitchPlayer[] => {
    const teamId = 'palermo';
    return [
      { number: 1, name: p.GK, role: 'GK', teamId, isGk: true, top: '10%', left: '50%' },
      { number: 2, name: p.RB, role: 'RB', teamId, top: '24%', left: '18%' },
      { number: 5, name: p.RCB, role: 'RCB', teamId, top: '22%', left: '38%' },
      { number: 6, name: p.LCB, role: 'LCB', teamId, top: '22%', left: '62%' },
      { number: 3, name: p.LB, role: 'LB', teamId, top: '24%', left: '82%' },
      { number: 4, name: p.CDM, role: 'CDM', teamId, top: '40%', left: '50%' },
      { number: 7, name: p.RCM, role: 'RCM', teamId, top: '52%', left: '32%' },
      { number: 8, name: p.LCM, role: 'LCM', teamId, top: '52%', left: '68%' },
      { number: 11, name: p.RW, role: 'RW', teamId, top: '70%', left: '18%' },
      { number: 9, name: p.ST, role: 'ST', teamId, top: '78%', left: '50%' },
      { number: 10, name: p.LW, role: 'LW', teamId, top: '70%', left: '82%' },
    ];
  };
  // Usual / most likely XI (most starts per slot over the six distinte; Schirliu left in at ST, Sciortino at LB and Bertolino at LW although all three may be unavailable).
  palermo.starters = palermo433({ GK: "Balaguss", RB: "Lentini", RCB: "Bennardo", LCB: "Bessa Ribeiro", LB: "Sciortino", CDM: "Balsamo", RCM: "Gargiulo", LCM: "Di Gregorio", RW: "Di Rienzo", ST: "Schirliu", LW: "Bertolino" });
  palermo.scoutedFormations = [
    {
      id: 'palermo-vs-ascoli',
      label: { en: "vs Ascoli (0–1)", it: "vs Ascoli (0–1)" },
      system: '4-3-3',
      players: palermo433({ GK: "Balaguss", RB: "Lentini", RCB: "Bennardo", LCB: "Bessa Ribeiro", LB: "Sciortino", CDM: "Balsamo", RCM: "Ribaudo", LCM: "Di Gregorio", RW: "Di Rienzo", ST: "Schirliu", LW: "Sabella" }),
      notes: {
        en: "Primavera 2 MD11, 5 Dec 2026, home, Palermo 0–1 Ascoli (HT 0–0), 12:00 at Centro sportivo A. Cardinale, Capaci (distinta + Transfermarkt). Goal: none for Palermo (Cicchitti 1′ for Ascoli). 4-3-3 (Palermo map): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Ribaudo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9, Sabella 10. Subs: Gargiulo for Ribaudo half-time, Amato for Di Rienzo half-time, Anghileri for Schirliu 53′, Squillacioti for Balsamo 61′, Scaccianoce for Lentini 68′.",
        it: "Primavera 2 gior. 11, 5 dic 2026, casa, Palermo 0–1 Ascoli (intervallo 0–0), ore 12:00 al Centro sportivo A. Cardinale di Capaci (distinta + Transfermarkt). Gol: nessuno per il Palermo (Cicchitti 1′ per l'Ascoli). 4-3-3 (mappa Palermo): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Ribaudo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9, Sabella 10. Sub: Gargiulo per Ribaudo intervallo, Amato per Di Rienzo intervallo, Anghileri per Schirliu 53′, Squillacioti per Balsamo 61′, Scaccianoce per Lentini 68′.",
      },
    },
    {
      id: 'palermo-vs-latina',
      label: { en: "vs Latina (1–0)", it: "vs Latina (1–0)" },
      system: '4-3-3',
      players: palermo433({ GK: "Balaguss", RB: "Lentini", RCB: "Bennardo", LCB: "Bessa Ribeiro", LB: "Sciortino", CDM: "Balsamo", RCM: "Gargiulo", LCM: "Di Gregorio", RW: "Sabella", ST: "Anghileri", LW: "Amato" }),
      notes: {
        en: "Primavera 2 MD10, 28 Nov 2026, home, Palermo 1–0 Latina (HT 1–0), 11:00 at Centro sportivo A. Cardinale, Capaci (distinta). Goal: Anghileri 14′ pt. 4-3-3 (Palermo map): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Sabella 11, Anghileri 9 (VC), Amato 10. Subs: Di Rienzo for Amato 61′, Schirliu for Anghileri 61′, Ribaudo for Gargiulo 67′, Puccio for Sabella 80′, Di Tusa for Balsamo 80′.",
        it: "Primavera 2 gior. 10, 28 nov 2026, casa, Palermo 1–0 Latina (intervallo 1–0), ore 11:00 al Centro sportivo A. Cardinale di Capaci (distinta). Gol: Anghileri 14′ pt. 4-3-3 (mappa Palermo): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Sabella 11, Anghileri 9 (VC), Amato 10. Sub: Di Rienzo per Amato 61′, Schirliu per Anghileri 61′, Ribaudo per Gargiulo 67′, Puccio per Sabella 80′, Di Tusa per Balsamo 80′.",
      },
    },
    {
      id: 'palermo-vs-pisa',
      label: { en: "vs Pisa (2–2)", it: "vs Pisa (2–2)" },
      system: '4-3-3',
      players: palermo433({ GK: "Balaguss", RB: "Lentini", RCB: "Bennardo", LCB: "Bessa Ribeiro", LB: "Sciortino", CDM: "Balsamo", RCM: "Gargiulo", LCM: "Di Gregorio", RW: "Di Rienzo", ST: "Schirliu", LW: "Sabella" }),
      notes: {
        en: "Primavera 2 MD9, 21 Nov 2026, away, Pisa 2–2 Palermo, 14:30 at Stadio A. Pagni, Peccioli (distinta). Goals: Anghileri 63′, Schirliu 76′. 4-3-3 (Palermo map): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9, Sabella 10. Subs: Puccio for Bennardo half-time, Amato for Di Rienzo half-time, Squillacioti for Lentini 62′, Anghileri for Balsamo 62′, Musto for Balaguss 71′.",
        it: "Primavera 2 gior. 9, 21 nov 2026, trasferta, Pisa 2–2 Palermo, ore 14:30 allo Stadio A. Pagni di Peccioli (distinta). Gol: Anghileri 63′, Schirliu 76′. 4-3-3 (mappa Palermo): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9, Sabella 10. Sub: Puccio per Bennardo intervallo, Amato per Di Rienzo intervallo, Squillacioti per Lentini 62′, Anghileri per Balsamo 62′, Musto per Balaguss 71′.",
      },
    },
    {
      id: 'palermo-vs-avellino',
      label: { en: "vs Avellino (0–0)", it: "vs Avellino (0–0)" },
      system: '4-3-3',
      players: palermo433({ GK: "Balaguss", RB: "Lentini", RCB: "Bennardo", LCB: "Bessa Ribeiro", LB: "Sciortino", CDM: "Balsamo", RCM: "Gargiulo", LCM: "Di Gregorio", RW: "Di Rienzo", ST: "Schirliu", LW: "Bertolino" }),
      notes: {
        en: "Primavera 2 MD8, 7 Nov 2026, away, Avellino 0–0 Palermo, 14:30 at Stadio M. Cianciulli, Volturara Irpina (distinta). No goals. 4-3-3 (Palermo map): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9, Bertolino 10 (sheet prints \"Salvatore Bertolino\"). Subs: Squillacioti for Lentini 57′, Puccio for Bennardo (minute not shown), Amato for Gargiulo 66′, Anghileri for Di Rienzo (minute not shown), Sabella for Schirliu 80′.",
        it: "Primavera 2 gior. 8, 7 nov 2026, trasferta, Avellino 0–0 Palermo, ore 14:30 allo Stadio M. Cianciulli di Volturara Irpina (distinta). Nessun gol. 4-3-3 (mappa Palermo): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9, Bertolino 10 (sheet prints \"Salvatore Bertolino\"). Sub: Squillacioti per Lentini 57′, Puccio per Bennardo (min. non indicato), Amato per Gargiulo 66′, Anghileri per Di Rienzo (min. non indicato), Sabella per Schirliu 80′.",
      },
    },
    {
      id: 'palermo-vs-catanzaro',
      label: { en: "vs Catanzaro (2–2)", it: "vs Catanzaro (2–2)" },
      system: '4-3-3',
      players: palermo433({ GK: "Balaguss", RB: "Lentini", RCB: "Bennardo", LCB: "Bessa Ribeiro", LB: "Puccio", CDM: "Di Tusa", RCM: "Gargiulo", LCM: "Di Gregorio", RW: "Sabella", ST: "Schirliu", LW: "Bertolino" }),
      notes: {
        en: "Primavera 2 MD7, 31 Oct 2026, home, Palermo 2–2 Catanzaro (HT 0–0), 14:30 at Centro sportivo A. Cardinale, Capaci (distinta). Goals: Amato 26′ st, Ribaudo 46′ st. 4-3-3 (Palermo map): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Puccio 3; Di Tusa 4; Gargiulo 7, Di Gregorio 8 (C); Sabella 11, Schirliu 9 (VC), Bertolino 10 (sheet prints \"Francesco Bertolino\"). Subs: Squillacioti for Lentini 58′, Di Rienzo for Di Tusa 58′, Lombardo for Puccio 58′, Ribaudo for Gargiulo 68′, Amato for Sabella 68′.",
        it: "Primavera 2 gior. 7, 31 ott 2026, casa, Palermo 2–2 Catanzaro (intervallo 0–0), ore 14:30 al Centro sportivo A. Cardinale di Capaci (distinta). Gol: Amato 26′ st, Ribaudo 46′ st. 4-3-3 (mappa Palermo): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Puccio 3; Di Tusa 4; Gargiulo 7, Di Gregorio 8 (C); Sabella 11, Schirliu 9 (VC), Bertolino 10 (sheet prints \"Francesco Bertolino\"). Sub: Squillacioti per Lentini 58′, Di Rienzo per Di Tusa 58′, Lombardo per Puccio 58′, Ribaudo per Gargiulo 68′, Amato per Sabella 68′.",
      },
    },
    {
      id: 'palermo-vs-salernitana',
      label: { en: "vs Salernitana (2–1)", it: "vs Salernitana (2–1)" },
      system: '4-3-3',
      players: palermo433({ GK: "Balaguss", RB: "Lentini", RCB: "Bennardo", LCB: "Bessa Ribeiro", LB: "Sciortino", CDM: "Balsamo", RCM: "Gargiulo", LCM: "Di Gregorio", RW: "Di Rienzo", ST: "Schirliu", LW: "Bertolino" }),
      notes: {
        en: "Primavera 2 MD6, 24 Oct 2026, away, Salernitana 1–2 Palermo, 14:00 at Stadio G. Troisi, Giffoni Valle Piana (distinta). Goals: Anghileri 91′, Bertolino 94′. Sciortino (70′) and Anghileri (91′) sent off. 4-3-3 (Palermo map): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9 (VC), Bertolino 10. Subs: Di Tusa for Di Gregorio 46′, Amato for Di Rienzo 58′, Puccio for Lentini 83′, Squillacioti for Gargiulo 83′, Anghileri for Bennardo 85′.",
        it: "Primavera 2 gior. 6, 24 ott 2026, trasferta, Salernitana 1–2 Palermo, ore 14:00 allo Stadio G. Troisi di Giffoni Valle Piana (distinta). Gol: Anghileri 91′, Bertolino 94′. Sciortino (70′) e Anghileri (91′) espulsi. 4-3-3 (mappa Palermo): Balaguss 1; Lentini 2, Bennardo 5, Bessa Ribeiro 6, Sciortino 3; Balsamo 4; Gargiulo 7, Di Gregorio 8 (C); Di Rienzo 11, Schirliu 9 (VC), Bertolino 10. Sub: Di Tusa per Di Gregorio 46′, Amato per Di Rienzo 58′, Puccio per Lentini 83′, Squillacioti per Gargiulo 83′, Anghileri per Bennardo 85′.",
      },
    },
  ];
  palermo.squadDepth = {
    system: '1-4-3-3',
    note: {
      en: 'Last 6 matches (Salernitana 24/10, Catanzaro 31/10, Avellino 7/11, Pisa 21/11, Latina 28/11, Ascoli 5/12) from the distinte, read onto a 4-3-3 with Palermo numbering (7 RCM, 8 LCM, 10 LW, 11 RW). Order = most starts in that slot.',
      it: 'Ultime 6 partite (Salernitana 24/10, Catanzaro 31/10, Avellino 7/11, Pisa 21/11, Latina 28/11, Ascoli 5/12) dalle distinte, lette su un 4-3-3 con la numerazione del Palermo (7 mezzala destra, 8 mezzala sinistra, 10 ala sinistra, 11 ala destra). Ordine = più presenze da titolare nello slot.',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', shirt: 1, players: [{ name: "Balaguss", starts: 6 }] },
      { role: 'RB', top: '24%', left: '18%', shirt: 2, players: [{ name: "Lentini", starts: 6 }] },
      { role: 'RCB', top: '22%', left: '38%', shirt: 5, players: [{ name: "Bennardo", starts: 6 }] },
      { role: 'LCB', top: '22%', left: '62%', shirt: 6, players: [{ name: "Bessa Ribeiro", starts: 6 }] },
      { role: 'LB', top: '24%', left: '82%', shirt: 3, players: [{ name: "Sciortino", starts: 5 }, { name: "Puccio", starts: 1 }] },
      { role: 'CDM', top: '40%', left: '50%', shirt: 4, players: [{ name: "Balsamo", starts: 5 }, { name: "Di Tusa", starts: 1 }] },
      { role: 'RCM', top: '52%', left: '32%', shirt: 7, players: [{ name: "Gargiulo", starts: 5 }, { name: "Ribaudo", starts: 1 }] },
      { role: 'LCM', top: '52%', left: '68%', shirt: 8, players: [{ name: "Di Gregorio", starts: 6 }] },
      { role: 'RW', top: '70%', left: '18%', shirt: 11, players: [{ name: "Di Rienzo", starts: 4 }, { name: "Sabella", starts: 2 }] },
      { role: 'ST', top: '78%', left: '50%', shirt: 9, players: [{ name: "Schirliu", starts: 5 }, { name: "Anghileri", starts: 1 }] },
      { role: 'LW', top: '70%', left: '82%', shirt: 10, players: [{ name: "Bertolino", starts: 3 }, { name: "Sabella", starts: 2 }, { name: "Amato", starts: 1 }] },
    ],
  };
  /** Came-on appearances from the six distinte (Avellino: two sub minutes not written on the sheet). */
  palermo.mostSubAppearances = [
    { name: 'Amato', count: 5, role: 'ST' },
    { name: 'Squillacioti', count: 5, role: 'RM' },
    { name: 'Anghileri', count: 4, role: 'ST' },
    { name: 'Puccio', count: 4, role: 'LB' },
    { name: 'Di Rienzo', count: 2, role: 'RW' },
    { name: 'Di Tusa', count: 2, role: 'CDM' },
    { name: 'Ribaudo', count: 2, role: 'CM' },
    { name: 'Gargiulo', count: 1, role: 'RCM' },
    { name: 'Lombardo', count: 1, role: 'DF' },
    { name: 'Musto', count: 1, role: 'GK' },
    { name: 'Sabella', count: 1, role: 'ST' },
    { name: 'Scaccianoce', count: 1, role: 'CM' },
    { name: 'Schirliu', count: 1, role: 'ST' },
  ];
  palermo.substitutes = [
    { name: 'Amato' },
    { name: 'Squillacioti' },
    { name: 'Anghileri' },
    { name: 'Puccio' },
    { name: 'Di Rienzo' },
    { name: 'Di Tusa' },
    { name: 'Ribaudo' },
    { name: 'Gargiulo' },
    { name: 'Lombardo' },
    { name: 'Musto' },
    { name: 'Sabella' },
    { name: 'Scaccianoce' },
    { name: 'Schirliu' },
  ];
  /** Squad from the distinte, Transfermarkt and palermofc.com (birth dates: club site, else TM/worldfootball). Height/foot only where a source lists them (Transfermarkt profiles). No shirt numbers. */
  palermo.squad = [
    { name: "Nils Balaguss", position: 'GK', isGk: true, birthYear: 2008, dateOfBirth: '2008-03-14', heightCm: 198, preferredFoot: 'Destro' },
    { name: "Riccardo Musto", position: 'GK', isGk: true, birthYear: 2009, dateOfBirth: '2009-08-02', preferredFoot: 'Sinistro' },
    { name: "Vittorio Renier", position: 'GK', isGk: true, birthYear: 2009, dateOfBirth: '2009-05-14' },
    { name: "Samuele Lentini", position: 'RB', birthYear: 2009, dateOfBirth: '2009-12-21', preferredFoot: 'Destro' },
    { name: "Valentino Selvaggio", position: 'RB', birthYear: 2010, dateOfBirth: '2010-09-11' },
    { name: "Alessio Bennardo", position: 'RCB', birthYear: 2009, dateOfBirth: '2009-02-20' },
    { name: "Matheus Bessa Ribeiro", position: 'LCB', birthYear: 2008, dateOfBirth: '2008-01-31', preferredFoot: 'Sinistro' },
    { name: "Riccardo Sciortino", position: 'CB / LB', birthYear: 2009, dateOfBirth: '2009-03-05', preferredFoot: 'Sinistro' },
    { name: "Arjan Singh Plaha", position: 'CB', birthYear: 2008, dateOfBirth: '2008-11-09', heightCm: 189, preferredFoot: 'Destro' },
    { name: "Matteo Puccio", position: 'LB', birthYear: 2009, dateOfBirth: '2009-03-11', preferredFoot: 'Sinistro' },
    { name: "Rosario Lombardo", position: 'DF', birthYear: 2009, dateOfBirth: '2009-09-14' },
    { name: "Federico Tarantino", position: 'DF', birthYear: 2009, dateOfBirth: '2009-06-14' },
    { name: "Riccardo Di Tusa", position: 'CDM', birthYear: 2009, dateOfBirth: '2009-03-01', preferredFoot: 'Destro' },
    { name: "Francesco Balsamo", position: 'CDM', birthYear: 2009, dateOfBirth: '2009-10-06', preferredFoot: 'Destro' },
    { name: "Angelo Di Gregorio", position: 'LCM', birthYear: 2008, dateOfBirth: '2008-12-10' },
    { name: "Francesco Gargiulo", position: 'RCM', birthYear: 2009, dateOfBirth: '2009-04-15', preferredFoot: 'Destro' },
    { name: "Alessandro Ribaudo", position: 'CM', birthYear: 2008, dateOfBirth: '2008-11-01', heightCm: 180, preferredFoot: 'Destro' },
    { name: "Alessio Gianluca Scaccianoce", position: 'CM', birthYear: 2010, dateOfBirth: '2010-01-20' },
    { name: "Salvatore Squillacioti", position: 'RM', birthYear: 2008, dateOfBirth: '2008-07-11', heightCm: 184, preferredFoot: 'Destro' },
    { name: "Salvatore Lucio Di Rienzo", position: 'RW', birthYear: 2009, dateOfBirth: '2009-10-14', preferredFoot: 'Sinistro' },
    { name: "Pietro Salvatore Bertolino", position: 'LW', birthYear: 2009, dateOfBirth: '2009-03-12', preferredFoot: 'Destro' },
    { name: "Alberto Sabella", position: 'ST', birthYear: 2009, dateOfBirth: '2009-02-05', preferredFoot: 'Destro' },
    { name: "Giulio Anghileri", position: 'ST', birthYear: 2008, dateOfBirth: '2008-01-07', heightCm: 195, preferredFoot: 'Destro' },
    { name: "Maxim Schirliu", position: 'ST', birthYear: 2008, dateOfBirth: '2008-03-29', heightCm: 185, preferredFoot: 'Destro' },
    { name: "Salvatore Amato", position: 'ST', birthYear: 2008, dateOfBirth: '2008-01-25' },
    { name: "Andrea Profeta", position: 'ST', birthYear: 2008, dateOfBirth: '2008-05-28' },
    { name: "Illa Tomiuk", birthYear: 2010 },
  ];
}

/**
 * Latina U19 — Primavera 2 girone B, next league opponent (Latina v Napoli, 19 Dec 2026).
 * 1-5-3-2 read by shirt number from the last four distinte (MD9 Monopoli 21/11, MD10 Palermo 28/11, MD11 Pisa 5/12, MD12 Pescara 12/12 — newest).
 * Latina numbering (Francesco): 1 GK, 2 LWB, 3 RCB, 4 CDM, 5 LCB, 6 CCB, 7 RWB, 8 LCM, 9 LST, 10 RCM, 11 RST.
 * Latina-only pitch numbers (PRIMAVERA2_TEAM_POSITION_SHIRT.latina); the default P2 map and every other opponent are unchanged.
 * Depth = the four distinte, starters only; sub appearances are in mostSubAppearances.
 */
const latina = OPPONENTS.find((o) => o.id === 'latina');
if (latina) {
  latina.formationSystem = '1-5-3-2';
  const latina532 = (p: Record<'GK' | 'LWB' | 'RCB' | 'CDM' | 'LCB' | 'CCB' | 'RWB' | 'LCM' | 'LST' | 'RCM' | 'RST', string>): PitchPlayer[] => {
    const teamId = 'latina';
    return [
      { number: 1, name: p.GK, role: 'GK', teamId, isGk: true, top: '10%', left: '50%' },
      { number: 7, name: p.RWB, role: 'RWB', teamId, top: '34%', left: '10%' },
      { number: 3, name: p.RCB, role: 'RCB', teamId, top: '24%', left: '30%' },
      { number: 6, name: p.CCB, role: 'CCB', teamId, top: '22%', left: '50%' },
      { number: 5, name: p.LCB, role: 'LCB', teamId, top: '24%', left: '70%' },
      { number: 2, name: p.LWB, role: 'LWB', teamId, top: '34%', left: '90%' },
      { number: 10, name: p.RCM, role: 'RCM', teamId, top: '56%', left: '30%' },
      { number: 4, name: p.CDM, role: 'CDM', teamId, top: '44%', left: '50%' },
      { number: 8, name: p.LCM, role: 'LCM', teamId, top: '56%', left: '70%' },
      { number: 11, name: p.RST, role: 'RST', teamId, top: '78%', left: '40%' },
      { number: 9, name: p.LST, role: 'LST', teamId, top: '78%', left: '60%' },
    ];
  };
  // Probable XI vs Napoli (19 Dec 2026): the usual 5-3-2 without the two suspended players. Ienco (4) and Lissoni (7) take
  // De Fraia's and Palomba's slots as in the Pescara game (12 Dec); Bacilieri (captain) and Marroni served their one-match ban at Pescara.
  latina.starters = latina532({ GK: "Sbaccanti", LWB: "Marroni", RCB: "Bacilieri", CDM: "Ienco", LCB: "Papa", CCB: "Chittaro", RWB: "Lissoni", LCM: "Mutarelli", LST: "Traunini", RCM: "Troiano", RST: "Lo Bianco" });
  latina.scoutedFormations = [
    {
      id: 'latina-pescara',
      label: { en: "vs Pescara (2–0)", it: "vs Pescara (2–0)" },
      system: '5-3-2',
      players: latina532({ GK: "Sbaccanti", LWB: "Cacciotti", RCB: "Pantalone", CDM: "Ienco", LCB: "Grilanc", CCB: "Chittaro", RWB: "Lissoni", LCM: "Saurini", LST: "Traunini", RCM: "Callarà", RST: "Troiano" }),
      notes: {
        en: "Primavera 2 MD12, 12 Dec 2026, away, Pescara 0–2 Latina, 14:30 at Stadio Comunale L. Petruzzi, Città Sant'Angelo (official distinta). Coach Andrea Esposito. Goals: Lo Bianco 39′ and 48′ (2nd half, minute within the half as printed; scorer's name from Gazzetta Regionale). Yellow cards: Grilanc 11′ 2nd half, Ciaffei 37′ 2nd half. Corners: Pescara 7, Latina 4. Latina suspended: De Fraia, Palomba, Bacilieri, Marroni. 5-3-2 (Latina numbering): Sbaccanti 1; Cacciotti 2, Pantalone 3, Grilanc 5, Chittaro 6, Lissoni 7; Ienco 4, Saurini 8 (C), Callarà 10; Traunini 9 (VC), Troiano 11. Subs (2nd half): Lo Bianco for Callarà 15′, Ciaffei for Cacciotti 21′, Modugno for Ienco 32′, Baldacci for Traunini 32′.",
        it: "Primavera 2 gior. 12, 12 dic 2026, trasferta, Pescara 0–2 Latina, ore 14:30 allo Stadio Comunale L. Petruzzi di Città Sant'Angelo (distinta ufficiale). Allenatore Andrea Esposito. Gol: Lo Bianco 39′ e 48′ (secondo tempo, minuto del tempo come da distinta; nome del marcatore da Gazzetta Regionale). Ammoniti: Grilanc 11′ st, Ciaffei 37′ st. Calci d'angolo: Pescara 7, Latina 4. Squalificati Latina: De Fraia, Palomba, Bacilieri, Marroni. 5-3-2 (numerazione Latina): Sbaccanti 1; Cacciotti 2, Pantalone 3, Grilanc 5, Chittaro 6, Lissoni 7; Ienco 4, Saurini 8 (C), Callarà 10; Traunini 9 (VC), Troiano 11. Sub (secondo tempo): Lo Bianco per Callarà 15′, Ciaffei per Cacciotti 21′, Modugno per Ienco 32′, Baldacci per Traunini 32′.",
      },
    },
    {
      id: 'latina-pisa',
      label: { en: "vs Pisa (0–0)", it: "vs Pisa (0–0)" },
      system: '5-3-2',
      players: latina532({ GK: "Sbaccanti", LWB: "Marroni", RCB: "Bacilieri", CDM: "De Fraia", LCB: "Chittaro", CCB: "Pantalone", RWB: "Palomba", LCM: "Saurini", LST: "Modugno", RCM: "Troiano", RST: "Lo Bianco" }),
      notes: {
        en: "Primavera 2 MD11, 5 Dec 2026, home, Latina 0–0 Pisa (distinta; red card from Transfermarkt). Coach Esposito. De Fraia (C) sent off 90′. 5-3-2 (Latina numbering): Sbaccanti 1; Marroni 2, Bacilieri 3 (VC), Chittaro 5, Pantalone 6, Palomba 7; De Fraia 4, Saurini 8, Troiano 10; Modugno 9, Lo Bianco 11. Subs: Traunini for Modugno 49′, Baldacci for Saurini 63′, Lissoni for Traunini 87′, Saccheri for Marroni 87′.",
        it: "Primavera 2 gior. 11, 5 dic 2026, casa, Latina 0–0 Pisa (distinta; espulsione da Transfermarkt). Allenatore Esposito. De Fraia (C) espulso al 90′. 5-3-2 (numerazione Latina): Sbaccanti 1; Marroni 2, Bacilieri 3 (VC), Chittaro 5, Pantalone 6, Palomba 7; De Fraia 4, Saurini 8, Troiano 10; Modugno 9, Lo Bianco 11. Sub: Traunini per Modugno 49′, Baldacci per Saurini 63′, Lissoni per Traunini 87′, Saccheri per Marroni 87′.",
      },
    },
    {
      id: 'latina-palermo',
      label: { en: "vs Palermo (0–1)", it: "vs Palermo (0–1)" },
      system: '5-3-2',
      players: latina532({ GK: "Sbaccanti", LWB: "Marroni", RCB: "Bacilieri", CDM: "De Fraia", LCB: "Papa", CCB: "Grilanc", RWB: "Baldacci", LCM: "Mutarelli", LST: "Traunini", RCM: "Modugno", RST: "Lo Bianco" }),
      notes: {
        en: "Primavera 2 MD10, 28 Nov 2026, away, Palermo 1–0 Latina (distinta). Coach Esposito. Goal: Anghileri 14′ (Palermo, Transfermarkt). 5-3-2 (Latina numbering): Sbaccanti 1; Marroni 2, Bacilieri 3 (VC), Papa 5, Grilanc 6, Baldacci 7; De Fraia 4 (C), Mutarelli 8, Modugno 10; Traunini 9, Lo Bianco 11. Subs (minute within the half as printed): Pantalone for Papa 23′ 1st half, Palomba for Mutarelli half-time, Rossi for Modugno 25′ 2nd half, Troiano for De Fraia 35′ 2nd half, De Caro for Lo Bianco 35′ 2nd half.",
        it: "Primavera 2 gior. 10, 28 nov 2026, trasferta, Palermo 1–0 Latina (distinta). Allenatore Esposito. Gol: Anghileri 14′ (Palermo, Transfermarkt). 5-3-2 (numerazione Latina): Sbaccanti 1; Marroni 2, Bacilieri 3 (VC), Papa 5, Grilanc 6, Baldacci 7; De Fraia 4 (C), Mutarelli 8, Modugno 10; Traunini 9, Lo Bianco 11. Sub (minuto del tempo come da distinta): Pantalone per Papa 23′ pt, Palomba per Mutarelli intervallo, Rossi per Modugno 25′ st, Troiano per De Fraia 35′ st, De Caro per Lo Bianco 35′ st.",
      },
    },
    {
      id: 'latina-monopoli',
      label: { en: "vs Monopoli (1–2)", it: "vs Monopoli (1–2)" },
      system: '5-3-2',
      players: latina532({ GK: "Sbaccanti", LWB: "Marroni", RCB: "Bacilieri", CDM: "De Fraia", LCB: "Papa", CCB: "Chittaro", RWB: "Palomba", LCM: "Mutarelli", LST: "Traunini", RCM: "Troiano", RST: "Lo Bianco" }),
      notes: {
        en: "Primavera 2 MD9, 21 Nov 2026, home, Latina 1–2 Monopoli (distinta; score and goals Mondo Primavera + Transfermarkt). The sheet lists Francesco Pacini as coach. Goal for Latina: Troiano 65′. 5-3-2 (Latina numbering): Sbaccanti 1; Marroni 2, Bacilieri 3 (VC), Papa 5, Chittaro 6, Palomba 7; De Fraia 4 (C), Mutarelli 8, Troiano 10; Traunini 9, Lo Bianco 11. Subs (Transfermarkt; no substitution details on the distinta): Grilanc for Traunini 73′, Modugno for Troiano 82′, Baldacci for Palomba 82′, Callarà for Marroni 87′, Saccheri for Mutarelli 87′.",
        it: "Primavera 2 gior. 9, 21 nov 2026, casa, Latina 1–2 Monopoli (distinta; risultato e gol da Mondo Primavera + Transfermarkt). La distinta riporta Francesco Pacini come allenatore. Gol del Latina: Troiano 65′. 5-3-2 (numerazione Latina): Sbaccanti 1; Marroni 2, Bacilieri 3 (VC), Papa 5, Chittaro 6, Palomba 7; De Fraia 4 (C), Mutarelli 8, Troiano 10; Traunini 9, Lo Bianco 11. Sub (Transfermarkt; nessun dettaglio dei cambi sulla distinta): Grilanc per Traunini 73′, Modugno per Troiano 82′, Baldacci per Palomba 82′, Callarà per Marroni 87′, Saccheri per Mutarelli 87′.",
      },
    },
    {
      id: 'latina-benevento',
      label: { en: "vs Benevento (0–1)", it: "vs Benevento (0–1)" },
      system: '5-3-2',
      players: latina532({ GK: "Sbaccanti", LWB: "Marroni", RCB: "Bacilieri", CDM: "De Fraia", LCB: "Papa", CCB: "Chittaro", RWB: "Palomba", LCM: "Mutarelli", LST: "Traunini", RCM: "Troiano", RST: "Modugno" }),
      notes: {
        en: "Primavera 2 MD8, 7 Nov 2026, home, Latina 0–1 Benevento (distinta). Coach Esposito. Goal: Benevento #10 35′ 2nd half. Yellow cards: Marroni, Traunini, Chittaro. Red card: Perandini 14 (bench). 5-3-2 (Latina numbering): Sbaccanti 1; Marroni 2, Bacilieri 3, Papa 5, Chittaro 6, Palomba 7; De Fraia 4, Mutarelli 8, Troiano 10; Traunini 9, Modugno 11. Subs (2nd half): Giora for Sbaccanti 1′, Lo Bianco for Mutarelli 24′, Baldacci for Modugno 24′, Saccheri for Marroni 32′, Lissoni for Troiano 32′.",
        it: "Primavera 2 gior. 8, 7 nov 2026, casa, Latina 0–1 Benevento (distinta). Allenatore Esposito. Gol: Benevento n. 10 35′ st. Ammoniti: Marroni, Traunini, Chittaro. Espulso: Perandini 14 (panchina). 5-3-2 (numerazione Latina): Sbaccanti 1; Marroni 2, Bacilieri 3, Papa 5, Chittaro 6, Palomba 7; De Fraia 4, Mutarelli 8, Troiano 10; Traunini 9, Modugno 11. Sub (secondo tempo): Giora per Sbaccanti 1′, Lo Bianco per Mutarelli 24′, Baldacci per Modugno 24′, Saccheri per Marroni 32′, Lissoni per Troiano 32′.",
      },
    },
  ];
  latina.squadDepth = {
    system: '1-5-3-2',
    note: {
      en: 'Last 4 matches (Monopoli 21/11, Palermo 28/11, Pisa 5/12, Pescara 12/12) from the distinte, read onto a 5-3-2 by shirt number with Latina numbering (2 LWB, 3 RCB, 5 LCB, 6 CCB, 7 RWB, 4 CDM, 8 LCM, 10 RCM, 9 LST, 11 RST). Order = most starts in that slot (ties: most recent start first).',
      it: 'Ultime 4 partite (Monopoli 21/11, Palermo 28/11, Pisa 5/12, Pescara 12/12) dalle distinte, lette su un 5-3-2 per numero di maglia con la numerazione del Latina (2 esterno sinistro, 3 difensore centrale destro, 5 difensore centrale sinistro, 6 difensore centrale, 7 esterno destro, 4 mediano, 8 mezzala sinistra, 10 mezzala destra, 9 attaccante sinistro, 11 attaccante destro). Ordine = più presenze da titolare nello slot (a pari merito: prima l\'ultima presenza).',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', shirt: 1, players: [{ name: "Sbaccanti", starts: 4 }] },
      { role: 'RWB', top: '34%', left: '10%', shirt: 7, players: [{ name: "Palomba", starts: 2 }, { name: "Lissoni", starts: 1 }, { name: "Baldacci", starts: 1 }] },
      { role: 'RCB', top: '24%', left: '30%', shirt: 3, players: [{ name: "Bacilieri", starts: 3 }, { name: "Pantalone", starts: 1 }] },
      { role: 'CCB', top: '22%', left: '50%', shirt: 6, players: [{ name: "Chittaro", starts: 2 }, { name: "Pantalone", starts: 1 }, { name: "Grilanc", starts: 1 }] },
      { role: 'LCB', top: '24%', left: '70%', shirt: 5, players: [{ name: "Papa", starts: 2 }, { name: "Grilanc", starts: 1 }, { name: "Chittaro", starts: 1 }] },
      { role: 'LWB', top: '34%', left: '90%', shirt: 2, players: [{ name: "Marroni", starts: 3 }, { name: "Cacciotti", starts: 1 }] },
      { role: 'RCM', top: '56%', left: '30%', shirt: 10, players: [{ name: "Troiano", starts: 2 }, { name: "Callarà", starts: 1 }, { name: "Modugno", starts: 1 }] },
      { role: 'CDM', top: '44%', left: '50%', shirt: 4, players: [{ name: "De Fraia", starts: 3 }, { name: "Ienco", starts: 1 }] },
      { role: 'LCM', top: '56%', left: '70%', shirt: 8, players: [{ name: "Saurini", starts: 2 }, { name: "Mutarelli", starts: 2 }] },
      { role: 'RST', top: '78%', left: '40%', shirt: 11, players: [{ name: "Lo Bianco", starts: 3 }, { name: "Troiano", starts: 1 }] },
      { role: 'LST', top: '78%', left: '60%', shirt: 9, players: [{ name: "Traunini", starts: 3 }, { name: "Modugno", starts: 1 }] },
    ],
  };
  /** Came-on appearances over the four games (who came on: distinte MD10/MD11/MD12 + Transfermarkt MD9). Role = the position the player came on in where a distinta shows it (MD10, MD11, MD12; most recent one if several); for players who only came on in MD9 (no sub pairings on the sheet provided) it is their usual squad position. */
  latina.mostSubAppearances = [
    { name: "Baldacci", count: 3, role: 'LST' },
    { name: "Modugno", count: 2, role: 'CDM' },
    { name: "Saccheri", count: 2, role: 'LWB' },
    { name: "Callarà", count: 1, role: 'RW' },
    { name: "Ciaffei", count: 1, role: 'LWB' },
    { name: "De Caro", count: 1, role: 'RST' },
    { name: "Grilanc", count: 1, role: 'CCB' },
    { name: "Lissoni", count: 1, role: 'LST' },
    { name: "Lo Bianco", count: 1, role: 'RCM' },
    { name: "Palomba", count: 1, role: 'LCM' },
    { name: "Pantalone", count: 1, role: 'LCB' },
    { name: "Rossi", count: 1, role: 'RCM' },
    { name: "Traunini", count: 1, role: 'LST' },
    { name: "Troiano", count: 1, role: 'CDM' },
  ];
  latina.substitutes = [
    { name: "Simone Baldacci" },
    { name: "Emanuele Modugno" },
    { name: "Alessandro Saccheri" },
    { name: "Nicholas Callarà" },
    { name: "Nicolò Ciaffei", position: 'LWB' },
    { name: "Lorenzo De Caro", position: 'RST' },
    { name: "Gioele Grilanc" },
    { name: "Mattia Lissoni" },
    { name: "Andrea Lo Bianco" },
    { name: "Mattia Palomba", position: 'LCM' },
    { name: "Lorenzo Sabatino Pantalone", position: 'LCB' },
    { name: "Matteo Rossi", position: 'RCM' },
    { name: "Diego Traunini", position: 'LST' },
    { name: "Federico Troiano", position: 'CDM' },
  ];
  /** Squad from the distinte and Transfermarkt (full names as printed there; birth dates from Transfermarkt, left out where TM shows only 01/01). Height/foot only where a source lists them (Transfermarkt; Tuttosport for Sbaccanti's foot). No shirt numbers. */
  latina.squad = [
    { name: "Christian Sbaccanti", position: "GK", isGk: true, birthYear: 2008, dateOfBirth: "2008-05-14", preferredFoot: "Sinistro" },
    { name: "Federico Giora", position: "GK", isGk: true, birthYear: 2008, dateOfBirth: "2008-09-11", preferredFoot: "Destro" },
    { name: "Andrea Orecchioni", position: "GK", isGk: true, birthYear: 2008, dateOfBirth: "2008-02-24", heightCm: 190, preferredFoot: "Destro" },
    { name: "Luigi Capasso", position: "GK", isGk: true, birthYear: 2010, dateOfBirth: "2010-05-11" },
    { name: "Nicolò Marroni", position: "LWB", birthYear: 2009, dateOfBirth: "2009-10-01" },
    { name: "Giacomo Bacilieri", position: "RCB", birthYear: 2008, dateOfBirth: "2008-02-27", heightCm: 193, preferredFoot: "Destro" },
    { name: "Manuel Papa", position: "LCB", birthYear: 2009, dateOfBirth: "2009-02-18" },
    { name: "Daniele Chittaro", position: "CCB", birthYear: 2008, dateOfBirth: "2008-01-02", heightCm: 182, preferredFoot: "Sinistro" },
    { name: "Gioele Grilanc", position: "LCB", birthYear: 2009, dateOfBirth: "2009-03-01" },
    { name: "Lorenzo Sabatino Pantalone", position: "RCB", birthYear: 2009, dateOfBirth: "2009-07-28", heightCm: 184, preferredFoot: "Sinistro" },
    { name: "Alessandro Saccheri", position: "LWB", birthYear: 2008, dateOfBirth: "2008-02-06", heightCm: 180, preferredFoot: "Sinistro" },
    { name: "Davide De Marchi", position: "CB", birthYear: 2007, dateOfBirth: "2007-04-24", heightCm: 190 },
    { name: "Gabriele Lupi", position: "CB", birthYear: 2007, dateOfBirth: "2007-12-20" },
    { name: "Leonardo Cacciotti", position: "LWB", birthYear: 2009, preferredFoot: "Sinistro" },
    { name: "Nicolò Ciaffei", position: "LWB", birthYear: 2009, dateOfBirth: "2009-04-22", heightCm: 178, preferredFoot: "Destro" },
    { name: "Mattia Palomba", position: "RWB", birthYear: 2009, suspension: { matches: 2, through: "2026-12-19", reason: { en: "Disrespectful words to the referee after the game (Latina–Pisa, 5 Dec)", it: "Espressioni irriguardose all'Arbitro al termine della gara (Latina–Pisa, 5 dic)" }, source: "C.U. LNPB n.76 del 09/12/2026 (Giudice Sportivo, Primavera 2, 11ª giornata)" } },
    { name: "Simone Baldacci", position: "RWB / LCM", birthYear: 2009, dateOfBirth: "2009-07-09" },
    { name: "Davide De Fraia", position: "CDM", birthYear: 2008, dateOfBirth: "2008-01-30", preferredFoot: "Destro", suspension: { matches: 3, through: "2027-01-09", reason: { en: "Kicked an opponent, 46th minute of the 2nd half (Latina–Pisa, 5 Dec)", it: "Calcio a un avversario al 46° del secondo tempo (Latina–Pisa, 5 dic)" }, source: "C.U. LNPB n.76 del 09/12/2026 (Giudice Sportivo, Primavera 2, 11ª giornata)" } },
    { name: "Matteo Mutarelli", position: "LCM", birthYear: 2008, dateOfBirth: "2008-07-05" },
    { name: "Pierluigi Saurini", position: "LCM", birthYear: 2007, dateOfBirth: "2007-02-10", heightCm: 190, preferredFoot: "Destro" },
    { name: "Federico Troiano", position: "RCM", birthYear: 2008, dateOfBirth: "2008-07-24" },
    { name: "Diego Catasus", position: "CM", birthYear: 2005, dateOfBirth: "2005-04-03", heightCm: 172, preferredFoot: "Destro" },
    { name: "Vincenzo De Bernardo", birthYear: 2009, dateOfBirth: "2009-12-04" },
    { name: "Davide Perandini", birthYear: 2010, dateOfBirth: "2010-08-26" },
    { name: "Gabriele Ienco", position: "CDM", birthYear: 2008, dateOfBirth: "2008-04-23" },
    { name: "Nicholas Callarà", position: "RCM", birthYear: 2008, dateOfBirth: "2008-10-25", preferredFoot: "Sinistro" },
    { name: "Diego Traunini", position: "LST", birthYear: 2008 },
    { name: "Emanuele Modugno", position: "LST / RCM", birthYear: 2008, dateOfBirth: "2008-01-19", preferredFoot: "Destro" },
    { name: "Andrea Lo Bianco", position: "RST", birthYear: 2008, dateOfBirth: "2008-07-20", preferredFoot: "Destro" },
    { name: "Mattia Lissoni", position: "RWB", birthYear: 2009, dateOfBirth: "2009-02-25", heightCm: 180, preferredFoot: "Destro" },
    { name: "Lorenzo De Caro", position: "RST", birthYear: 2007, dateOfBirth: "2007-01-28" },
    { name: "Matteo Rossi", position: "RCM", birthYear: 2009 },
    { name: "Girolamo Ionta", position: "ST", birthYear: 2009, dateOfBirth: "2009-05-19", preferredFoot: "Destro" },
    { name: "Andrea Vermicelli", position: "ST", birthYear: 2009, dateOfBirth: "2009-06-09", heightCm: 172, preferredFoot: "Destro" },
    { name: "Nicolò Cucchi", position: "ST", birthYear: 2009, dateOfBirth: "2009-03-22", heightCm: 175, preferredFoot: "Destro" },
    { name: "Christian Iazzetta", position: "ST", birthYear: 2009, dateOfBirth: "2009-09-03", heightCm: 170, preferredFoot: "Sinistro" },
    // On the Pescara–Latina distinta (12/12) only: surname and birth year as printed; first name from Tuttocampo player pages; no date of birth, position, height or foot.
    { name: "Fabio Dorelfi", birthYear: 2009 },
    { name: "Alex Belli", birthYear: 2010 },
    { name: "Flavio Meo", birthYear: 2010 },
  ];
}

/**
 * Cosenza U19 — Primavera 2 girone B, next league opponent (Cosenza v Napoli, 9 Jan 2027).
 * 1-5-3-2 read by shirt number from the last five distinte (MD9 Pescara 21/11, MD10 Ascoli 28/11, MD11 Perugia 5/12, MD12 Pisa 12/12, MD13 Palermo 19/12 — newest).
 * Cosenza numbering (Francesco): 1 GK, 7 LWB, 2 LCB, 6 CCB, 5 RCB, 3 RWB, 8 LCM, 4 CDM, 11 RCM, 10 LST, 9 RST.
 * Cosenza-only pitch numbers (PRIMAVERA2_TEAM_POSITION_SHIRT.cosenza); the default P2 map and every other opponent are unchanged.
 * Depth and sub appearances = all 5 distinte (per Francesco).
 */
const cosenza = OPPONENTS.find((o) => o.id === 'cosenza');
if (cosenza) {
  cosenza.formationSystem = '1-5-3-2';
  const cosenza532 = (p: Record<'GK' | 'LWB' | 'LCB' | 'CCB' | 'RCB' | 'RWB' | 'LCM' | 'CDM' | 'RCM' | 'LST' | 'RST', string>): PitchPlayer[] => {
    const teamId = 'cosenza';
    return [
      { number: 1, name: p.GK, role: 'GK', teamId, isGk: true, top: '10%', left: '50%' },
      { number: 3, name: p.RWB, role: 'RWB', teamId, top: '34%', left: '10%' },
      { number: 5, name: p.RCB, role: 'RCB', teamId, top: '24%', left: '30%' },
      { number: 6, name: p.CCB, role: 'CCB', teamId, top: '22%', left: '50%' },
      { number: 2, name: p.LCB, role: 'LCB', teamId, top: '24%', left: '70%' },
      { number: 7, name: p.LWB, role: 'LWB', teamId, top: '34%', left: '90%' },
      { number: 11, name: p.RCM, role: 'RCM', teamId, top: '56%', left: '30%' },
      { number: 4, name: p.CDM, role: 'CDM', teamId, top: '44%', left: '50%' },
      { number: 8, name: p.LCM, role: 'LCM', teamId, top: '56%', left: '70%' },
      { number: 9, name: p.RST, role: 'RST', teamId, top: '78%', left: '40%' },
      { number: 10, name: p.LST, role: 'LST', teamId, top: '78%', left: '60%' },
    ];
  };
  // Usual XI from all 5 distinte; ties go to most recent start (Popescu ahead of Caruso at RCM).
  cosenza.starters = cosenza532({ GK: "Rantuccio", RWB: "Baldino", RCB: "Bonofiglio", CCB: "Ziccarelli", LCB: "Cuconato", LWB: "Carbone", RCM: "Popescu", CDM: "Cotroneo", LCM: "Tedeschi", RST: "Balsamo", LST: "Mazzulla" });
  cosenza.scoutedFormations = [
    {
      id: 'cosenza-palermo',
      label: { en: "vs Palermo (0–0)", it: "vs Palermo (0–0)" },
      system: '5-3-2',
      players: cosenza532({ GK: "Rantuccio", LCB: "Mazza", RWB: "Cuconato", CDM: "Cotroneo", RCB: "Bonofiglio", CCB: "Ziccarelli", LWB: "Carbone", LCM: "Tedeschi", RST: "Balsamo", LST: "Mazzulla", RCM: "Popescu" }),
      notes: {
        en: "Primavera 2 MD13, 19 Dec 2026, away, Palermo 0–0 Cosenza (HT 0–0), 13:30 at Centro sportivo A. Cardinale, Capaci (official distinta). Coach Fabio Carotenuto. Yellow card: Bonofiglio 17′ 2nd half (62′). Corners: Palermo 4, Cosenza 4. 5-3-2 (Cosenza numbering): Rantuccio 1; Cuconato 3, Bonofiglio 5 (C), Ziccarelli 6, Mazza 2, Carbone 7; Popescu 11, Cotroneo 4, Tedeschi 8; Balsamo 9, Mazzulla 10 (VC). Subs: Grande for Tedeschi 12′ st (57′), Caruso for Popescu 20′ st (65′), Guarneri for Balsamo 37′ st (82′), Lisi for Mazzulla 37′ st (82′).",
        it: "Primavera 2 gior. 13, 19 dic 2026, trasferta, Palermo 0–0 Cosenza (intervallo 0–0), ore 13:30 al Centro sportivo A. Cardinale di Capaci (distinta ufficiale). Allenatore Fabio Carotenuto. Ammonito: Bonofiglio 17′ st (62′). Angoli: Palermo 4, Cosenza 4. 5-3-2 (numerazione Cosenza): Rantuccio 1; Cuconato 3, Bonofiglio 5 (C), Ziccarelli 6, Mazza 2, Carbone 7; Popescu 11, Cotroneo 4, Tedeschi 8; Balsamo 9, Mazzulla 10 (VC). Sostituzioni: Grande per Tedeschi 12′ st (57′), Caruso per Popescu 20′ st (65′), Guarneri per Balsamo 37′ st (82′), Lisi per Mazzulla 37′ st (82′).",
      },
    },
    {
      id: 'cosenza-pisa',
      label: { en: "vs Pisa (0–2)", it: "vs Pisa (0–2)" },
      system: '5-3-2',
      players: cosenza532({ GK: "Rantuccio", LCB: "Cuconato", RWB: "Baldino", CDM: "Cotroneo", RCB: "Bonofiglio", CCB: "Ziccarelli", LWB: "Carbone", LCM: "Caruso", RST: "Balsamo", LST: "Mazzulla", RCM: "Popescu" }),
      notes: {
        en: "Primavera 2 MD12, 12 Dec 2026, home, Cosenza 0–2 Pisa, 14:30 at Stadio Marca, Cosenza (official distinta). Coach Danilo Angotti. Goals: Ghizzani 48′, 70′ (Pisa). Yellow card: Grande 74′ (4th caution — enters diffida per C.U. 80). 5-3-2 (Cosenza numbering): Rantuccio 1; Baldino 3, Bonofiglio 5 (C), Ziccarelli 6, Cuconato 2, Carbone 7; Popescu 11, Cotroneo 4, Caruso 8; Balsamo 9, Mazzulla 10 (VC). Subs: Guarneri for Popescu 65′, Grande for Baldino 68′, Bartucci for Mazzulla 68′, Castagna for Ziccarelli 87′.",
        it: "Primavera 2 gior. 12, 12 dic 2026, casa, Cosenza 0–2 Pisa, ore 14:30 allo Stadio Marca di Cosenza (distinta ufficiale). Allenatore Danilo Angotti. Gol: Ghizzani 48′, 70′ (Pisa). Ammonito: Grande 74′ (4ª ammonizione — entra in diffida da C.U. 80). 5-3-2 (numerazione Cosenza): Rantuccio 1; Baldino 3, Bonofiglio 5 (C), Ziccarelli 6, Cuconato 2, Carbone 7; Popescu 11, Cotroneo 4, Caruso 8; Balsamo 9, Mazzulla 10 (VC). Sostituzioni: Guarneri per Popescu 65′, Grande per Baldino 68′, Bartucci per Mazzulla 68′, Castagna per Ziccarelli 87′.",
      },
    },
    {
      id: 'cosenza-perugia',
      label: { en: "vs Perugia (1–1)", it: "vs Perugia (1–1)" },
      system: '5-3-2',
      players: cosenza532({ GK: "Rantuccio", LCB: "Cuconato", RWB: "Baldino", CDM: "Cotroneo", RCB: "Bonofiglio", CCB: "Ziccarelli", LWB: "Carbone", LCM: "Tedeschi", RST: "Balsamo", LST: "Mazzulla", RCM: "Caruso" }),
      notes: {
        en: "Primavera 2 MD11, 5 Dec 2026, away, Perugia 1–1 Cosenza, 12:00 at C.S. P. Rossi, Perugia (official distinta). Coach Danilo Angotti. Goals: Balsamo 16′ (Cosenza), Ximenez 39′ (Perugia). Red card: Tedeschi 30′ st (75′, second yellow). 5-3-2 (Cosenza numbering): Rantuccio 1; Baldino 3, Bonofiglio 5 (C), Ziccarelli 6, Cuconato 2, Carbone 7; Caruso 11, Cotroneo 4, Tedeschi 8; Balsamo 9, Mazzulla 10 (VC). Subs: Grande for Mazzulla 32′ st (77′), Guarneri for Balsamo 39′ st (84′).",
        it: "Primavera 2 gior. 11, 5 dic 2026, trasferta, Perugia 1–1 Cosenza, ore 12:00 al C.S. P. Rossi di Perugia (distinta ufficiale). Allenatore Danilo Angotti. Gol: Balsamo 16′ (Cosenza), Ximenez 39′ (Perugia). Espulso: Tedeschi 30′ st (75′, doppia ammonizione). 5-3-2 (numerazione Cosenza): Rantuccio 1; Baldino 3, Bonofiglio 5 (C), Ziccarelli 6, Cuconato 2, Carbone 7; Caruso 11, Cotroneo 4, Tedeschi 8; Balsamo 9, Mazzulla 10 (VC). Sostituzioni: Grande per Mazzulla 32′ st (77′), Guarneri per Balsamo 39′ st (84′).",
      },
    },
    {
      id: 'cosenza-ascoli',
      label: { en: "vs Ascoli (1–1)", it: "vs Ascoli (1–1)" },
      system: '5-3-2',
      players: cosenza532({ GK: "Rantuccio", LCB: "Cuconato", RWB: "Carbone", CDM: "Cotroneo", RCB: "Bonofiglio", CCB: "Ziccarelli", LWB: "Bartucci", LCM: "Caruso", RST: "Balsamo", LST: "Mazzulla", RCM: "Guarneri" }),
      notes: {
        en: "Primavera 2 MD10, 28 Nov 2026, home, Cosenza 1–1 Ascoli (HT 0–0), 11:30 at Campo sportivo Marca, Cosenza (official distinta). Coach Danilo Angotti. Goals: Caruso 49′ (Cosenza), Cicchitti 72′ (Ascoli). Yellow cards: Bonofiglio 53′, Cuconato 67′, Caruso 70′, Rantuccio 85′, Grande 90′. 5-3-2 (Cosenza numbering): Rantuccio 1; Carbone 3, Bonofiglio 5 (C), Ziccarelli 6, Cuconato 2, Bartucci 7; Guarneri 11, Cotroneo 4, Caruso 8; Balsamo 9, Mazzulla 10. Subs: Popescu for Guarneri 72′, Grande for Mazzulla 72′, Tedeschi for Caruso 88′, Baldino for Bartucci 93′.",
        it: "Primavera 2 gior. 10, 28 nov 2026, casa, Cosenza 1–1 Ascoli (intervallo 0–0), ore 11:30 al Campo sportivo Marca di Cosenza (distinta ufficiale). Allenatore Danilo Angotti. Gol: Caruso 49′ (Cosenza), Cicchitti 72′ (Ascoli). Ammoniti: Bonofiglio 53′, Cuconato 67′, Caruso 70′, Rantuccio 85′, Grande 90′. 5-3-2 (numerazione Cosenza): Rantuccio 1; Carbone 3, Bonofiglio 5 (C), Ziccarelli 6, Cuconato 2, Bartucci 7; Guarneri 11, Cotroneo 4, Caruso 8; Balsamo 9, Mazzulla 10. Sostituzioni: Popescu per Guarneri 72′, Grande per Mazzulla 72′, Tedeschi per Caruso 88′, Baldino per Bartucci 93′.",
      },
    },
    {
      id: 'cosenza-pescara',
      label: { en: "vs Pescara (0–5)", it: "vs Pescara (0–5)" },
      system: '5-3-2',
      players: cosenza532({ GK: "De Sensi", LCB: "Bonofiglio", RWB: "Baldino", CDM: "Cotroneo", RCB: "Ziccarelli", CCB: "Carbone", LWB: "Popescu", LCM: "Tedeschi", RST: "Balsamo", LST: "Mazzulla", RCM: "Caruso" }),
      notes: {
        en: "Primavera 2 MD9, 21 Nov 2026, away, Pescara 5–0 Cosenza, 11:30 at Stadio Comunale L. Petruzzi, Città Sant'Angelo (official distinta). Coach Danilo Angotti. Goals: Morazzini 2′, Lettieri 7′, Massini 10′, Giacalone 39′, Centi 27′ st (Pescara). Yellow cards: Mazzulla 35′ pt, Balsamo 29′ st. Corners: Pescara 3, Cosenza 3. 5-3-2 (Cosenza numbering): De Sensi 1; Baldino 3, Ziccarelli 5, Carbone 6, Bonofiglio 2 (C), Popescu 7; Caruso 11, Cotroneo 4, Tedeschi 8; Balsamo 9, Mazzulla 10 (VC). Subs: Bartucci for Baldino 1′ st (46′), Innocentini for Popescu 1′ st (46′), Guarneri for Tedeschi 20′ st (65′), Lisi for Mazzulla 31′ st (76′), Grande for Caruso 31′ st (76′).",
        it: "Primavera 2 gior. 9, 21 nov 2026, trasferta, Pescara 5–0 Cosenza, ore 11:30 allo Stadio Comunale L. Petruzzi di Città Sant'Angelo (distinta ufficiale). Allenatore Danilo Angotti. Gol: Morazzini 2′, Lettieri 7′, Massini 10′, Giacalone 39′, Centi 27′ st (Pescara). Ammoniti: Mazzulla 35′ pt, Balsamo 29′ st. Angoli: Pescara 3, Cosenza 3. 5-3-2 (numerazione Cosenza): De Sensi 1; Baldino 3, Ziccarelli 5, Carbone 6, Bonofiglio 2 (C), Popescu 7; Caruso 11, Cotroneo 4, Tedeschi 8; Balsamo 9, Mazzulla 10 (VC). Sostituzioni: Bartucci per Baldino 1′ st (46′), Innocentini per Popescu 1′ st (46′), Guarneri per Tedeschi 20′ st (65′), Lisi per Mazzulla 31′ st (76′), Grande per Caruso 31′ st (76′).",
      },
    },
  ];
  cosenza.squadDepth = {
    system: '1-5-3-2',
    note: {
      en: 'Last 5 matches (Pescara 21/11, Ascoli 28/11, Perugia 5/12, Pisa 12/12, Palermo 19/12) from the distinte, read onto a 5-3-2 by shirt number with Cosenza numbering (7 LWB, 2 LCB, 6 CCB, 5 RCB, 3 RWB, 8 LCM, 4 CDM, 11 RCM, 10 LST, 9 RST). Order = most starts in that slot (ties: most recent start first).',
      it: 'Ultime 5 partite (Pescara 21/11, Ascoli 28/11, Perugia 5/12, Pisa 12/12, Palermo 19/12) dalle distinte, lette su un 5-3-2 per numero di maglia con la numerazione del Cosenza (7 esterno sinistro, 2 difensore centrale sinistro, 6 difensore centrale, 5 difensore centrale destro, 3 esterno destro, 8 mezzala sinistra, 4 mediano, 11 mezzala destra, 10 attaccante sinistro, 9 attaccante destro). Ordine = più presenze da titolare nello slot (a pari merito: prima l\'ultima presenza).',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', shirt: 1, players: [{ name: "Rantuccio", starts: 4 }, { name: "De Sensi", starts: 1 }] },
      { role: 'RWB', top: '34%', left: '10%', shirt: 3, players: [{ name: "Baldino", starts: 3 }, { name: "Cuconato", starts: 1 }, { name: "Carbone", starts: 1 }] },
      { role: 'RCB', top: '24%', left: '30%', shirt: 5, players: [{ name: "Bonofiglio", starts: 4 }, { name: "Ziccarelli", starts: 1 }] },
      { role: 'CCB', top: '22%', left: '50%', shirt: 6, players: [{ name: "Ziccarelli", starts: 4 }, { name: "Carbone", starts: 1 }] },
      { role: 'LCB', top: '24%', left: '70%', shirt: 2, players: [{ name: "Cuconato", starts: 3 }, { name: "Mazza", starts: 1 }, { name: "Bonofiglio", starts: 1 }] },
      { role: 'LWB', top: '34%', left: '90%', shirt: 7, players: [{ name: "Carbone", starts: 3 }, { name: "Bartucci", starts: 1 }, { name: "Popescu", starts: 1 }] },
      { role: 'RCM', top: '56%', left: '30%', shirt: 11, players: [{ name: "Popescu", starts: 2 }, { name: "Caruso", starts: 2 }, { name: "Guarneri", starts: 1 }] },
      { role: 'CDM', top: '44%', left: '50%', shirt: 4, players: [{ name: "Cotroneo", starts: 5 }] },
      { role: 'LCM', top: '56%', left: '70%', shirt: 8, players: [{ name: "Tedeschi", starts: 3 }, { name: "Caruso", starts: 2 }] },
      { role: 'RST', top: '78%', left: '40%', shirt: 9, players: [{ name: "Balsamo", starts: 5 }] },
      { role: 'LST', top: '78%', left: '60%', shirt: 10, players: [{ name: "Mazzulla", starts: 5 }] },
    ],
  };
  /** Came-on appearances over all 5 distinte (MD9 Pescara to MD13 Palermo). Role = most frequent position entered (ties: most recent). */
  cosenza.mostSubAppearances = [
    { name: "Grande", count: 5, role: 'LST' },
    { name: "Guarneri", count: 4, role: 'RST' },
    { name: "Bartucci", count: 2, role: 'LST' },
    { name: "Lisi", count: 2, role: 'LST' },
    { name: "Baldino", count: 1, role: 'LWB' },
    { name: "Caruso", count: 1, role: 'RCM' },
    { name: "Castagna", count: 1, role: 'CCB' },
    { name: "Innocentini", count: 1, role: 'LWB' },
    { name: "Popescu", count: 1, role: 'RCM' },
    { name: "Tedeschi", count: 1, role: 'LCM' },
  ];
  cosenza.substitutes = [
    { name: "Antonio Grande", position: 'LST' },
    { name: "Davide Guarneri", position: 'RST' },
    { name: "Manuel Bartucci", position: 'LST' },
    { name: "Noah Brian Lisi", position: 'LST' },
    { name: "Andrea Baldino", position: 'LWB' },
    { name: "Daniele Caruso", position: 'RCM' },
    { name: "Pierfrancesco Castagna", position: 'CCB' },
    { name: "Francesco Innocentini", position: 'LWB' },
    { name: "Marco Popescu", position: 'RCM' },
    { name: "Filippo Tedeschi", position: 'LCM' },
  ];
  /**
   * 2026/27 call-ups squad (31 active players called up in Primavera 2 / Coppa Italia Primavera).
   * Excludes 3 TM roster players never called up in 2026/27 (Brusco, Perri, De Salvatore),
   * Giuseppe Sasso (left club 17/12/2026, free agent), and unidentified N. N. Cardinale (1 unused sub).
   * Sources: official distinte MD9–MD13 + Transfermarkt 26/27. 01/01 TM placeholder DOBs omitted (birthYear kept).
   */
  cosenza.squad = [
    { name: "Carmelo Rantuccio", position: "GK", isGk: true, birthYear: 2009, dateOfBirth: "2009-11-09" },
    { name: "Giuseppe De Sensi", position: "GK", isGk: true, birthYear: 2009, dateOfBirth: "2009-05-15" },
    { name: "Marco Rogano", position: "GK", isGk: true, birthYear: 2010, dateOfBirth: "2010-04-26" },
    { name: "Daniel Sicilia", position: "GK", isGk: true, birthYear: 2011 },
    { name: "Lucio Bonofiglio", position: "RCB", birthYear: 2007, dateOfBirth: "2007-05-17", heightCm: 184, preferredFoot: "Destro" },
    { name: "Giuseppe Ziccarelli", position: "CCB", birthYear: 2009, dateOfBirth: "2009-03-07" },
    { name: "Giuseppe Cuconato", position: "LCB", birthYear: 2009, dateOfBirth: "2009-02-23" },
    { name: "Manuel Mazza", position: "LCB", birthYear: 2008, dateOfBirth: "2008-12-29", heightCm: 187, preferredFoot: "Ambidestro" },
    { name: "Francesco Bettolino", position: "CB", birthYear: 2010 },
    { name: "Andrea Baldino", position: "RWB", birthYear: 2009, dateOfBirth: "2009-01-21", heightCm: 176 },
    { name: "Raffaele Carbone", position: "LWB", birthYear: 2009, dateOfBirth: "2009-07-12", preferredFoot: "Sinistro" },
    { name: "Manuel Bartucci", position: "LWB", birthYear: 2009, dateOfBirth: "2009-10-12" },
    { name: "Flavio Grosso", position: "LB", birthYear: 2009, dateOfBirth: "2009-02-11", heightCm: 183, preferredFoot: "Sinistro" },
    { name: "Antonio Cotroneo", position: "CDM", birthYear: 2008, dateOfBirth: "2008-04-09" },
    { name: "Pierfrancesco Castagna", position: "CDM", birthYear: 2008 },
    { name: "Filippo Tedeschi", position: "LCM", birthYear: 2008, dateOfBirth: "2008-02-07" },
    { name: "Daniele Caruso", position: "LCM", birthYear: 2009, dateOfBirth: "2009-04-04" },
    { name: "Marco Popescu", position: "RCM", birthYear: 2008, dateOfBirth: "2008-04-07", heightCm: 179, preferredFoot: "Destro" },
    { name: "Federico Scervino", position: "CM", birthYear: 2009, dateOfBirth: "2009-04-21" },
    { name: "Adam Dirane", position: "CM", birthYear: 2009, dateOfBirth: "2009-08-10" },
    { name: "Emanuele Tucci", position: "CM", birthYear: 2010, dateOfBirth: "2010-10-22" },
    { name: "Francesco Innocentini", position: "LW", birthYear: 2008, dateOfBirth: "2008-03-10" },
    { name: "Vincenzo De Lia", position: "RW", birthYear: 2008, dateOfBirth: "2008-10-28" },
    { name: "Adolfo Mazzulla", position: "LST", birthYear: 2008, dateOfBirth: "2008-06-06", preferredFoot: "Sinistro" },
    { name: "Michele Balsamo", position: "RST", birthYear: 2009, dateOfBirth: "2009-06-05", preferredFoot: "Destro" },
    { name: "Davide Guarneri", position: "RST", birthYear: 2009, dateOfBirth: "2009-02-03", heightCm: 185 },
    { name: "Antonio Grande", position: "LST", birthYear: 2009, diffida: true },
    { name: "Noah Brian Lisi", position: "LST", birthYear: 2009, dateOfBirth: "2009-01-16" },
    { name: "Leandro Angelo Marino", position: "ST", birthYear: 2009, dateOfBirth: "2009-01-11", preferredFoot: "Destro" },
    { name: "Francesco Citrigno", position: "ST", birthYear: 2009, dateOfBirth: "2009-06-03", heightCm: 187 },
    { name: "Filippo Selvaggi", position: "ST", birthYear: 2010, dateOfBirth: "2010-01-20" },
  ];
}

/** Ascoli scouted XI — 4-3-3 with holding mid (sheet 15 Sep 2026). */
const ascoli = OPPONENTS.find((o) => o.id === 'ascoli');
if (ascoli) {
  /** vs Napoli MD3 (doppia): 4-2-3-1. */
  ascoli.starters = [
    {
      number: 1,
      name: 'Dente R.',
      role: 'GK',
      teamId: 'ascoli',
      isGk: true,
      top: '8%',
      left: '50%',
    },
    { number: 2, name: 'Zampardi', role: 'RB', teamId: 'ascoli', top: '22%', left: '18%' },
    { number: 5, name: 'Diamanti F.', role: 'RCB', teamId: 'ascoli', top: '20%', left: '38%' },
    { number: 6, name: 'Curzi', role: 'LCB', teamId: 'ascoli', top: '20%', left: '62%' },
    { number: 3, name: 'Bruni', role: 'LB', teamId: 'ascoli', top: '22%', left: '82%' },
    { number: 4, name: 'Russo', role: 'RDM', teamId: 'ascoli', top: '40%', left: '36%' },
    { number: 8, name: 'Angelino', role: 'LDM', teamId: 'ascoli', top: '40%', left: '64%' },
    { number: 7, name: 'Berete', role: 'RW', teamId: 'ascoli', top: '60%', left: '20%' },
    { number: 10, name: 'Dente G.', role: 'CAM', teamId: 'ascoli', top: '58%', left: '50%' },
    { number: 11, name: 'Aloisi', role: 'LW', teamId: 'ascoli', top: '60%', left: '80%' },
    { number: 9, name: 'Raimondo', role: 'ST', teamId: 'ascoli', top: '78%', left: '50%' },
  ];
  ascoli.scoutedFormations = [
    {
      id: 'ascoli-vs-napoli-md3',
      system: '4-2-3-1',
      label: {
        en: 'Primavera 2 MD3, 19 Sep 2026, home, Ascoli 2–2 Napoli (doppia). 4-2-3-1: Dente R.; Zampardi, Diamanti F., Curzi, Bruni; Russo, Angelino; Berete, Dente G., Aloisi; Raimondo. Goals: Raimondo 30\', Berete 50\'; Napoli: Barido\' 18\' (pen), Pereyra 53\' (pen). Subs: Sulli for Aloisi 62\', Di Mattia for Dente G. 70\', Cicchitti for Russo 82\', Balducci for Raimondo 82\', Martinelli for Berete 82\'.',
        it: 'Primavera 2 gior. 3, 19 set 2026, casa, Ascoli 2–2 Napoli (doppia). 4-2-3-1: Dente R.; Zampardi, Diamanti F., Curzi, Bruni; Russo, Angelino; Berete, Dente G., Aloisi; Raimondo. Gol: Raimondo 30\', Berete 50\'; Napoli: Barido\' 18\' (rig.), Pereyra 53\' (rig.). Sub: Sulli per Aloisi 62\', Di Mattia per Dente G. 70\', Cicchitti per Russo 82\', Balducci per Raimondo 82\', Martinelli per Berete 82\'.',
      },
      players: [
        { number: 1, name: 'Dente R.', role: 'GK', teamId: 'ascoli', isGk: true, top: '8%', left: '50%' },
        { number: 2, name: 'Zampardi', role: 'RB', teamId: 'ascoli', top: '22%', left: '18%' },
        { number: 5, name: 'Diamanti F.', role: 'RCB', teamId: 'ascoli', top: '20%', left: '38%' },
        { number: 6, name: 'Curzi', role: 'LCB', teamId: 'ascoli', top: '20%', left: '62%' },
        { number: 3, name: 'Bruni', role: 'LB', teamId: 'ascoli', top: '22%', left: '82%' },
        { number: 4, name: 'Russo', role: 'RDM', teamId: 'ascoli', top: '40%', left: '36%' },
        { number: 8, name: 'Angelino', role: 'LDM', teamId: 'ascoli', top: '40%', left: '64%' },
        { number: 7, name: 'Berete', role: 'RW', teamId: 'ascoli', top: '60%', left: '20%' },
        { number: 10, name: 'Dente G.', role: 'CAM', teamId: 'ascoli', top: '58%', left: '50%' },
        { number: 11, name: 'Aloisi', role: 'LW', teamId: 'ascoli', top: '60%', left: '80%' },
        { number: 9, name: 'Raimondo', role: 'ST', teamId: 'ascoli', top: '78%', left: '50%' },
      ],
    },
  ];
  ascoli.substitutes = [
    { number: 12, name: 'Ferrazzoli', position: 'GK', isGk: true },
    { number: 13, name: 'Diamanti', position: 'RB' },
    { number: 14, name: 'Parente', position: 'CB' },
    { number: 15, name: 'Cicchitti', position: 'CDM' },
    { number: 16, name: 'Perrulli', position: 'ST' },
    { number: 17, name: 'Leonori', position: 'CB' },
    { number: 18, name: 'Balducci', position: 'ST' },
    { number: 19, name: 'Boete', position: 'Winger' },
    { number: 20, name: 'Martinelli' },
    { number: 21, name: 'Di Mattia', position: 'CM' },
    { number: 22, name: 'Cantini', position: 'Winger' },
    { number: 23, name: 'Rossi', position: 'Winger' },
    { name: 'Dente', position: 'GK', isGk: true },
    { name: 'De Rossi', position: 'CM' },
    { name: 'Mancini', position: 'CM' },
  ];
  ascoli.squad = [
    { number: 1, name: 'Angeletti', position: 'GK', isGk: true },
    { number: 2, name: 'Zampardi', position: 'LB' },
    { number: 3, name: 'Bruni', position: 'RB' },
    { number: 4, name: 'Russo', position: 'CDM' },
    { number: 5, name: 'Tocchi', position: 'CB' },
    { number: 6, name: 'Curzi', position: 'CB' },
    { number: 7, name: 'Suzzi', position: 'LW' },
    { number: 8, name: 'Dente', position: 'CM' },
    { number: 9, name: 'Raimondo', position: 'ST' },
    { number: 10, name: 'Angelino', position: 'CM' },
    { number: 11, name: 'Aloisi', position: 'RW' },
    { number: 12, name: 'Ferrazzoli', position: 'GK', isGk: true },
    { number: 13, name: 'Diamanti', position: 'RB' },
    { number: 14, name: 'Parente', position: 'CB' },
    { number: 15, name: 'Cicchitti', position: 'CDM' },
    { number: 16, name: 'Perrulli', position: 'ST' },
    { number: 17, name: 'Leonori', position: 'CB' },
    { number: 18, name: 'Balducci', position: 'ST' },
    { number: 19, name: 'Boete', position: 'Winger' },
    { number: 20, name: 'Martinelli' },
    { number: 21, name: 'Di Mattia', position: 'CM' },
    { number: 22, name: 'Cantini', position: 'Winger' },
    { number: 23, name: 'Rossi', position: 'Winger' },
    { name: 'Dente', position: 'GK', isGk: true },
    { name: 'De Rossi', position: 'CM' },
    { name: 'Mancini', position: 'CM' },
  ];
}

/** Flat 4-4-2 named XI. Pitch attacks downward: team-left = screen-right. */
function pisa442(names: {
  gk: string;
  lb: string;
  lcb: string;
  rcb: string;
  rb: string;
  lm: string;
  lcm: string;
  rcm: string;
  rm: string;
  lst: string;
  rst: string;
}): PitchPlayer[] {
  const teamId = 'pisa';
  return [
    { number: 0, name: names.gk, role: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: 0, name: names.lb, role: 'LB', teamId, top: '22%', left: '82%' },
    { number: 0, name: names.lcb, role: 'LCB', teamId, top: '20%', left: '62%' },
    { number: 0, name: names.rcb, role: 'RCB', teamId, top: '20%', left: '38%' },
    { number: 0, name: names.rb, role: 'RB', teamId, top: '22%', left: '18%' },
    { number: 0, name: names.lm, role: 'LM', teamId, top: '48%', left: '82%' },
    { number: 0, name: names.lcm, role: 'LCM', teamId, top: '45%', left: '62%' },
    { number: 0, name: names.rcm, role: 'RCM', teamId, top: '45%', left: '38%' },
    { number: 0, name: names.rm, role: 'RM', teamId, top: '48%', left: '18%' },
    { number: 0, name: names.lst, role: 'LST', teamId, top: '75%', left: '62%' },
    { number: 0, name: names.rst, role: 'RST', teamId, top: '75%', left: '38%' },
  ];
}

/**
 * 4-3-3 named XI. Pitch attacks downward: team-left = screen-right.
 * vs Frosinone shirts: 12 GK, 2 RB, 5 RCB, 6 LCB, 3 LB, 4 CDM, 10 LCM, 8 RCM, 11 RW, 9 ST, 7 LW.
 */
function perugia433(names: {
  gk: string;
  rb: string;
  rcb: string;
  lcb: string;
  lb: string;
  cdm: string;
  lcm: string;
  rcm: string;
  rw: string;
  st: string;
  lw: string;
}, nums: {
  gk: number;
  rb: number;
  rcb: number;
  lcb: number;
  lb: number;
  cdm: number;
  lcm: number;
  rcm: number;
  rw: number;
  st: number;
  lw: number;
}): PitchPlayer[] {
  const teamId = 'perugia';
  return [
    { number: nums.gk, name: names.gk, role: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
    { number: nums.rb, name: names.rb, role: 'RB', teamId, top: '22%', left: '18%' },
    { number: nums.rcb, name: names.rcb, role: 'RCB', teamId, top: '20%', left: '38%' },
    { number: nums.lcb, name: names.lcb, role: 'LCB', teamId, top: '20%', left: '62%' },
    { number: nums.lb, name: names.lb, role: 'LB', teamId, top: '22%', left: '82%' },
    { number: nums.cdm, name: names.cdm, role: 'CDM', teamId, top: '38%', left: '50%' },
    { number: nums.rcm, name: names.rcm, role: 'RCM', teamId, top: '50%', left: '32%' },
    { number: nums.lcm, name: names.lcm, role: 'LCM', teamId, top: '50%', left: '68%' },
    { number: nums.rw, name: names.rw, role: 'RW', teamId, top: '68%', left: '18%' },
    { number: nums.st, name: names.st, role: 'ST', teamId, top: '78%', left: '50%' },
    { number: nums.lw, name: names.lw, role: 'LW', teamId, top: '68%', left: '82%' },
  ];
}

/**
 * Pisa scout pack — notebook “Profili giocatori” + last 3 XIs + Combined XI.
 * On the sheet, “//” = same starter as the previous match in that slot.
 */
const pisa = OPPONENTS.find((o) => o.id === 'pisa');
if (pisa) {
  const combined = pisa442({
    gk: 'Paolini',
    lb: 'Minisini',
    lcb: 'Bendinelli',
    rcb: 'Miglianti',
    rb: 'Ietro',
    lm: 'Landucci',
    lcm: 'Lucarelli',
    rcm: 'Saviozzi',
    rm: 'Ribechini',
    lst: 'Paoletti',
    rst: 'Ghizzani',
  });
  // Combined mid stagger: wide mids higher, central pair slightly deeper.
  combined[5] = { ...combined[5], top: '52%', left: '82%' }; // Landucci (LM)
  combined[6] = { ...combined[6], top: '42%', left: '62%' }; // Lucarelli (LCM)
  combined[7] = { ...combined[7], top: '42%', left: '38%' }; // Saviozzi (RCM)
  combined[8] = { ...combined[8], top: '52%', left: '18%' }; // Ribechini (RM)

  pisa.starters = combined;
  pisa.scoutedFormations = [
    {
      id: 'pisa-vs-perugia',
      label: { en: 'vs Perugia', it: 'vs Perugia' },
      system: '4-4-2',
      players: pisa442({
        gk: 'Paolini',
        lb: 'Serafini',
        lcb: 'Bendinelli',
        rcb: 'Lenzoni',
        rb: 'Bernardini',
        lm: 'Lucarelli',
        lcm: 'Menicucci',
        rcm: 'Saviozzi',
        rm: 'Ribechini',
        lst: 'Mocanu',
        rst: 'Ghizzani',
      }),
      notes: {
        en: 'Subs: Mainardi 57′ (Lucarelli), Landucci 57′ (Menicucci), Paoletti 71′ (Ghizzani), Masini 82′ (Lenzoni), Neri 82′ (Ribechini).',
        it: 'Sub: Mainardi 57′ (Lucarelli), Landucci 57′ (Menicucci), Paoletti 71′ (Ghizzani), Masini 82′ (Lenzoni), Neri 82′ (Ribechini).',
      },
    },
    {
      id: 'pisa-vs-frosinone',
      label: { en: 'vs Frosinone', it: 'vs Frosinone' },
      system: '4-4-2',
      players: pisa442({
        gk: 'Paolini', // // from Perugia
        lb: 'Minisini', // X (was Serafini)
        lcb: 'Bendinelli', // //
        rcb: 'Miglianti', // X (was Lenzoni)
        rb: 'Ietro', // X (was Bernardini)
        lm: 'Lucarelli', // //
        lcm: 'Landucci', // X (was Menicucci)
        rcm: 'Saviozzi', // //
        rm: 'Ribechini', // //
        lst: 'Paoletti', // X (was Mocanu)
        rst: 'Ghizzani', // //
      }),
      notes: {
        en: 'Subs: Menicucci 55′ (Paoletti), Mainardi ~53–55′ (Ribechini), Serafini 65′ (Minisini), Masini 65′ (Ghizzani), Haidara 75′ (Landucci).',
        it: 'Sub: Menicucci 55′ (Paoletti), Mainardi ~53–55′ (Ribechini), Serafini 65′ (Minisini), Masini 65′ (Ghizzani), Haidara 75′ (Landucci).',
      },
    },
    {
      id: 'pisa-vs-spezia',
      label: { en: 'vs Spezia', it: 'vs Spezia' },
      system: '4-4-2',
      players: pisa442({
        gk: 'Paolini', // // from Frosinone
        lb: 'Minisini', // //
        lcb: 'Bendinelli', // //
        rcb: 'Miglianti', // //
        rb: 'Ietro', // //
        lm: 'Ribechini', // X (was Lucarelli; Ribechini shifts left)
        lcm: 'Landucci', // // (started Frosinone instead of Menicucci)
        rcm: 'Saviozzi', // // (all three games)
        rm: 'Mainardi', // X (was Ribechini on the right)
        lst: 'Paoletti', // //
        rst: 'Ghizzani', // //
      }),
      notes: {
        en: 'Subs: Menicucci 46′ (Landucci), Haidara 56′ (Paoletti), ~58′ (Ribechini), Masini 72′ (Mainardi), Neri 75′ (Bendinelli).',
        it: 'Sub: Menicucci 46′ (Landucci), Haidara 56′ (Paoletti), ~58′ (Ribechini), Masini 72′ (Mainardi), Neri 75′ (Bendinelli).',
      },
    },
    {
      id: 'pisa-combined-xi',
      label: {
        en: 'Combined XI (appearances)',
        it: 'Combined XI (presenze)',
      },
      system: '4-4-2',
      players: combined,
      notes: {
        en: 'Built from minutes / starts across Perugia, Frosinone, Spezia.',
        it: 'Costruita su minuti / titolarità contro Perugia, Frosinone, Spezia.',
      },
    },
  ];
  pisa.substitutes = [
    { name: 'Masini', position: 'Difensore / utilità' },
    { name: 'Mainardi', position: 'Esterno', birthYear: 2008, preferredFoot: 'Destro', heightCm: 187 },
    { name: 'Haidara', position: 'Attaccante', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Neri', position: 'Difensore', birthYear: 2009, preferredFoot: 'Destro', heightCm: 187 },
  ];
  pisa.squad = [
    {
      name: 'Marini',
      position: 'Attaccante',
      birthYear: 2009,
      preferredFoot: 'Ambidestro',
      heightCm: 192,
    },
    {
      name: 'Mocanu',
      position: 'Attaccante',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 187,
    },
    {
      name: 'Paolini',
      position: 'Portiere',
      birthYear: 2009,
      preferredFoot: 'Destro',
      heightCm: 184,
      isGk: true,
    },
    {
      name: 'Ietro',
      position: 'Terzino Dx',
      birthYear: 2009,
      preferredFoot: 'Ambi',
      heightCm: 178,
    },
    {
      name: 'Bernardini',
      position: 'Terzino Dx',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      name: 'Miglianti',
      position: 'Difensore',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 181,
    },
    {
      name: 'Lenzoni',
      position: 'Difensore',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 184,
    },
    {
      name: 'Bendinelli',
      position: 'Difensore',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 187,
    },
    {
      name: 'Neri',
      position: 'Difensore',
      birthYear: 2009,
      preferredFoot: 'Destro',
      heightCm: 187,
    },
    {
      name: 'Serafini',
      position: 'Terzino Sx',
      birthYear: 2009,
      preferredFoot: 'Sinistro',
      heightCm: 182,
    },
    {
      name: 'Minisini',
      position: 'Terzino Sx',
      birthYear: 2009,
      preferredFoot: 'Sinistro',
      heightCm: 182,
    },
    {
      name: 'Menicucci',
      position: 'Centrocampista',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 174,
    },
    {
      name: 'Landucci',
      position: 'Centrocampista',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 184,
    },
    {
      name: 'Saviozzi',
      position: 'Centrocampista',
      birthYear: 2009,
      preferredFoot: 'Destro',
      heightCm: 180,
    },
    {
      name: 'Lucarelli',
      position: 'Esterno',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      name: 'Ribechini',
      position: 'Esterno',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 170,
    },
    {
      name: 'Mainardi',
      position: 'Esterno',
      birthYear: 2008,
      preferredFoot: 'Destro',
      heightCm: 187,
    },
    {
      name: 'Haidara',
      position: 'Attaccante',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      name: 'Ghizzani',
      position: 'Attaccante',
      birthYear: 2009,
      preferredFoot: 'Destro',
      heightCm: 174,
    },
    {
      name: 'Paoletti',
      position: 'Attaccante',
      birthYear: 2009,
      preferredFoot: 'Destro',
      heightCm: 181,
    },
  ];
}

/** Perugia pack — Primavera 2 MD5–MD9 4-3-3 (Palermo, Frosinone, Benevento, Pescara, Napoli). */
const perugia = OPPONENTS.find((o) => o.id === 'perugia');
if (perugia) {
  /** Napoli MD9 XI — roles/numbers from staff (21 Nov 2026). RB keeps canonical Giambarveri; LW/RW use dictated Pierangolini / Chiani. */
  const vsNapoli = perugia433({
    gk: 'Strappini',
    rb: 'Giambarveri',
    rcb: 'Cesarini',
    lcb: 'Peruzzi',
    lb: 'Di Salvatore',
    cdm: 'Malfatti',
    lcm: 'Perugini',
    rcm: 'Merico',
    rw: 'Chiani',
    st: 'Vanni',
    lw: 'Pierangolini',
  }, {
    gk: 1,
    rb: 2,
    rcb: 6,
    lcb: 5,
    lb: 3,
    cdm: 4,
    lcm: 8,
    rcm: 10,
    rw: 11,
    st: 9,
    lw: 7,
  });
  const vsPescara = perugia433({
    gk: 'Strappini',
    rb: 'Giambarveri',
    rcb: 'Peruzzi',
    lcb: 'Cesarini',
    lb: 'Di Salvatore',
    cdm: 'Malfatti',
    lcm: 'Bellali',
    rcm: 'Perugini',
    rw: 'Ciani',
    st: 'Agnissan',
    lw: 'Raffaelli',
  }, {
    gk: 1,
    rb: 2,
    rcb: 5,
    lcb: 6,
    lb: 3,
    cdm: 4,
    lcm: 10,
    rcm: 8,
    rw: 11,
    st: 9,
    lw: 7,
  });
  const vsBenevento = perugia433({
    gk: 'Strappini',
    rb: 'Bisonni',
    rcb: 'Peruzzi',
    lcb: 'Cesarini',
    lb: 'Di Salvatore',
    cdm: 'Malfatti',
    lcm: 'Vanni',
    rcm: 'Perugini',
    rw: 'Ciani',
    st: 'Iachini',
    lw: 'Merico',
  }, {
    gk: 1,
    rb: 2,
    rcb: 5,
    lcb: 6,
    lb: 3,
    cdm: 4,
    lcm: 10,
    rcm: 8,
    rw: 11,
    st: 9,
    lw: 7,
  });
  const vsFrosinone = perugia433({
    gk: 'Piccini',
    rb: 'Bisonni',
    rcb: 'Peruzzi',
    lcb: 'Cesarini',
    lb: 'Ragni',
    cdm: 'Malfatti',
    lcm: 'Dottori',
    rcm: 'Perugini',
    rw: 'Ciani',
    st: 'Iachini',
    lw: 'Merico',
  }, {
    gk: 12,
    rb: 2,
    rcb: 5,
    lcb: 6,
    lb: 3,
    cdm: 4,
    lcm: 10,
    rcm: 8,
    rw: 11,
    st: 9,
    lw: 7,
  });
  const vsPalermo = perugia433({
    gk: 'Strappini',
    rb: 'Giambarveri',
    rcb: 'Peruzzi',
    lcb: 'Cesarini',
    lb: 'Di Salvatore',
    cdm: 'Malfatti',
    lcm: 'Vanni',
    rcm: 'Perugini',
    rw: 'Olimpieri',
    st: 'Agnissan',
    lw: 'Merico',
  }, {
    gk: 1,
    rb: 2,
    rcb: 5,
    lcb: 6,
    lb: 3,
    cdm: 4,
    lcm: 10,
    rcm: 8,
    rw: 11,
    st: 9,
    lw: 7,
  });
  perugia.formationSystem = '1-4-3-3';
  perugia.starters = vsNapoli;
  perugia.scoutedFormations = [
    {
      id: 'perugia-vs-napoli',
      label: { en: 'vs Napoli (MD9)', it: 'vs Napoli (gior. 9)' },
      system: '4-3-3',
      players: vsNapoli,
      notes: {
        en: "Primavera 2 MD9, 21 Nov 2026, away at Napoli (staff XI). 4-3-3: Strappini 1; Giambarveri 2, Cesarini 6, Peruzzi 5 (c), Di Salvatore 3; Malfatti 4; Chiani 11, Merico 10, Pierangolini 7; Vanni 9, Perugini 8 (vc). Bench: Piccini, Ragni, Bellali, Iachini, Bevanati, Olimpieri, Raffaelli, Ximenez Fasanella, Agnissan, Ciarapica.",
        it: "Primavera 2 gior. 9, 21 nov 2026, trasferta a Napoli (XI staff). 4-3-3: Strappini 1; Giambarveri 2, Cesarini 6, Peruzzi 5 (c), Di Salvatore 3; Malfatti 4; Chiani 11, Merico 10, Pierangolini 7; Vanni 9, Perugini 8 (vc). Panchina: Piccini, Ragni, Bellali, Iachini, Bevanati, Olimpieri, Raffaelli, Ximenez Fasanella, Agnissan, Ciarapica.",
      },
    },
    {
      id: 'perugia-vs-pescara',
      label: { en: 'vs Pescara (3–2)', it: 'vs Pescara (3–2)' },
      system: '4-3-3',
      players: vsPescara,
      notes: {
        en: "Primavera 2 MD8, 7 Nov 2026, home, Perugia 3–2 Pescara (official distinta). 4-3-3: Strappini 1; Giambarveri 2, Peruzzi 5, Cesarini 6, Di Salvatore 3; Malfatti 4; Ciani 11, Bellali 10, Raffaelli 7; Agnissan 9, Perugini 8. Goals (club): Giambarveri 20′ pt, Bacalini (P) 35′ pt, Bellali 15′ st, Giacalone (P) 39′ st, Merico 45′ st. Subs: Iachini for Agnissan 66′, Merico for Bellali 66′, Vanni for Raffaelli 66′, Pierangelini for Malfatti 89′, Bisonni for Giambarveri 89′. Bench unused: Piccini, Bevanati, Ragni, Calvà, Ximenez Fasanella, Santillo, Ciarapica. Coach Giorgi.",
        it: "Primavera 2 gior. 8, 7 nov 2026, casa, Perugia 3–2 Pescara (distinta ufficiale). 4-3-3: Strappini 1; Giambarveri 2, Peruzzi 5, Cesarini 6, Di Salvatore 3; Malfatti 4; Ciani 11, Bellali 10, Raffaelli 7; Agnissan 9, Perugini 8. Gol (società): Giambarveri 20′ pt, Bacalini (P) 35′ pt, Bellali 15′ st, Giacalone (P) 39′ st, Merico 45′ st. Sub: Iachini per Agnissan 66′, Merico per Bellali 66′, Vanni per Raffaelli 66′, Pierangelini per Malfatti 89′, Bisonni per Giambarveri 89′. Panchina non usata: Piccini, Bevanati, Ragni, Calvà, Ximenez Fasanella, Santillo, Ciarapica. All. Giorgi.",
      },
    },
    {
      id: 'perugia-vs-benevento',
      label: { en: 'vs Benevento (0–1)', it: 'vs Benevento (0–1)' },
      system: '4-3-3',
      players: vsBenevento,
      notes: {
        en: "Primavera 2 MD7, 31 Oct 2026, away, Benevento 1–0 Perugia (club tabellino; shirts inferred from the 1–11 slot pattern). 4-3-3: Strappini 1; Bisonni 2, Peruzzi 5, Cesarini 6, Di Salvatore 3; Malfatti 4; Ciani 11, Vanni 10, Merico 7; Iachini 9, Perugini 8. Goal: Soprano (B) 22′ pt. Subs: Agnissan for Merico 60′, Ximenez for Vanni 60′, Giambarveri for Bisonni 71′, Raffaelli for Iachini 71′, Calvà for Perugini 81′. Bench unused: Piccini, Ragni, Olimpieri, Bellali, Pierangelini, Ciarapica, Santillo. Coach Giorgi.",
        it: "Primavera 2 gior. 7, 31 ott 2026, trasferta, Benevento 1–0 Perugia (tabellino societario; numeri inferiti dallo schema 1–11). 4-3-3: Strappini 1; Bisonni 2, Peruzzi 5, Cesarini 6, Di Salvatore 3; Malfatti 4; Ciani 11, Vanni 10, Merico 7; Iachini 9, Perugini 8. Gol: Soprano (B) 22′ pt. Sub: Agnissan per Merico 60′, Ximenez per Vanni 60′, Giambarveri per Bisonni 71′, Raffaelli per Iachini 71′, Calvà per Perugini 81′. Panchina non usata: Piccini, Ragni, Olimpieri, Bellali, Pierangelini, Ciarapica, Santillo. All. Giorgi.",
      },
    },
    {
      id: 'perugia-vs-frosinone',
      label: { en: 'vs Frosinone (5–0)', it: 'vs Frosinone (5–0)' },
      system: '4-3-3',
      players: vsFrosinone,
      notes: {
        en: "Primavera 2 MD6, 24 Oct 2026, home, Perugia 5–0 Frosinone (mondoprimavera tabellino + club report; shirts confirmed). 4-3-3: Piccini 12; Bisonni 2, Peruzzi 5, Cesarini 6, Ragni 3; Malfatti 4; Ciani 11, Dottori 10, Merico 7; Iachini 9, Perugini 8. Goals: Dottori 37' (pen.), Agnissan 70', 75', 83', 90'+2. Subs: Vanni for Dottori 64′, Agnissan for Iachini 64′, Di Salvatore for Ragni 77′, Raffaelli for Merico 77′, Bellali for Perugini 84′. Bench unused: Strappini, Olimpieri, Calvà, Giambarveri, Pierangelini, Santillo, Ximenez Fasanella. Coach Giorgi.",
        it: "Primavera 2 gior. 6, 24 ott 2026, casa, Perugia 5–0 Frosinone (tabellino Mondoprimavera + comunicato societario; numeri confermati). 4-3-3: Piccini 12; Bisonni 2, Peruzzi 5, Cesarini 6, Ragni 3; Malfatti 4; Ciani 11, Dottori 10, Merico 7; Iachini 9, Perugini 8. Gol: Dottori 37' (rig.), Agnissan 70', 75', 83', 90'+2. Sub: Vanni per Dottori 64′, Agnissan per Iachini 64′, Di Salvatore per Ragni 77′, Raffaelli per Merico 77′, Bellali per Perugini 84′. Panchina non usata: Strappini, Olimpieri, Calvà, Giambarveri, Pierangelini, Santillo, Ximenez Fasanella. All. Giorgi.",
      },
    },
    {
      id: 'perugia-vs-palermo',
      label: { en: 'vs Palermo (0–1)', it: 'vs Palermo (0–1)' },
      system: '4-3-3',
      players: vsPalermo,
      notes: {
        en: "Primavera 2 MD5, 17 Oct 2026, away, Palermo 1–0 Perugia (Palermo FC official line-ups; subs from club tabellino). 4-3-3: Strappini 1; Giambarveri 2, Peruzzi 5, Cesarini 6, Di Salvatore 3; Malfatti 4; Olimpieri 11, Vanni 10, Merico 7; Agnissan 9, Perugini 8. Goal: Bennardo (PA) 9′ pt. Subs: Iachini for Olimpieri 57′, Raffaelli for Giambarveri 70′, Pierangelini for Merico 70′, Bellali for Agnissan 79′, Ximenez for Vanni 79′. Bench unused: Piccini, Ragni, Ciarapica, Santillo. Coach Giorgi.",
        it: "Primavera 2 gior. 5, 17 ott 2026, trasferta, Palermo 1–0 Perugia (formazioni ufficiali Palermo FC; cambi dal tabellino societario). 4-3-3: Strappini 1; Giambarveri 2, Peruzzi 5, Cesarini 6, Di Salvatore 3; Malfatti 4; Olimpieri 11, Vanni 10, Merico 7; Agnissan 9, Perugini 8. Gol: Bennardo (PA) 9′ pt. Sub: Iachini per Olimpieri 57′, Raffaelli per Giambarveri 70′, Pierangelini per Merico 70′, Bellali per Agnissan 79′, Ximenez per Vanni 79′. Panchina non usata: Piccini, Ragni, Ciarapica, Santillo. All. Giorgi.",
      },
    },
  ];
  perugia.squadDepth = {
    system: '1-4-3-3',
    note: {
      en: 'Primavera 2 MD5–MD9 (Palermo, Frosinone, Benevento, Pescara, Napoli) mapped onto 4-3-3 (1 GK, 2 RB, 6 RCB, 5 LCB, 3 LB, 4 CDM, 8 LCM, 10 RCM, 11 RW, 9 ST, 7 LW). MD9 roles from staff XI (Peruzzi LCB/c, Cesarini RCB, Perugini LCM/vc, Merico RCM, Pierangolini LW, Chiani RW, Vanni ST).',
      it: 'Primavera 2 gior. 5–9 (Palermo, Frosinone, Benevento, Pescara, Napoli) mappate sul 4-3-3 (1 GK, 2 RB, 6 RCB, 5 LCB, 3 LB, 4 CDM, 8 LCM, 10 RCM, 11 RW, 9 ST, 7 LW). Ruoli gior. 9 da XI staff (Peruzzi LCB/c, Cesarini RCB, Perugini LCM/vc, Merico RCM, Pierangolini LW, Chiani RW, Vanni ST).',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', players: [{ name: 'Strappini', starts: 4 }, { name: 'Piccini', starts: 1 }] },
      { role: 'RB', top: '28%', left: '14%', players: [{ name: 'Giambarveri', starts: 3 }, { name: 'Bisonni', starts: 2 }] },
      { role: 'RCB', top: '28%', left: '38%', shirt: 6, players: [{ name: 'Cesarini', starts: 5 }] },
      { role: 'LCB', top: '28%', left: '62%', shirt: 5, players: [{ name: 'Peruzzi', starts: 5 }] },
      { role: 'LB', top: '28%', left: '86%', players: [{ name: 'Di Salvatore', starts: 4 }, { name: 'Ragni', starts: 1 }] },
      { role: 'CDM', top: '46%', left: '50%', players: [{ name: 'Malfatti', starts: 5 }] },
      { role: 'RCM', top: '58%', left: '32%', players: [{ name: 'Vanni', starts: 2 }, { name: 'Merico', starts: 1 }, { name: 'Bellali', starts: 1 }, { name: 'Dottori', starts: 1 }] },
      { role: 'LCM', top: '58%', left: '68%', players: [{ name: 'Perugini', starts: 5 }] },
      { role: 'RW', top: '74%', left: '16%', players: [{ name: 'Ciani', starts: 3 }, { name: 'Chiani', starts: 1 }, { name: 'Olimpieri', starts: 1 }] },
      { role: 'LW', top: '74%', left: '84%', players: [{ name: 'Merico', starts: 3 }, { name: 'Pierangolini', starts: 1 }, { name: 'Raffaelli', starts: 1 }] },
      { role: 'ST', top: '84%', left: '50%', players: [{ name: 'Agnissan', starts: 2 }, { name: 'Iachini', starts: 2 }, { name: 'Vanni', starts: 1 }] },
    ],
  };
  /** Bench named for Napoli MD9 (staff / team sheet). */
  perugia.substitutes = [
    { number: 12, name: 'Piccini', position: 'GK', isGk: true },
    { number: 13, name: 'Ragni', position: 'LB' },
    { name: 'Bellali', position: 'RCM' },
    { number: 16, name: 'Iachini', position: 'ST' },
    { name: 'Bevanati', position: 'LB' },
    { number: 14, name: 'Olimpieri', position: 'RW' },
    { number: 19, name: 'Raffaelli', position: 'LW' },
    { number: 18, name: 'Ximenez Fasanella', position: 'LCM' },
    { name: 'Agnissan', position: 'ST' },
    { number: 23, name: 'Ciarapica' },
  ];
  perugia.squad = [
    { number: 1, name: 'Sebastian Strappini', position: 'GK', isGk: true, birthYear: 2008, preferredFoot: 'Destro', dateOfBirth: '2008-04-21' },
    { number: 2, name: 'Tommaso Buonafede', position: 'RB', birthYear: 2008, heightCm: 180, preferredFoot: 'Destro', dateOfBirth: '2008-02-26' },
    { number: 3, name: 'Matteo Bevanati', position: 'LB', birthYear: 2008, dateOfBirth: '2008-03-04' },
    { number: 4, name: 'Tiago Malfatti', position: 'CDM', birthYear: 2008, preferredFoot: 'Destro', dateOfBirth: '2008-02-25' },
    { number: 5, name: 'Matteo Peruzzi', position: 'LCB', birthYear: 2008, preferredFoot: 'Sinistro', dateOfBirth: '2008-06-18' },
    { number: 6, name: 'Alessandro Cesarini', position: 'RCB', birthYear: 2008, dateOfBirth: '2008-01-24' },
    { number: 7, name: 'Francesco Merico', position: 'LW', birthYear: 2008, heightCm: 171, preferredFoot: 'Destro', dateOfBirth: '2008-01-10' },
    { number: 8, name: 'Michelangelo Perugini', position: 'LCM', birthYear: 2008, preferredFoot: 'Destro', heightCm: 173, dateOfBirth: '2008-04-24' },
    { number: 9, name: 'Rikardo Sheji', position: 'ST', birthYear: 2008, preferredFoot: 'Destro', dateOfBirth: '2008-03-05' },
    { number: 10, name: 'Duccio Vanni', position: 'RCM', birthYear: 2008, heightCm: 176, preferredFoot: 'Sinistro', dateOfBirth: '2008-05-11' },
    { number: 11, name: 'Davide Ciani', position: 'RW', birthYear: 2008, heightCm: 187, preferredFoot: 'Sinistro', dateOfBirth: '2008-08-07' },
    { number: 12, name: 'Bernardo Piccini', position: 'GK', isGk: true, birthYear: 2009, preferredFoot: 'Destro', dateOfBirth: '2009-03-05' },
    { number: 13, name: 'Samuel Ragni', position: 'LB', birthYear: 2009, preferredFoot: 'Destro', dateOfBirth: '2009-09-08' },
    { number: 14, name: 'Filippo Olimpieri', position: 'RW', birthYear: 2009, preferredFoot: 'Destro', dateOfBirth: '2009-03-31' },
    { number: 15, name: 'Valerio Pierangelini', position: 'CM', birthYear: 2009, dateOfBirth: '2009-01-01' },
    { number: 16, name: 'Giulio Iachini', position: 'ST', birthYear: 2009, preferredFoot: 'Destro', dateOfBirth: '2009-04-18' },
    { number: 17, name: 'Mattia Giambarveri', position: 'RB', birthYear: 2008, heightCm: 186, preferredFoot: 'Destro', dateOfBirth: '2008-06-21' },
    { number: 18, name: 'Rafael Ximenez Fasanella', position: 'LCM', birthYear: 2008, preferredFoot: 'Destro', dateOfBirth: '2008-03-08' },
    { number: 19, name: 'Giovanni Raffaelli', position: 'LW', birthYear: 2009, preferredFoot: 'Destro', dateOfBirth: '2009-01-12' },
    { number: 20, name: 'Samuel Calvà', position: 'ST', birthYear: 2009, heightCm: 182, preferredFoot: 'Sinistro', dateOfBirth: '2009-12-30' },
    { number: 21, name: 'Mattia Di Salvatore', position: 'LB', birthYear: 2008, preferredFoot: 'Sinistro', dateOfBirth: '2008-10-24' },
    { number: 22, name: 'Riccardo Organai', position: 'GK', isGk: true, birthYear: 2010, dateOfBirth: '2010-10-22' },
    { name: 'Simone Cataldi', position: 'GK', isGk: true, birthYear: 2009, dateOfBirth: '2009-07-07' },
    { number: 23, name: 'Vittorio Ciarapica', birthYear: 2009, dateOfBirth: '2009-10-10' },
    { name: 'Edoardo Bisonni', position: 'RB', birthYear: 2010, heightCm: 178, preferredFoot: 'Destro', dateOfBirth: '2010-01-21' },
    { name: 'Christian Dottori', position: 'RCM', birthYear: 2008, preferredFoot: 'Ambidestro', dateOfBirth: '2008-11-09' },
    { name: 'Elio Agnissan', position: 'ST', birthYear: 2008, heightCm: 177, preferredFoot: 'Destro', dateOfBirth: '2008-04-25' },
    { name: 'Omar Bellali', position: 'RCM', birthYear: 2008, heightCm: 172, preferredFoot: 'Sinistro', dateOfBirth: '2008-05-14' },
    { name: 'Jacopo Santillo', birthYear: 2009, heightCm: 193, dateOfBirth: '2009-02-04' },
  ];
}

/** Attacking set-piece designs and goalkeeper-area shot maps for Perugia. */
{
  const perugiaSet = OPPONENTS.find((o) => o.id === 'perugia');
  if (perugiaSet) {
    perugiaSet.setPieces = perugiaSetPiecesDraft;
    perugiaSet.gkStrikers = perugiaGkStrikers;
  }
}

/**
 * Bodø/Glimt UEFA U19 — UEFA club squad + UYL MD1 Bayern / MD2 Dortmund XIs.
 * System 4-3-3; pitch attacks downward (team-right = screen-left).
 * Heights / preferred feet: video scouting (Bayern / BVB) + user notes where published.
 */
const bodo = OPPONENTS.find((o) => o.id === 'bodo-glimt');
if (bodo) {
  const bodo433 = (names: {
    gk: string;
    rb: string;
    rcb: string;
    lcb: string;
    lb: string;
    rcm: string;
    cm: string;
    lcm: string;
    rw: string;
    st: string;
    lw: string;
  }, nums: {
    gk: number;
    rb: number;
    rcb: number;
    lcb: number;
    lb: number;
    rcm: number;
    cm: number;
    lcm: number;
    rw: number;
    st: number;
    lw: number;
  }): PitchPlayer[] => [
    {
      number: nums.gk,
      name: names.gk,
      teamId: 'bodo-glimt',
      isGk: true,
      top: '8%',
      left: '50%',
    },
    { number: nums.rb, name: names.rb, teamId: 'bodo-glimt', top: '22%', left: '18%' },
    { number: nums.rcb, name: names.rcb, teamId: 'bodo-glimt', top: '20%', left: '38%' },
    { number: nums.lcb, name: names.lcb, teamId: 'bodo-glimt', top: '20%', left: '62%' },
    { number: nums.lb, name: names.lb, teamId: 'bodo-glimt', top: '22%', left: '82%' },
    { number: nums.rcm, name: names.rcm, teamId: 'bodo-glimt', top: '42%', left: '28%' },
    { number: nums.cm, name: names.cm, teamId: 'bodo-glimt', top: '40%', left: '50%' },
    { number: nums.lcm, name: names.lcm, teamId: 'bodo-glimt', top: '42%', left: '72%' },
    { number: nums.rw, name: names.rw, teamId: 'bodo-glimt', top: '68%', left: '18%' },
    { number: nums.st, name: names.st, teamId: 'bodo-glimt', top: '78%', left: '50%' },
    { number: nums.lw, name: names.lw, teamId: 'bodo-glimt', top: '68%', left: '82%' },
  ];

  const vsBayern = bodo433(
    {
      gk: 'Andersen',
      rb: 'Kolstad',
      rcb: 'Jenssen',
      lcb: 'Jaiteh',
      lb: 'Solbakken',
      rcm: 'Eliassen',
      cm: 'Yeboah',
      lcm: 'Ingilæ',
      rw: 'Leirvik',
      st: 'Strand',
      lw: 'Chooly',
    },
    {
      gk: 1,
      rb: 2,
      rcb: 3,
      lcb: 4,
      lb: 5,
      rcm: 18,
      cm: 7,
      lcm: 11,
      rw: 17,
      st: 9,
      lw: 21,
    }
  );

  /** MD2 Aspmyra — Käld at RW instead of Leirvik. */
  const vsDortmund = bodo433(
    {
      gk: 'Andersen',
      rb: 'Kolstad',
      rcb: 'Jenssen',
      lcb: 'Jaiteh',
      lb: 'Solbakken',
      rcm: 'Eliassen',
      cm: 'Yeboah',
      lcm: 'Ingilæ',
      rw: 'Käld',
      st: 'Strand',
      lw: 'Chooly',
    },
    {
      gk: 1,
      rb: 2,
      rcb: 3,
      lcb: 4,
      lb: 5,
      rcm: 18,
      cm: 7,
      lcm: 11,
      rw: 10,
      st: 9,
      lw: 21,
    }
  );

  bodo.formationSystem = '1-4-3-3';
  bodo.starters = vsDortmund;
  bodo.scoutedFormations = [
    {
      id: 'bodo-vs-bayern',
      label: {
        en: 'vs Bayern Munich (1–6)',
        it: 'vs Bayern Monaco (1–6)',
      },
      system: '4-3-3',
      players: vsBayern,
      notes: {
        en: 'UYL MD1, 10 Sep 2026 (UEFA 2049817 / TM 5047588). 4-3-3; Leirvik at RW. Goal: Chooly. Subs used: Alvsen, Setvik, Blix Olsen, Rasen, Remmen.',
        it: 'UYL gior. 1, 10 set 2026 (UEFA 2049817 / TM 5047588). 4-3-3; Leirvik a destra. Gol: Chooly. Sub: Alvsen, Setvik, Blix Olsen, Rasen, Remmen.',
      },
    },
    {
      id: 'bodo-vs-dortmund',
      label: {
        en: 'vs Borussia Dortmund (0–5)',
        it: 'vs Borussia Dortmund (0–5)',
      },
      system: '4-3-3',
      players: vsDortmund,
      notes: {
        en: 'UYL MD2, 14 Oct 2026 (UEFA 2049837 / TM 5047627). Same back five + mid three; Käld (#10) at RW. Most recent scouted XI.',
        it: 'UYL gior. 2, 14 ott 2026 (UEFA 2049837 / TM 5047627). Stessa difesa e mediani; Käld (#10) a destra. XI scoutata più recente.',
      },
    },
  ];
  bodo.squadDepth = {
    system: '1-4-3-3',
    note: {
      en: 'Last 2 UYL XIs (Bayern MD1, Dortmund MD2) mapped onto 4-3-3. Order = most starts in that slot. Short names on pitch; full names in the squad table. Heights/feet from video scouting (Bayern–Bodø / BVB) and confirmed notes — see squad table.',
      it: 'Ultime 2 formazioni UYL (Bayern gior. 1, Dortmund gior. 2) mappate sul 4-3-3. Ordine = più partite in quel ruolo. Nomi corti sul campo; nomi completi in tabella. Altezze/piede da scouting video (Bayern–Bodø / BVB) e note confermate — vedi tabella rosa.',
    },
    slots: [
      {
        role: 'GK',
        top: '10%',
        left: '50%',
        players: [{ name: 'Andersen', starts: 2 }],
      },
      {
        role: 'RB',
        top: '26%',
        left: '18%',
        players: [{ name: 'Kolstad', starts: 2 }],
      },
      {
        role: 'RCB',
        top: '24%',
        left: '38%',
        players: [{ name: 'Jenssen', starts: 2 }],
      },
      {
        role: 'LCB',
        top: '24%',
        left: '62%',
        players: [{ name: 'Jaiteh', starts: 2 }],
      },
      {
        role: 'LB',
        top: '26%',
        left: '82%',
        players: [{ name: 'Solbakken', starts: 2 }],
      },
      {
        role: 'RCM',
        top: '45%',
        left: '28%',
        players: [{ name: 'Eliassen', starts: 2 }],
      },
      {
        role: 'CM',
        top: '42%',
        left: '50%',
        players: [{ name: 'Yeboah', starts: 2 }],
      },
      {
        role: 'LCM',
        top: '45%',
        left: '72%',
        players: [{ name: 'Ingilæ', starts: 2 }],
      },
      {
        role: 'RW',
        top: '70%',
        left: '18%',
        players: [
          { name: 'Leirvik', starts: 1 },
          { name: 'Käld', starts: 1 },
        ],
      },
      {
        role: 'ST',
        top: '78%',
        left: '50%',
        players: [{ name: 'Strand', starts: 2 }],
      },
      {
        role: 'LW',
        top: '70%',
        left: '82%',
        players: [{ name: 'Chooly', starts: 2 }],
      },
    ],
  };
  /**
   * UEFA Youth League club squad (it.uefa.com/…/2611772) + TM match sheets.
   * Heights / preferred feet: rosa_piede_video.csv (video Bayern–Bodø / BVB + notes).
   */
  bodo.squad = [
    {
      number: 1,
      name: 'Martin Lund Andersen',
      position: 'GK',
      isGk: true,
      birthYear: 2008,
      preferredFoot: 'Destro',
    },
    {
      number: 12,
      name: 'Petter Østensen Griegel',
      position: 'GK',
      isGk: true,
      birthYear: 2009,
    },
    {
      number: 2,
      name: 'Sivert Kolstad',
      position: 'RB',
      birthYear: 2007,
      heightCm: 177,
      preferredFoot: 'Destro',
    },
    {
      number: 3,
      name: 'Johannes Linaker Jenssen',
      position: 'CB',
      birthYear: 2009,
      heightCm: 186,
      preferredFoot: 'Destro',
    },
    {
      number: 4,
      name: 'Matias Bobo Høgsæt Jaiteh',
      position: 'CB',
      birthYear: 2008,
      preferredFoot: 'Ambidestro',
    },
    {
      number: 5,
      name: 'Tobias Solbakken',
      position: 'LB',
      birthYear: 2009,
      heightCm: 179,
      preferredFoot: 'Destro',
    },
    {
      number: 15,
      name: 'Mathias Blix Olsen',
      position: 'CB',
      birthYear: 2007,
      heightCm: 185,
      preferredFoot: 'Destro',
    },
    {
      number: 25,
      name: 'Isak Bakke Gusjås',
      position: 'CB',
      birthYear: 2010,
      preferredFoot: 'Destro',
    },
    {
      number: 24,
      name: 'Jonathan Karlsen Almås',
      position: 'DF',
      birthYear: 2010,
    },
    {
      number: 7,
      name: 'Levi Monsen Yeboah',
      position: 'CM',
      birthYear: 2010,
      preferredFoot: 'Destro',
    },
    {
      number: 10,
      name: 'Milton Käld',
      position: 'RW',
      birthYear: 2010,
      preferredFoot: 'Destro',
    },
    {
      number: 11,
      name: 'Teo Ingilæ',
      position: 'CM',
      birthYear: 2007,
      heightCm: 170,
      preferredFoot: 'Ambidestro',
    },
    {
      number: 16,
      name: 'Martin Dobloug Rasen',
      position: 'ST',
      birthYear: 2008,
      preferredFoot: 'Destro',
    },
    {
      number: 18,
      name: 'Erling Eliassen',
      position: 'CM',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      number: 34,
      name: 'Sahad Sami Salih',
      position: 'CM',
    },
    {
      number: 23,
      name: 'Romario Franco Remmen',
      position: 'CM',
      birthYear: 2010,
      preferredFoot: 'Destro',
    },
    {
      number: 36,
      name: 'William Myre Theting',
      position: 'CM',
      birthYear: 2010,
    },
    {
      number: 9,
      name: 'Jakob Strand',
      position: 'ST',
      birthYear: 2009,
      heightCm: 199,
      preferredFoot: 'Destro',
    },
    {
      number: 17,
      name: 'Lucas Leirvik',
      position: 'RW',
      birthYear: 2009,
      preferredFoot: 'Destro',
    },
    {
      number: 19,
      name: 'Isak Erlend Alvsen',
      position: 'RW',
      birthYear: 2008,
      heightCm: 171,
      preferredFoot: 'Destro',
    },
    {
      number: 20,
      name: 'Mathias Nikolai Setvik',
      position: 'ST',
      birthYear: 2010,
      preferredFoot: 'Destro',
    },
    {
      number: 21,
      name: 'Hindrin Najah Chooly',
      position: 'LW',
      birthYear: 2008,
      heightCm: 169,
      preferredFoot: 'Destro',
    },
    {
      number: 30,
      name: 'Matheo Martins',
      position: 'ST',
      birthYear: 2009,
    },
  ];
}

/** Manchester City UEFA U19 — official UYL registered squad (it.uefa.com/…/2605445, 2026/27)
 * plus Francesco-confirmed players from Transfermarkt / Sofascore who are not on the UEFA list.
 * Heights / preferred feet / specific positions / birth years: Transfermarkt kader plus/1, season 26/27, then Sofascore.
 * Official UEFA shirt numbers were not present in the fetched squad page (and TM lists “-”); omitted rather than invented.
 */
const manCity = OPPONENTS.find((o) => o.id === 'man-city');
if (manCity) {
  manCity.squad = [
    { name: 'Ben Vickery', position: 'GK', isGk: true, birthYear: 2009, heightCm: 191, preferredFoot: 'Destro', dateOfBirth: '2009-08-06' },
    { name: 'Max-Edgar Chabot', position: 'GK', isGk: true, birthYear: 2008, heightCm: 191, preferredFoot: 'Sinistro', dateOfBirth: '2008-04-01' },
    { name: 'Kian Noble', position: 'CB', birthYear: 2007, heightCm: 179, preferredFoot: 'Destro', dateOfBirth: '2007-02-26' },
    { name: 'Kaden Braithwaite', position: 'CB', birthYear: 2008, heightCm: 194, preferredFoot: 'Destro', dateOfBirth: '2008-02-08' },
    { name: 'Leke Drake', position: 'CB', birthYear: 2007, heightCm: 184, preferredFoot: 'Sinistro', dateOfBirth: '2007-12-25' },
    { name: 'Freddie Lawrie', position: 'CB', birthYear: 2009, heightCm: 191, preferredFoot: 'Destro', dateOfBirth: '2009-03-17' },
    { name: 'Dante Headley', position: 'RB', birthYear: 2008, heightCm: 179, preferredFoot: 'Destro', dateOfBirth: '2008-09-18' },
    { name: 'Marlow Barrett', position: 'CB', birthYear: 2009, heightCm: 185, preferredFoot: 'Sinistro', dateOfBirth: '2009-11-09' },
    { name: 'Harrison Miles', position: 'CM', birthYear: 2008, heightCm: 178, preferredFoot: 'Sinistro', dateOfBirth: '2008-07-28' },
    { name: 'Finlay Gorman', position: 'CM', birthYear: 2008, heightCm: 174, preferredFoot: 'Sinistro', dateOfBirth: '2008-09-20' },
    { name: 'Xavier Parker', position: 'CAM', birthYear: 2010, heightCm: 183, preferredFoot: 'Destro', dateOfBirth: '2010-05-09' },
    { name: 'Kylan Midwood', position: 'RW', birthYear: 2008, heightCm: 183, preferredFoot: 'Destro', dateOfBirth: '2008-05-21' },
    { name: 'Dexter Oliver', position: 'CAM', birthYear: 2008, heightCm: 170, preferredFoot: 'Destro', dateOfBirth: '2008-12-02' },
    { name: 'Darren Motsi', position: 'CAM', birthYear: 2010, dateOfBirth: '2010-07-10' },
    { name: 'Ryan McAidoo', position: 'RW', birthYear: 2008, heightCm: 174, preferredFoot: 'Sinistro', dateOfBirth: '2008-06-24' },
    { name: 'Timeo Whisker', position: 'RW', birthYear: 2008, preferredFoot: 'Sinistro', dateOfBirth: '2008-10-18' },
    { name: 'Teddie Lamb', position: 'ST', birthYear: 2009, heightCm: 187, preferredFoot: 'Destro', dateOfBirth: '2009-07-02' },
    { name: 'Brooklyn Nfonkeu', position: 'RB', birthYear: 2007, heightCm: 184, preferredFoot: 'Destro', dateOfBirth: '2007-07-21' },
    { name: 'Max Hudson', position: 'GK', isGk: true, birthYear: 2007, heightCm: 191, preferredFoot: 'Destro', dateOfBirth: '2007-09-20' },
    { name: 'Oliver Houlihan', position: 'LB', birthYear: 2010, preferredFoot: 'Sinistro', dateOfBirth: '2010-11-11' },
    { name: 'Jake Wain', position: 'RB', birthYear: 2009, preferredFoot: 'Destro', dateOfBirth: '2009-01-29' },
    { name: 'Matthew Henderson-Hall', position: 'RB', birthYear: 2006, preferredFoot: 'Ambidestro', dateOfBirth: '2006-12-08' },
    { name: 'Femi Fapetu', position: 'CDM', birthYear: 2007, preferredFoot: 'Destro', dateOfBirth: '2007-08-04' },
    { name: 'Floyd Samba', position: 'CM', birthYear: 2009, heightCm: 183, preferredFoot: 'Destro', dateOfBirth: '2009-01-15' },
    { name: 'Theo Carrington', position: 'LB', birthYear: 2010, preferredFoot: 'Destro', dateOfBirth: '2010-06-13' },
    { name: 'Mishel Nduka', position: 'CAM', birthYear: 2010, preferredFoot: 'Destro', dateOfBirth: '2010-04-03' },
    { name: 'Christian Dunbar-McDonald', position: 'LW', birthYear: 2007, heightCm: 178, preferredFoot: 'Destro', dateOfBirth: '2007-10-29' },
    { name: 'Tyrone Samba', position: 'LW', birthYear: 2007, heightCm: 183, preferredFoot: 'Destro', dateOfBirth: '2007-12-31' },
    { name: 'Javahn Woode', position: 'LW', birthYear: 2010, heightCm: 176, preferredFoot: 'Destro', dateOfBirth: '2010-08-08' },
  ];

  const city4231 = (
    players: [number, string, string, boolean?][],
  ): PitchPlayer[] =>
    players.map(([number, name, role, isGk]) => ({
      number,
      name,
      teamId: 'man-city',
      role,
      left:
        role === 'GK' || role === 'CAM' || role === 'ST' ? '50%'
        : role === 'RB' ? '20%'
        : role === 'RW' ? '18%'
        : role === 'RCB' ? '40%'
        : role === 'LCB' ? '60%'
        : role === 'LB' ? '80%'
        : role === 'LW' ? '82%'
        : role === 'RDM' ? '36%'
        : role === 'LDM' ? '64%'
        : '50%',
      top:
        role === 'GK' ? '8%'
        : role === 'RB' || role === 'RCB' || role === 'LCB' || role === 'LB' ? '24%'
        : role === 'RDM' || role === 'LDM' ? '44%'
        : role === 'CAM' ? '60%'
        : role === 'RW' || role === 'LW' ? '64%'
        : '80%',
      ...(isGk ? { isGk: true } : {}),
    }));

  const vsLeipzig = city4231([
    [1, 'Chabot', 'GK', true],
    [2, 'Nfonkeu', 'RB'],
    [3, 'Drake', 'RCB'],
    [4, 'Noble', 'LCB'],
    [5, 'Braithwaite', 'LB'],
    [8, 'Headley', 'RDM'],
    [6, 'Miles', 'LDM'],
    [10, 'Oliver', 'CAM'],
    [7, 'McAidoo', 'RW'],
    [9, 'Lamb', 'ST'],
    [11, 'Parker', 'LW'],
  ]);
  const vsAek = city4231([
    [1, 'Chabot', 'GK', true],
    [2, 'Nfonkeu', 'RB'],
    [3, 'Drake', 'RCB'],
    [4, 'Barrett', 'LCB'],
    [5, 'Headley', 'LB'],
    [8, 'Oliver', 'RDM'],
    [6, 'Miles', 'LDM'],
    [10, 'Parker', 'CAM'],
    [7, 'Gorman', 'RW'],
    [9, 'Lamb', 'ST'],
    [11, 'T. Samba', 'LW'],
  ]);
  const vsPsg = city4231([
    [1, 'Chabot', 'GK', true],
    [2, 'Headley', 'RB'],
    [3, 'Drake', 'RCB'],
    [4, 'Noble', 'LCB'],
    [5, 'Braithwaite', 'LB'],
    [8, 'F. Samba', 'RDM'],
    [6, 'Miles', 'LDM'],
    [10, 'Parker', 'CAM'],
    [7, 'McAidoo', 'RW'],
    [9, 'Lamb', 'ST'],
    [11, 'T. Samba', 'LW'],
  ]);
  const vsPorto = city4231([
    [1, 'Chabot', 'GK', true],
    [2, 'Nfonkeu', 'RB'],
    [3, 'Noble', 'RCB'],
    [4, 'Braithwaite', 'LCB'],
    [5, 'Barrett', 'LB'],
    [8, 'Gorman', 'RDM'],
    [6, 'Miles', 'LDM'],
    [10, 'F. Samba', 'CAM'],
    [7, 'Midwood', 'RW'],
    [9, 'Parker', 'ST'],
    [11, 'Dunbar-McDonald', 'LW'],
  ]);

  manCity.formationSystem = '1-4-2-3-1';
  manCity.starters = vsLeipzig;
  manCity.scoutedFormations = [
    {
      id: 'man-city-vs-leipzig',
      label: { en: 'vs Leipzig (2–1)', it: 'vs Leipzig (2–1)' },
      system: '4-2-3-1',
      players: vsLeipzig,
      notes: {
        en: "UYL MD4, 4 Nov 2026, away, RB Leipzig 1–2 Manchester City (UEFA 2049871). UEFA 4-3-3: Headley (#8) RCM, Miles (#6) CM, Oliver (#10) LCM; McAidoo (#7) RW, Lamb (#9) ST, Parker (#11) LW. Goals: Lamb 53', Oliver 57' (pen.); Leipzig: Ogette 84'. Shown here as a 4-2-3-1 by shirt number: Headley (#8) RDM, Miles (#6) LDM, Oliver (#10) CAM, McAidoo (#7) RW, Parker (#11) LW, Lamb (#9) ST. Headley, a right-back, started at #8. Subs: Gorman for Parker 81', Midwood for McAidoo 90'.",
        it: "UYL gior. 4, 4 nov 2026, trasferta, RB Leipzig 1–2 Manchester City (UEFA 2049871). 4-3-3 UEFA: Headley (n. 8) CC destro, Miles (n. 6) CC, Oliver (n. 10) CC sinistro; McAidoo (n. 7) ala destra, Lamb (n. 9) attaccante, Parker (n. 11) ala sinistra. Gol: Lamb 53', Oliver 57' (rig.); Lipsia: Ogette 84'. Qui riportato come 4-2-3-1 per numero di maglia: Headley (n. 8) mediano destro, Miles (n. 6) mediano sinistro, Oliver (n. 10) trequartista, McAidoo (n. 7) ala destra, Parker (n. 11) ala sinistra, Lamb (n. 9) attaccante. Headley, terzino destro, titolare con il n. 8. Sub: Gorman per Parker 81', Midwood per McAidoo 90'.",
      },
    },
    {
      id: 'man-city-vs-aek',
      label: { en: 'vs AEK Athens (1–1)', it: 'vs AEK Atene (1–1)' },
      system: '4-2-3-1',
      players: vsAek,
      notes: {
        en: "UYL MD3, 20 Oct 2026, home, Manchester City 1–1 AEK Athens (UEFA 2049843). UEFA 4-3-3: Oliver (#8) RCM, Miles (#6) CM, Parker (#10) LCM; Gorman (#7) RW, Lamb (#9) ST, T. Samba (#11) LW. Goals: Sioutas 5'; City: Lamb 8'. Shown here as a 4-2-3-1 by shirt number: Oliver (#8) RDM, Miles (#6) LDM, Parker (#10) CAM, Gorman (#7) RW, T. Samba (#11) LW, Lamb (#9) ST. Subs: Woode for Parker 78', Lawrie for Nfonkeu 80'.",
        it: "UYL gior. 3, 20 ott 2026, casa, Manchester City 1–1 AEK Atene (UEFA 2049843). 4-3-3 UEFA: Oliver (n. 8) CC destro, Miles (n. 6) CC, Parker (n. 10) CC sinistro; Gorman (n. 7) ala destra, Lamb (n. 9) attaccante, T. Samba (n. 11) ala sinistra. Gol: Sioutas 5'; City: Lamb 8'. Qui riportato come 4-2-3-1 per numero di maglia: Oliver (n. 8) mediano destro, Miles (n. 6) mediano sinistro, Parker (n. 10) trequartista, Gorman (n. 7) ala destra, T. Samba (n. 11) ala sinistra, Lamb (n. 9) attaccante. Sub: Woode per Parker 78', Lawrie per Nfonkeu 80'.",
      },
    },
    {
      id: 'man-city-vs-psg',
      label: { en: 'vs PSG (0–2)', it: 'vs PSG (0–2)' },
      system: '4-2-3-1',
      players: vsPsg,
      notes: {
        en: "UYL MD2, 14 Oct 2026, home, Manchester City 0–2 Paris Saint-Germain (UEFA 2049832). UEFA 4-3-3: F. Samba (#8) RCM, Miles (#6) CM, Parker (#10) LCM; McAidoo (#7) RW, Lamb (#9) ST, T. Samba (#11) LW. Goals: Meïté 15', Ayari 78'. Shown here as a 4-2-3-1 by shirt number: F. Samba (#8) RDM, Miles (#6) LDM, Parker (#10) CAM, McAidoo (#7) RW, T. Samba (#11) LW, Lamb (#9) ST. Subs: Barrett for Miles 26', Oliver for Parker 46', Gorman for Headley 70', Midwood for T. Samba 70', Woode for McAidoo 85'. On-field roles uncertain for Barrett (defender on for LDM) and Gorman (midfielder on for RB).",
        it: "UYL gior. 2, 14 ott 2026, casa, Manchester City 0–2 Paris Saint-Germain (UEFA 2049832). 4-3-3 UEFA: F. Samba (n. 8) CC destro, Miles (n. 6) CC, Parker (n. 10) CC sinistro; McAidoo (n. 7) ala destra, Lamb (n. 9) attaccante, T. Samba (n. 11) ala sinistra. Gol: Meïté 15', Ayari 78'. Qui riportato come 4-2-3-1 per numero di maglia: F. Samba (n. 8) mediano destro, Miles (n. 6) mediano sinistro, Parker (n. 10) trequartista, McAidoo (n. 7) ala destra, T. Samba (n. 11) ala sinistra, Lamb (n. 9) attaccante. Sub: Barrett per Miles 26', Oliver per Parker 46', Gorman per Headley 70', Midwood per T. Samba 70', Woode per McAidoo 85'. Ruoli in campo incerti per Barrett (difensore al posto del mediano sinistro) e Gorman (centrocampista al posto del terzino destro).",
      },
    },
    {
      id: 'man-city-vs-porto',
      label: { en: 'vs Porto (1–3)', it: 'vs Porto (1–3)' },
      system: '4-2-3-1',
      players: vsPorto,
      notes: {
        en: "UYL MD1, 8 Sep 2026, away, Porto 3–1 Manchester City (UEFA 2049807). UEFA 4-3-3: Gorman (#8) RCM, Miles (#6) CM, F. Samba (#10) LCM; Midwood (#7) RW, Parker (#9) ST, Dunbar-McDonald (#11) LW. Goals: T. Silva 17' (pen.), Mide 43', Jamanca 82'; City: Lamb 73'. Shown here as a 4-2-3-1 by shirt number: Gorman (#8) RDM, Miles (#6) LDM, F. Samba (#10) CAM, Midwood (#7) RW, Dunbar-McDonald (#11) LW, Parker (#9) ST. Subs: Lamb for Gorman 58', Wain for Midwood 58', Oliver for Dunbar-McDonald 68', Houlihan for Barrett 83'. On-field roles uncertain for Lamb (on for RDM), Wain (on for RW) and Oliver (on for LW); Houlihan likely LB.",
        it: "UYL gior. 1, 8 set 2026, trasferta, Porto 3–1 Manchester City (UEFA 2049807). 4-3-3 UEFA: Gorman (n. 8) CC destro, Miles (n. 6) CC, F. Samba (n. 10) CC sinistro; Midwood (n. 7) ala destra, Parker (n. 9) attaccante, Dunbar-McDonald (n. 11) ala sinistra. Gol: T. Silva 17' (rig.), Mide 43', Jamanca 82'; City: Lamb 73'. Qui riportato come 4-2-3-1 per numero di maglia: Gorman (n. 8) mediano destro, Miles (n. 6) mediano sinistro, F. Samba (n. 10) trequartista, Midwood (n. 7) ala destra, Dunbar-McDonald (n. 11) ala sinistra, Parker (n. 9) attaccante. Sub: Lamb per Gorman 58', Wain per Midwood 58', Oliver per Dunbar-McDonald 68', Houlihan per Barrett 83'. Ruoli in campo incerti per Lamb (al posto del mediano destro), Wain (al posto dell'ala destra) e Oliver (al posto dell'ala sinistra); Houlihan probabilmente terzino sinistro.",
      },
    },
  ];
  manCity.squadDepth = {
    system: '1-4-2-3-1',
    note: {
      en: 'UYL: Leipzig (4 Nov 2026), AEK (20 Oct), PSG (14 Oct), Porto (8 Sep). Shown as a 4-2-3-1 by shirt number: #6 LDM, #8 RDM, #10 CAM, #7 RW, #11 LW, #9 ST (UEFA-reported shape in all four: 4-3-3). Order = most starts in that slot.',
      it: 'UYL: Lipsia (4 nov 2026), AEK (20 ott), PSG (14 ott), Porto (8 set). Riportato come 4-2-3-1 per numero di maglia: n. 6 mediano sinistro, n. 8 mediano destro, n. 10 trequartista, n. 7 ala destra, n. 11 ala sinistra, n. 9 attaccante (modulo UEFA in tutte e quattro: 4-3-3). Ordine = più partite in quel ruolo.',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', players: [{ name: 'Chabot', starts: 4 }] },
      { role: 'RB', top: '28%', left: '14%', players: [{ name: 'Nfonkeu', starts: 3 }, { name: 'Headley', starts: 1 }] },
      { role: 'RCB', top: '28%', left: '38%', players: [{ name: 'Drake', starts: 3 }, { name: 'Noble', starts: 1 }] },
      { role: 'LCB', top: '28%', left: '62%', players: [{ name: 'Noble', starts: 2 }, { name: 'Barrett', starts: 1 }, { name: 'Braithwaite', starts: 1 }] },
      { role: 'LB', top: '28%', left: '86%', players: [{ name: 'Braithwaite', starts: 2 }, { name: 'Barrett', starts: 1 }, { name: 'Headley', starts: 1 }] },
      { role: 'RDM', top: '48%', left: '36%', players: [{ name: 'F. Samba', starts: 1 }, { name: 'Gorman', starts: 1 }, { name: 'Headley', starts: 1 }, { name: 'Oliver', starts: 1 }] },
      { role: 'LDM', top: '48%', left: '64%', players: [{ name: 'Miles', starts: 4 }] },
      { role: 'RW', top: '74%', left: '16%', players: [{ name: 'McAidoo', starts: 2 }, { name: 'Gorman', starts: 1 }, { name: 'Midwood', starts: 1 }] },
      { role: 'CAM', top: '62%', left: '50%', players: [{ name: 'Parker', starts: 2 }, { name: 'F. Samba', starts: 1 }, { name: 'Oliver', starts: 1 }] },
      { role: 'LW', top: '74%', left: '84%', players: [{ name: 'T. Samba', starts: 2 }, { name: 'Dunbar-McDonald', starts: 1 }, { name: 'Parker', starts: 1 }] },
      { role: 'ST', top: '84%', left: '50%', players: [{ name: 'Lamb', starts: 3 }, { name: 'Parker', starts: 1 }] },
    ],
  };
}

/** Attacking set-piece designs for Manchester City, from Hudl folder PIAZZATI_17.11.2026. */
{
  const manCitySp = OPPONENTS.find((o) => o.id === 'man-city');
  if (manCitySp) {
    manCitySp.setPieces = manCitySetPiecesDraft;
  }
}

/** Porto UEFA U19 — UEFA Youth League club squad (it.uefa.com/…/2605454). */
const porto = OPPONENTS.find((o) => o.id === 'porto');
if (porto) {
  porto.squad = [
    {
      name: 'Francisco Mendes',
      position: 'GK',
      isGk: true,
      birthYear: 2009,
      heightCm: 180,
      preferredFoot: 'Destro',
    },
    {
      name: 'Antoni Nikolov',
      position: 'GK',
      isGk: true,
      birthYear: 2008,
      heightCm: 196,
      preferredFoot: 'Destro',
    },
    {
      name: 'Hjalte Froholdt',
      position: 'RB',
      birthYear: 2008,
      heightCm: 183,
      preferredFoot: 'Destro',
    },
    {
      name: 'Rodrigo Teixeira',
      position: 'CB',
      birthYear: 2009,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'José Domingues',
      position: 'LB',
      birthYear: 2008,
      heightCm: 172,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Rodrigo Morais',
      position: 'CB',
      birthYear: 2009,
      heightCm: 185,
      preferredFoot: 'Destro',
    },
    {
      name: 'Salvador Gomes',
      position: 'CB',
      birthYear: 2008,
      heightCm: 193,
      preferredFoot: 'Destro',
    },
    {
      name: 'Martim Cunha',
      position: 'LB',
      birthYear: 2007,
      heightCm: 182,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Eirik Granaas',
      position: 'LW',
      birthYear: 2010,
      heightCm: 178,
      preferredFoot: 'Destro',
    },
    {
      name: 'Tiago Silva',
      position: 'LDM',
      birthYear: 2007,
      heightCm: 180,
      preferredFoot: 'Destro',
    },
    {
      name: 'Bernardo Lima',
      position: 'RDM',
      birthYear: 2008,
      heightCm: 182,
      preferredFoot: 'Destro',
    },
    {
      name: 'João Abreu',
      position: 'LW',
      birthYear: 2008,
      heightCm: 168,
      preferredFoot: 'Destro',
    },
    {
      name: 'Gonçalo Oliveira',
      position: 'CDM',
      birthYear: 2008,
      heightCm: 170,
      preferredFoot: 'Destro',
    },
    {
      name: 'Duarte Cunha',
      position: 'RW',
      birthYear: 2008,
      heightCm: 175,
      preferredFoot: 'Destro',
    },
    {
      name: 'Eduardo Ferreira',
      position: 'ST',
      birthYear: 2008,
      heightCm: 185,
      preferredFoot: 'Destro',
    },
    {
      name: 'Cardoso Varela',
      position: 'RW',
      birthYear: 2008,
      heightCm: 177,
      preferredFoot: 'Destro',
    },
    {
      name: 'André Miranda',
      position: 'RW',
      birthYear: 2007,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Tcherno Jamanca',
      position: 'ST',
      birthYear: 2009,
      heightCm: 179,
      preferredFoot: 'Destro',
    },
    {
      name: 'Gabriel Ferreira De Carvalho',
      position: 'RW',
      birthYear: 2008,
      heightCm: 173,
      preferredFoot: 'Ambidestro',
    },
    {
      name: 'Mateus Mide',
      position: 'CAM',
      birthYear: 2008,
      heightCm: 176,
      preferredFoot: 'Destro',
    },
    {
      name: 'Francisco Ferreira',
      position: 'RB',
      birthYear: 2009,
      heightCm: 176,
      preferredFoot: 'Ambidestro',
    },
    {
      name: 'Martim Chelmik',
      position: 'CB',
      birthYear: 2008,
      heightCm: 184,
      preferredFoot: 'Destro',
    },
    {
      name: 'Domingos Muxito',
      position: 'LW',
      birthYear: 2009,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Gonçalo Ribeiro',
      position: 'GK',
      isGk: true,
      birthYear: 2006,
      preferredFoot: 'Destro',
    },
    {
      name: 'Marco Silva',
      position: 'RB',
      birthYear: 2008,
      heightCm: 192,
      preferredFoot: 'Destro',
    },
    {
      name: 'Filipe Sousa',
      position: 'CB',
      birthYear: 2007,
      heightCm: 186,
      preferredFoot: 'Destro',
    },
    {
      name: 'Yoan Pereira',
      position: 'LB',
      birthYear: 2008,
      heightCm: 175,
      preferredFoot: 'Sinistro',
    },
    {
      name: 'Rafael Magalhães',
      position: 'RB',
      birthYear: 2008,
      heightCm: 176,
      preferredFoot: 'Destro',
    },
    {
      name: 'Tomás Peixoto',
      position: 'LW',
      birthYear: 2008,
      heightCm: 170,
      preferredFoot: 'Destro',
    },
    {
      name: 'Rúben Sousa Barbosa',
      position: 'LW',
      birthYear: 2008,
      heightCm: 183,
      preferredFoot: 'Destro',
    },
    {
      name: 'Leonardo Manuel Fajardo Duarte',
      position: 'ST',
      birthYear: 2007,
      heightCm: 181,
      preferredFoot: 'Destro',
    },
  ];
  const vsPsv: PitchPlayer[] = [
    { number: 1, name: 'Nikolov', teamId: 'porto', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'Froholdt', teamId: 'porto', role: 'RB', top: '24%', left: '20%' },
    { number: 4, name: 'Teixeira', teamId: 'porto', role: 'RCB', top: '24%', left: '40%' },
    { number: 3, name: 'Gomes', teamId: 'porto', role: 'LCB', top: '24%', left: '60%' },
    { number: 5, name: 'Domingues', teamId: 'porto', role: 'LB', top: '24%', left: '80%' },
    { number: 7, name: 'Carvalho', teamId: 'porto', role: 'RW', top: '64%', left: '18%' },
    { number: 8, name: 'Lima', teamId: 'porto', role: 'RDM', top: '44%', left: '36%' },
    { number: 6, name: 'T. Silva', teamId: 'porto', role: 'LDM', top: '44%', left: '64%' },
    { number: 10, name: 'Mide', teamId: 'porto', role: 'CAM', top: '60%', left: '50%' },
    { number: 9, name: 'E. Ferreira', teamId: 'porto', role: 'ST', top: '80%', left: '50%' },
    { number: 11, name: 'D. Cunha', teamId: 'porto', role: 'LW', top: '64%', left: '82%' },
  ];
  const vsManCity: PitchPlayer[] = [
    { number: 1, name: 'Nikolov', teamId: 'porto', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'F. Ferreira', teamId: 'porto', role: 'RB', top: '24%', left: '20%' },
    { number: 4, name: 'Gomes', teamId: 'porto', role: 'RCB', top: '24%', left: '40%' },
    { number: 3, name: 'Chelmik', teamId: 'porto', role: 'LCB', top: '24%', left: '60%' },
    { number: 5, name: 'M. Cunha', teamId: 'porto', role: 'LB', top: '24%', left: '80%' },
    { number: 11, name: 'Granaas', teamId: 'porto', role: 'LW', top: '64%', left: '82%' },
    { number: 8, name: 'Lima', teamId: 'porto', role: 'RDM', top: '44%', left: '36%' },
    { number: 6, name: 'T. Silva', teamId: 'porto', role: 'LDM', top: '44%', left: '64%' },
    { number: 10, name: 'Mide', teamId: 'porto', role: 'CAM', top: '60%', left: '50%' },
    { number: 7, name: 'Varela', teamId: 'porto', role: 'RW', top: '64%', left: '18%' },
    { number: 9, name: 'E. Ferreira', teamId: 'porto', role: 'ST', top: '80%', left: '50%' },
  ];
  const vsBetis: PitchPlayer[] = [
    { number: 1, name: 'Ribeiro', teamId: 'porto', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 2, name: 'M. Silva', teamId: 'porto', role: 'RB', top: '24%', left: '20%' },
    { number: 3, name: 'F. Sousa', teamId: 'porto', role: 'RCB', top: '24%', left: '40%' },
    { number: 4, name: 'Chelmik', teamId: 'porto', role: 'LCB', top: '24%', left: '60%' },
    { number: 5, name: 'Pereira', teamId: 'porto', role: 'LB', top: '24%', left: '80%' },
    { number: 8, name: 'Lima', teamId: 'porto', role: 'RDM', top: '44%', left: '36%' },
    { number: 6, name: 'T. Silva', teamId: 'porto', role: 'LDM', top: '44%', left: '64%' },
    { number: 10, name: 'Mide', teamId: 'porto', role: 'CAM', top: '60%', left: '50%' },
    { number: 7, name: 'D. Cunha', teamId: 'porto', role: 'RW', top: '64%', left: '18%' },
    { number: 9, name: 'E. Ferreira', teamId: 'porto', role: 'ST', top: '80%', left: '50%' },
    { number: 11, name: 'Abreu', teamId: 'porto', role: 'LW', top: '64%', left: '82%' },
  ];
  porto.formationSystem = '1-4-2-3-1';
  porto.starters = vsPsv;
  porto.scoutedFormations = [
    {
      id: 'porto-vs-psv',
      label: { en: 'vs PSV (3–1)', it: 'vs PSV (3–1)' },
      system: '4-2-3-1',
      players: vsPsv,
      notes: {
        en: "UYL MD3, 20 Oct 2026, home, Porto 3–1 PSV (UEFA 2049845). UEFA 4-3-3: Carvalho (#7) RCM, Mide (#10) RW, D. Cunha (#11) LW. Goals: E. Ferreira 33', Mide 49', E. Ferreira 90+3'; PSV: Ostrander 72' (pen.). Shown here as a 4-2-3-1 by shirt number: Lima (#8) RDM, T. Silva (#6) LDM, Mide (#10) CAM, Carvalho (#7) RW, D. Cunha (#11) LW, E. Ferreira (#9) ST. Subs: Varela for Carvalho HT, Oliveira for Froholdt 61', Miranda for D. Cunha 72', Abreu for Mide 72', M. Cunha for Domingues 77'.",
        it: "UYL gior. 3, 20 ott 2026, casa, Porto 3–1 PSV (UEFA 2049845). 4-3-3 UEFA: Carvalho (#7) CC destro, Mide (#10) ala destra, D. Cunha (#11) ala sinistra. Gol: E. Ferreira 33', Mide 49', E. Ferreira 90+3'; PSV: Ostrander 72' (rig.). Qui riportato come 4-2-3-1 per numero di maglia: Lima (#8) mediano destro, T. Silva (#6) mediano sinistro, Mide (#10) trequartista, Carvalho (#7) ala destra, D. Cunha (#11) ala sinistra, E. Ferreira (#9) attaccante. Sub: Varela per Carvalho INT, Oliveira per Froholdt 61', Miranda per D. Cunha 72', Abreu per Mide 72', M. Cunha per Domingues 77'.",
      },
    },
    {
      id: 'porto-vs-man-city',
      label: { en: 'vs Man City (3–1)', it: 'vs Man City (3–1)' },
      system: '4-2-3-1',
      players: vsManCity,
      notes: {
        en: "UYL MD1, 8 Sep 2026, home, Porto 3–1 Manchester City (UEFA 2049807). UEFA 4-4-2: Granaas (#11) RM, Mide (#10) LM, Varela (#7) and E. Ferreira (#9) up front. Goals: T. Silva 17' (pen.), Mide 43', Jamanca 82'; City: Lamb 73'. Shown here as a 4-2-3-1 by shirt number: Lima (#8) RDM, T. Silva (#6) LDM, Mide (#10) CAM, Varela (#7) RW, Granaas (#11) LW, E. Ferreira (#9) ST. Subs: D. Cunha for Varela 61', Jamanca for E. Ferreira 68', Froholdt for F. Ferreira 68', Oliveira for Granaas 76', Muxito for Mide 76'.",
        it: "UYL gior. 1, 8 set 2026, casa, Porto 3–1 Manchester City (UEFA 2049807). 4-4-2 UEFA: Granaas (#11) esterno destro, Mide (#10) esterno sinistro, Varela (#7) ed E. Ferreira (#9) punte. Gol: T. Silva 17' (rig.), Mide 43', Jamanca 82'; City: Lamb 73'. Qui riportato come 4-2-3-1 per numero di maglia: Lima (#8) mediano destro, T. Silva (#6) mediano sinistro, Mide (#10) trequartista, Varela (#7) ala destra, Granaas (#11) ala sinistra, E. Ferreira (#9) attaccante. Sub: D. Cunha per Varela 61', Jamanca per E. Ferreira 68', Froholdt per F. Ferreira 68', Oliveira per Granaas 76', Muxito per Mide 76'.",
      },
    },
    {
      id: 'porto-vs-real-betis',
      label: { en: 'vs Real Betis (0–5, 2025/26)', it: 'vs Real Betis (0–5, 2025/26)' },
      system: '4-2-3-1',
      players: vsBetis,
      notes: {
        en: "UYL 2025/26, 10 Dec 2025, away, Real Betis 5–0 Porto (UEFA 2046518). UEFA 4-3-3: Mide (#10) LCM, D. Cunha (#7) RW, Abreu (#11) LW. Pereira sent off 45+2'. Betis: Marina 19', 34', De Sá 51', Cordón 70', Mora 90'. Shown here as a 4-2-3-1 by shirt number: Lima (#8) RDM, T. Silva (#6) LDM, Mide (#10) CAM, D. Cunha (#7) RW, Abreu (#11) LW, E. Ferreira (#9) ST. Subs: Domingues for E. Ferreira 45+4', Fajardo Duarte for Abreu HT, Peixoto for D. Cunha 57', Sousa Barbosa for Mide 57', Magalhães for M. Silva 71'.",
        it: "UYL 2025/26, 10 dic 2025, trasferta, Real Betis 5–0 Porto (UEFA 2046518). 4-3-3 UEFA: Mide (#10) CC sinistro, D. Cunha (#7) ala destra, Abreu (#11) ala sinistra. Pereira espulso 45+2'. Betis: Marina 19', 34', De Sá 51', Cordón 70', Mora 90'. Qui riportato come 4-2-3-1 per numero di maglia: Lima (#8) mediano destro, T. Silva (#6) mediano sinistro, Mide (#10) trequartista, D. Cunha (#7) ala destra, Abreu (#11) ala sinistra, E. Ferreira (#9) attaccante. Sub: Domingues per E. Ferreira 45+4', Fajardo Duarte per Abreu INT, Peixoto per D. Cunha 57', Sousa Barbosa per Mide 57', Magalhães per M. Silva 71'.",
      },
    },
  ];
  porto.squadDepth = {
    system: '1-4-2-3-1',
    note: {
      en: 'UYL: PSV (20 Oct 2026), Man City (8 Sep 2026), Real Betis (10 Dec 2025). Shown as a 4-2-3-1 by shirt number: #6 LDM, #8 RDM, #10 CAM, #7 RW, #11 LW, #9 ST (UEFA-reported shapes: 4-3-3, 4-4-2, 4-3-3).',
      it: 'UYL: PSV (20 ott 2026), Man City (8 set 2026), Real Betis (10 dic 2025). Riportato come 4-2-3-1 per numero di maglia: n. 6 mediano sinistro, n. 8 mediano destro, n. 10 trequartista, n. 7 ala destra, n. 11 ala sinistra, n. 9 attaccante (moduli UEFA: 4-3-3, 4-4-2, 4-3-3).',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', players: [{ name: 'Nikolov', starts: 2 }, { name: 'Ribeiro', starts: 1 }] },
      { role: 'RB', top: '28%', left: '14%', players: [{ name: 'F. Ferreira', starts: 1 }, { name: 'Froholdt', starts: 1 }, { name: 'M. Silva', starts: 1 }] },
      { role: 'RCB', top: '28%', left: '38%', players: [{ name: 'F. Sousa', starts: 1 }, { name: 'Gomes', starts: 1 }, { name: 'Teixeira', starts: 1 }] },
      { role: 'LCB', top: '28%', left: '62%', players: [{ name: 'Chelmik', starts: 2 }, { name: 'Gomes', starts: 1 }] },
      { role: 'LB', top: '28%', left: '86%', players: [{ name: 'Domingues', starts: 1 }, { name: 'M. Cunha', starts: 1 }, { name: 'Pereira', starts: 1 }] },
      { role: 'RDM', top: '48%', left: '36%', players: [{ name: 'Lima', starts: 3 }] },
      { role: 'LDM', top: '48%', left: '64%', players: [{ name: 'T. Silva', starts: 3 }] },
      { role: 'RW', top: '74%', left: '16%', players: [{ name: 'Carvalho', starts: 1 }, { name: 'D. Cunha', starts: 1 }, { name: 'Varela', starts: 1 }] },
      { role: 'CAM', top: '62%', left: '50%', players: [{ name: 'Mide', starts: 3 }] },
      { role: 'LW', top: '74%', left: '84%', players: [{ name: 'Abreu', starts: 1 }, { name: 'D. Cunha', starts: 1 }, { name: 'Granaas', starts: 1 }] },
      { role: 'ST', top: '84%', left: '50%', players: [{ name: 'E. Ferreira', starts: 3 }] },
    ],
  };
  porto.substitutes = [
    { name: 'Gonçalo Oliveira', position: 'CDM' },
    { name: 'Cardoso Varela', position: 'RW' },
    { name: 'Duarte Cunha', position: 'RW' },
    { name: 'Tcherno Jamanca', position: 'ST' },
    { name: 'Hjalte Froholdt', position: 'RB' },
    { name: 'Domingos Muxito', position: 'LW' },
    { name: 'André Miranda', position: 'RW' },
    { name: 'João Abreu', position: 'LW' },
    { name: 'Martim Cunha', position: 'LB' },
    { name: 'José Domingues', position: 'LB' },
    { name: 'Leonardo Manuel Fajardo Duarte', position: 'ST' },
    { name: 'Tomás Peixoto', position: 'LW' },
    { name: 'Rúben Sousa Barbosa', position: 'LW' },
    { name: 'Rafael Magalhães', position: 'RB' },
  ];
}

/**
 * Club Brugge U19 — UEFA Youth League 2026/27 (next UYL opponent). Real UEFA shirt numbers.
 * Sources: UEFA match sheets (lineups, coordinates, substitution events) for MD1–MD5; UEFA squad page (club numbers);
 * Transfermarkt Club Brugge UEFA U19 (positions, heights, feet). Squad numbers = club numbers used from MD2 on;
 * MD1 used 1–26 sheet numbers (Caes 16, Strouwen 24, Vandenberghe 12 only appear there).
 * Left/right read from UEFA pitch coordinates (higher x = team's left, matching Wins/Penka left-footed).
 */
const brugge = OPPONENTS.find((o) => o.id === 'club-brugge');
if (brugge) {
  const vsAstonVilla: PitchPlayer[] = [
    { number: 1, name: "Kestemont", teamId: 'club-brugge', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 4, name: "Fejokwu", teamId: 'club-brugge', role: 'RB', top: '24%', left: '20%' },
    { number: 5, name: "Haesaert", teamId: 'club-brugge', role: 'RCB', top: '24%', left: '40%' },
    { number: 2, name: "Verlinden", teamId: 'club-brugge', role: 'LCB', top: '24%', left: '60%' },
    { number: 3, name: "Wins", teamId: 'club-brugge', role: 'LB', top: '24%', left: '80%' },
    { number: 10, name: "Kurtal", teamId: 'club-brugge', role: 'RDM', top: '44%', left: '36%' },
    { number: 6, name: "Delorge", teamId: 'club-brugge', role: 'LDM', top: '44%', left: '64%' },
    { number: 7, name: "Koren", teamId: 'club-brugge', role: 'CAM', top: '60%', left: '50%' },
    { number: 11, name: "Ossohou", teamId: 'club-brugge', role: 'RW', top: '64%', left: '18%' },
    { number: 16, name: "Caes", teamId: 'club-brugge', role: 'LW', top: '64%', left: '82%' },
    { number: 9, name: "Soria", teamId: 'club-brugge', role: 'ST', top: '80%', left: '50%' },
  ];
  const vsInter: PitchPlayer[] = [
    { number: 91, name: "Kestemont", teamId: 'club-brugge', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 93, name: "Verlinden", teamId: 'club-brugge', role: 'RCB', top: '24%', left: '28%' },
    { number: 54, name: "Coulibaly", teamId: 'club-brugge', role: 'CB', top: '22%', left: '50%' },
    { number: 98, name: "Wins", teamId: 'club-brugge', role: 'LCB', top: '24%', left: '72%' },
    { number: 95, name: "Elbay", teamId: 'club-brugge', role: 'RWB', top: '46%', left: '10%' },
    { number: 48, name: "Billiet", teamId: 'club-brugge', role: 'RCM', top: '46%', left: '38%' },
    { number: 76, name: "Delorge", teamId: 'club-brugge', role: 'LCM', top: '46%', left: '62%' },
    { number: 78, name: "Kamara", teamId: 'club-brugge', role: 'LWB', top: '46%', left: '90%' },
    { number: 85, name: "Koren", teamId: 'club-brugge', role: 'CAM', top: '62%', left: '50%' },
    { number: 87, name: "Ossohou", teamId: 'club-brugge', role: 'RST', top: '80%', left: '38%' },
    { number: 99, name: "Angulo", teamId: 'club-brugge', role: 'LST', top: '80%', left: '62%' },
  ];
  const vsLens: PitchPlayer[] = [
    { number: 61, name: "Ostoici", teamId: 'club-brugge', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 95, name: "Elbay", teamId: 'club-brugge', role: 'RB', top: '24%', left: '20%' },
    { number: 74, name: "Haesaert", teamId: 'club-brugge', role: 'RCB', top: '24%', left: '40%' },
    { number: 54, name: "Coulibaly", teamId: 'club-brugge', role: 'LCB', top: '24%', left: '60%' },
    { number: 98, name: "Wins", teamId: 'club-brugge', role: 'LB', top: '24%', left: '80%' },
    { number: 48, name: "Billiet", teamId: 'club-brugge', role: 'RDM', top: '44%', left: '36%' },
    { number: 86, name: "Okon", teamId: 'club-brugge', role: 'LDM', top: '44%', left: '64%' },
    { number: 72, name: "Da Silva", teamId: 'club-brugge', role: 'CAM', top: '60%', left: '50%' },
    { number: 87, name: "Ossohou", teamId: 'club-brugge', role: 'RW', top: '64%', left: '18%' },
    { number: 27, name: "Mike", teamId: 'club-brugge', role: 'LW', top: '64%', left: '82%' },
    { number: 84, name: "Soria", teamId: 'club-brugge', role: 'ST', top: '80%', left: '50%' },
  ];
  const vsPsv: PitchPlayer[] = [
    { number: 61, name: "Ostoici", teamId: 'club-brugge', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 60, name: "Fejokwu", teamId: 'club-brugge', role: 'RCB', top: '24%', left: '28%' },
    { number: 93, name: "Verlinden", teamId: 'club-brugge', role: 'CB', top: '22%', left: '50%' },
    { number: 98, name: "Wins", teamId: 'club-brugge', role: 'LCB', top: '24%', left: '72%' },
    { number: 72, name: "Da Silva", teamId: 'club-brugge', role: 'RWB', top: '46%', left: '10%' },
    { number: 68, name: "Kurtal", teamId: 'club-brugge', role: 'RCM', top: '46%', left: '38%' },
    { number: 76, name: "Delorge", teamId: 'club-brugge', role: 'LCM', top: '46%', left: '62%' },
    { number: 42, name: "Penka", teamId: 'club-brugge', role: 'LWB', top: '46%', left: '90%' },
    { number: 87, name: "Ossohou", teamId: 'club-brugge', role: 'RW', top: '70%', left: '20%' },
    { number: 84, name: "Soria", teamId: 'club-brugge', role: 'ST', top: '80%', left: '50%' },
    { number: 27, name: "Mike", teamId: 'club-brugge', role: 'LW', top: '70%', left: '80%' },
  ];
  const vsLiverpool: PitchPlayer[] = [
    { number: 91, name: "Kestemont", teamId: 'club-brugge', role: 'GK', isGk: true, top: '8%', left: '50%' },
    { number: 95, name: "Elbay", teamId: 'club-brugge', role: 'RB', top: '24%', left: '20%' },
    { number: 93, name: "Verlinden", teamId: 'club-brugge', role: 'RCB', top: '24%', left: '40%' },
    { number: 54, name: "Coulibaly", teamId: 'club-brugge', role: 'LCB', top: '24%', left: '60%' },
    { number: 42, name: "Penka", teamId: 'club-brugge', role: 'LB', top: '24%', left: '80%' },
    { number: 48, name: "Billiet", teamId: 'club-brugge', role: 'RDM', top: '44%', left: '36%' },
    { number: 76, name: "Delorge", teamId: 'club-brugge', role: 'LDM', top: '44%', left: '64%' },
    { number: 85, name: "Koren", teamId: 'club-brugge', role: 'CAM', top: '60%', left: '50%' },
    { number: 87, name: "Ossohou", teamId: 'club-brugge', role: 'RW', top: '64%', left: '18%' },
    { number: 27, name: "Mike", teamId: 'club-brugge', role: 'LW', top: '64%', left: '82%' },
    { number: 89, name: "Van Britsom", teamId: 'club-brugge', role: 'ST', top: '80%', left: '50%' },
  ];
  brugge.formationSystem = '1-4-2-3-1';
  brugge.starters = vsLiverpool;
  brugge.scoutedFormations = [
    {
      id: "brugge-vs-liverpool",
      label: { en: "vs Liverpool (4–3)", it: "vs Liverpool (4–3)" },
      system: "4-2-3-1",
      players: vsLiverpool,
      notes: {
        en: "UYL MD5, 25 Nov 2026, home, Club Brugge 4–3 Liverpool (UEFA 2049890). 4-2-3-1 from UEFA lineup coordinates: GK Kestemont #91; RB Elbay #95; RCB Verlinden #93; LCB Coulibaly #54; LB Penka #42; RDM Billiet #48; LDM Delorge #76; CAM Koren #85; RW Ossohou #87; LW Mike #27; ST Van Britsom #89. Subs: Maleko Mayeye for Mike 46′, Da Silva for Ossohou 65′, Fejokwu for Coulibaly 65′, Callens for Koren 75′, Kurtal for Delorge 84′.",
        it: "gior. 5, 25 nov 2026, casa, Club Brugge 4–3 Liverpool (UEFA 2049890). 4-2-3-1 dalle coordinate UEFA: GK Kestemont #91; RB Elbay #95; RCB Verlinden #93; LCB Coulibaly #54; LB Penka #42; RDM Billiet #48; LDM Delorge #76; CAM Koren #85; RW Ossohou #87; LW Mike #27; ST Van Britsom #89. Sub: Maleko Mayeye per Mike 46′, Da Silva per Ossohou 65′, Fejokwu per Coulibaly 65′, Callens per Koren 75′, Kurtal per Delorge 84′.",
      },
    },
    {
      id: "brugge-vs-psv",
      label: { en: "vs PSV (2–3)", it: "vs PSV (2–3)" },
      system: "3-4-3",
      players: vsPsv,
      notes: {
        en: "UYL MD4, 4 Nov 2026, away, PSV 3–2 Club Brugge (UEFA 2049870). 3-4-3 from UEFA lineup coordinates: GK Ostoici #61; RCB Fejokwu #60; CB Verlinden #93; LCB Wins #98; RWB Da Silva #72; RCM Kurtal #68; LCM Delorge #76; LWB Penka #42; RW Ossohou #87; ST Soria #84; LW Mike #27. Subs: Amengai for Mike 46′, Elbay for Fejokwu 46′, Kamara for Da Silva 61′, Mbambi for Soria 61′, Callens for Ossohou 89′.",
        it: "gior. 4, 4 nov 2026, trasferta, PSV 3–2 Club Brugge (UEFA 2049870). 3-4-3 dalle coordinate UEFA: GK Ostoici #61; RCB Fejokwu #60; CB Verlinden #93; LCB Wins #98; RWB Da Silva #72; RCM Kurtal #68; LCM Delorge #76; LWB Penka #42; RW Ossohou #87; ST Soria #84; LW Mike #27. Sub: Amengai per Mike 46′, Elbay per Fejokwu 46′, Kamara per Da Silva 61′, Mbambi per Soria 61′, Callens per Ossohou 89′.",
      },
    },
    {
      id: "brugge-vs-lens",
      label: { en: "vs Lens (4–2)", it: "vs Lens (4–2)" },
      system: "4-2-3-1",
      players: vsLens,
      notes: {
        en: "UYL MD3, 21 Oct 2026, home, Club Brugge 4–2 Lens (UEFA 2049855). 4-2-3-1 from UEFA lineup coordinates: GK Ostoici #61; RB Elbay #95; RCB Haesaert #74; LCB Coulibaly #54; LB Wins #98; RDM Billiet #48; LDM Okon #86; CAM Da Silva #72; RW Ossohou #87; LW Mike #27; ST Soria #84. Subs: Kurtal for Okon 62′, Amengai for Billiet 63′, Kamara for Ossohou 73′, Van Britsom for Soria 73′, Knouzi for Mike 79′.",
        it: "gior. 3, 21 ott 2026, casa, Club Brugge 4–2 Lens (UEFA 2049855). 4-2-3-1 dalle coordinate UEFA: GK Ostoici #61; RB Elbay #95; RCB Haesaert #74; LCB Coulibaly #54; LB Wins #98; RDM Billiet #48; LDM Okon #86; CAM Da Silva #72; RW Ossohou #87; LW Mike #27; ST Soria #84. Sub: Kurtal per Okon 62′, Amengai per Billiet 63′, Kamara per Ossohou 73′, Van Britsom per Soria 73′, Knouzi per Mike 79′.",
      },
    },
    {
      id: "brugge-vs-inter",
      label: { en: "vs Inter (1–1)", it: "vs Inter (1–1)" },
      system: "3-4-1-2",
      players: vsInter,
      notes: {
        en: "UYL MD2, 13 Oct 2026, away, Inter 1–1 Club Brugge (UEFA 2049823). 3-4-1-2 from UEFA lineup coordinates: GK Kestemont #91; RCB Verlinden #93; CB Coulibaly #54; LCB Wins #98; RWB Elbay #95; RCM Billiet #48; LCM Delorge #76; LWB Kamara #78; CAM Koren #85; RST Ossohou #87; LST Angulo #99. Subs: Amengai for Billiet 57′, Soria for Angulo 57′, Kurtal for Kamara 77′, Da Silva for Delorge 77′.",
        it: "gior. 2, 13 ott 2026, trasferta, Inter 1–1 Club Brugge (UEFA 2049823). 3-4-1-2 dalle coordinate UEFA: GK Kestemont #91; RCB Verlinden #93; CB Coulibaly #54; LCB Wins #98; RWB Elbay #95; RCM Billiet #48; LCM Delorge #76; LWB Kamara #78; CAM Koren #85; RST Ossohou #87; LST Angulo #99. Sub: Amengai per Billiet 57′, Soria per Angulo 57′, Kurtal per Kamara 77′, Da Silva per Delorge 77′.",
      },
    },
    {
      id: "brugge-vs-aston-villa",
      label: { en: "vs Aston Villa (5–3)", it: "vs Aston Villa (5–3)" },
      system: "4-2-3-1",
      players: vsAstonVilla,
      notes: {
        en: "UYL MD1, 8 Sep 2026, home, Club Brugge 5–3 Aston Villa (UEFA 2049808). 4-2-3-1 from UEFA lineup coordinates: GK Kestemont #1; RB Fejokwu #4; RCB Haesaert #5; LCB Verlinden #2; LB Wins #3; RDM Kurtal #10; LDM Delorge #6; CAM Koren #7; RW Ossohou #11; LW Caes #16; ST Soria #9. Subs: Strouwen for Fejokwu 63′, Mbambi for Soria 63′, Knouzi for Caes 73′, Callens for Ossohou 73′, Billiet for Delorge 79′.",
        it: "gior. 1, 8 set 2026, casa, Club Brugge 5–3 Aston Villa (UEFA 2049808). 4-2-3-1 dalle coordinate UEFA: GK Kestemont #1; RB Fejokwu #4; RCB Haesaert #5; LCB Verlinden #2; LB Wins #3; RDM Kurtal #10; LDM Delorge #6; CAM Koren #7; RW Ossohou #11; LW Caes #16; ST Soria #9. Sub: Strouwen per Fejokwu 63′, Mbambi per Soria 63′, Knouzi per Caes 73′, Callens per Ossohou 73′, Billiet per Delorge 79′.",
      },
    },
  ];
  brugge.squadDepth = {
    system: '1-4-2-3-1',
    note: {
      en: 'UYL MD1–MD5, all five games read as a 4-2-3-1 (home: Aston Villa 8/9, Lens 21/10, Liverpool 25/11; away: Inter 13/10, PSV 4/11). UEFA listed Inter as a 3-4-1-2 and PSV as a 3-4-3, but Brugge are read as playing a back four there too: the away line-ups are mapped to 4-2-3-1 slots from UEFA lineup coordinates and each player’s usual role in the home games. Real club numbers shown. Order = most starts in that slot.',
      it: 'UYL gior. 1–5, tutte e cinque le partite lette come 4-2-3-1 (in casa: Aston Villa 8/9, Lens 21/10, Liverpool 25/11; in trasferta: Inter 13/10, PSV 4/11). L’UEFA indica l’Inter come 3-4-1-2 e il PSV come 3-4-3, ma il Brugge è letto con la difesa a quattro anche lì: gli XI in trasferta sono assegnati agli slot del 4-2-3-1 dalle coordinate UEFA e dal ruolo abituale di ogni giocatore nelle gare in casa. Numeri di maglia reali del club. Ordine = più titolari in quel ruolo.',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', players: [{ name: "Kestemont", starts: 3 }, { name: "Ostoici", starts: 2 }] },
      { role: 'RB', top: '28%', left: '14%', players: [{ name: "Elbay", starts: 3 }, { name: "Fejokwu", starts: 2 }] },
      { role: 'RCB', top: '28%', left: '38%', players: [{ name: "Verlinden", starts: 3 }, { name: "Haesaert", starts: 2 }] },
      { role: 'LCB', top: '28%', left: '62%', players: [{ name: "Coulibaly", starts: 3 }, { name: "Wins", starts: 1 }, { name: "Verlinden", starts: 1 }] },
      { role: 'LB', top: '28%', left: '86%', players: [{ name: "Wins", starts: 3 }, { name: "Penka", starts: 2 }] },
      { role: 'RDM', top: '48%', left: '36%', players: [{ name: "Billiet", starts: 3 }, { name: "Kurtal", starts: 2 }] },
      { role: 'LDM', top: '48%', left: '64%', players: [{ name: "Delorge", starts: 4 }, { name: "Okon", starts: 1 }] },
      { role: 'RW', top: '74%', left: '16%', players: [{ name: "Ossohou", starts: 5 }] },
      { role: 'CAM', top: '62%', left: '50%', players: [{ name: "Koren", starts: 3 }, { name: "Da Silva", starts: 2 }] },
      { role: 'LW', top: '74%', left: '84%', players: [{ name: "Mike", starts: 3 }, { name: "Kamara", starts: 1 }, { name: "Caes", starts: 1 }] },
      { role: 'ST', top: '84%', left: '50%', players: [{ name: "Soria", starts: 3 }, { name: "Van Britsom", starts: 1 }, { name: "Angulo", starts: 1 }] },
    ],
  };
  brugge.squad = [
    { number: 91, name: "Thibeau Kestemont", position: 'GK', isGk: true, birthYear: 2008, heightCm: 189, preferredFoot: 'Destro' },
    { number: 61, name: "Stefan Ostoici", position: 'GK', isGk: true, birthYear: 2009 },
    { number: 12, name: "Xander Vandenberghe", position: 'GK', isGk: true, birthYear: 2009 },
    { number: 54, name: "Samba Coulibaly", position: 'CB', birthYear: 2008, heightCm: 185 },
    { number: 93, name: "Wout Verlinden", position: 'LCB', birthYear: 2007, preferredFoot: 'Destro' },
    { number: 98, name: "Axl Wins", position: 'LB', birthYear: 2008, heightCm: 185, preferredFoot: 'Sinistro' },
    { number: 42, name: "Godfried Penka", position: 'LB', birthYear: 2010, preferredFoot: 'Sinistro' },
    { number: 60, name: "Emmanuel Fejokwu", position: 'RB', birthYear: 2010 },
    { number: 74, name: "Mateo Haesaert", position: 'RCB', birthYear: 2009 },
    { number: 75, name: "Dahrel Tchitchi", position: 'LCB', birthYear: 2008, heightCm: 193, preferredFoot: 'Sinistro' },
    { number: 24, name: "Léni Strouwen", position: 'CB', birthYear: 2009, heightCm: 186 },
    { number: 95, name: "Mohamed Galal Elbay", position: 'RB', birthYear: 2008 },
    { number: 86, name: "Gianluca Okon-Engstler", position: 'CDM', birthYear: 2009, heightCm: 190, preferredFoot: 'Destro' },
    { number: 68, name: "Utku Kurtal", position: 'CDM', birthYear: 2008 },
    { number: 76, name: "Lucas Delorge", position: 'CDM', birthYear: 2007 },
    { number: 48, name: "Jonah Billiet", position: 'CDM', birthYear: 2010 },
    { number: 97, name: "Naim Amengai", position: 'CM', birthYear: 2008, heightCm: 180, preferredFoot: 'Destro' },
    { number: 47, name: "Stan Troch", position: 'CM', birthYear: 2009 },
    { number: 85, name: "Tian Nai Koren", position: 'CAM', birthYear: 2009, preferredFoot: 'Destro' },
    { number: 72, name: "Jessi Da Silva", position: 'CAM', birthYear: 2008, heightCm: 177, preferredFoot: 'Destro' },
    { number: 94, name: "Emiel Callens", position: 'CAM', birthYear: 2008 },
    { number: 27, name: "Wisdom Mike", position: 'LW', birthYear: 2008, heightCm: 176, preferredFoot: 'Destro' },
    { number: 16, name: "Jippe Caes", position: 'LW', birthYear: 2009 },
    { number: 78, name: "Al-Hassan Kamara", position: 'RW', birthYear: 2009, heightCm: 180, preferredFoot: 'Destro' },
    { number: 87, name: "Clever Ossohou", position: 'RW', birthYear: 2010, preferredFoot: 'Destro' },
    { number: 49, name: "Mohamed Knouzi", position: 'RW', birthYear: 2011 },
    { number: 89, name: "Jakke Van Britsom", position: 'ST', birthYear: 2007, heightCm: 185, preferredFoot: 'Destro' },
    { number: 84, name: "Matteo Soria", position: 'ST', birthYear: 2010, heightCm: 185 },
    { number: 99, name: "Kevin Angulo", position: 'ST', birthYear: 2008, heightCm: 187 },
    { number: 59, name: "Jeoffrey Mbambi", position: 'ST', birthYear: 2011, heightCm: 186, preferredFoot: 'Destro' },
    { number: 37, name: "Djestone Maleko Mayeye", position: 'ST', birthYear: 2010 },
  ];
}

/**
 * Spezia Primavera 2 — 4-3-3 with a single holding midfielder.
 * Shirt → role (starters 1–11): 1 GK; 2 RB, 5 LCB, 6 RCB, 3 LB; 4 CDM, 8 RCM, 10 LCM; 7 RW, 9 ST, 11 LW.
 * Sources: Ascoli–Spezia distinta (MD1) · Spezia–Palermo distinta (MD2) · Pisa–Spezia distinta (MD3) · Spezia–Monopoli TM screenshots + spezia1906 tabellino (MD4) · Spezia–Latina distinta (MD5).
 */
const spezia = OPPONENTS.find((o) => o.id === 'spezia');
if (spezia) {
  // Francesco's set-piece notes (5 corners, 3 Longhi free kicks).
  spezia.setPieces = {
    corners: {
      left: {
        arrows: [
          { x1: 12, y1: 8, x2: 205, y2: 22 },
          { x1: 12, y1: 8, x2: 212, y2: 26 },
          { x1: 12, y1: 8, x2: 200, y2: 20 },
        ],
        note: 'Maggiore (right foot) ×2 · Del Sante (left foot) ×1',
        orderedNotesTitle: 'Delivery:',
        orderedNotes: ['4 of 5 to the far post, 1 into the box'],
      },
      right: {
        arrows: [
          { x1: 308, y1: 8, x2: 110, y2: 22 },
          { x1: 308, y1: 8, x2: 160, y2: 45 },
        ],
        note: 'Del Sante (left foot) ×2',
        orderedNotesTitle: 'Delivery:',
        orderedNotes: ['4 of 5 to the far post, 1 into the box'],
      },
      takers: [
        { player: 'Del Sante', foot: 'Left', total: 3, fromLeft: 1, fromRight: 2 },
        { player: 'Maggiore', foot: 'Right', total: 2, fromLeft: 2, fromRight: 0 },
      ],
    },
    freeKicks: {
      left: {
        arrows: [{ x1: 30, y1: 150, x2: 205, y2: 22, n: 1 }],
        orderedNotesTitle: 'Left side:',
        orderedNotes: ['Del Sante (left foot), deep left, to the far post'],
      },
      right: {
        arrows: [
          { x1: 292, y1: 140, x2: 118, y2: 20, n: 1 },
          { x1: 278, y1: 104, x2: 124, y2: 26, n: 2 },
          { x1: 245, y1: 112, x2: 175, y2: 94, n: 3 },
        ],
        orderedNotesTitle: 'Right side, in order (yellow numbers on the pitch):',
        orderedNotes: [
          'Longhi (right foot), deep right at about 30 yards, to the far post',
          'Longhi (right foot), taken short, to the far post',
          'Longhi (right foot), taken near the edge of the box, finishing at the D (penalty arc). Poorly taken.',
        ],
      },
      takers: [
        { player: 'Longhi', foot: 'Right', total: 3, fromLeft: 0, fromRight: 3 },
        { player: 'Del Sante', foot: 'Left', total: 1, fromLeft: 1, fromRight: 0 },
      ],
    },
  };
  const spezia433 = (names: {
    gk: string;
    rb: string;
    rcb: string;
    lcb: string;
    lb: string;
    cdm: string;
    rcm: string;
    lcm: string;
    rw: string;
    st: string;
    lw: string;
  }): PitchPlayer[] => [
    { number: 1, name: names.gk, role: 'GK', teamId: 'spezia', isGk: true, top: '8%', left: '50%' },
    { number: 2, name: names.rb, role: 'RB', teamId: 'spezia', top: '22%', left: '18%' },
    { number: 6, name: names.rcb, role: 'RCB', teamId: 'spezia', top: '20%', left: '38%' },
    { number: 5, name: names.lcb, role: 'LCB', teamId: 'spezia', top: '20%', left: '62%' },
    { number: 3, name: names.lb, role: 'LB', teamId: 'spezia', top: '22%', left: '82%' },
    { number: 4, name: names.cdm, role: 'CDM', teamId: 'spezia', top: '38%', left: '50%' },
    { number: 8, name: names.rcm, role: 'RCM', teamId: 'spezia', top: '50%', left: '32%' },
    { number: 10, name: names.lcm, role: 'LCM', teamId: 'spezia', top: '50%', left: '68%' },
    { number: 7, name: names.rw, role: 'RW', teamId: 'spezia', top: '68%', left: '18%' },
    { number: 9, name: names.st, role: 'ST', teamId: 'spezia', top: '78%', left: '50%' },
    { number: 11, name: names.lw, role: 'LW', teamId: 'spezia', top: '68%', left: '82%' },
  ];

  const vsAscoli = spezia433({
    gk: 'Doretti',
    rb: 'Mazzanti',
    lcb: 'Francini',
    rcb: 'Gafuri',
    lb: 'Michelotti',
    cdm: 'Longhi',
    rcm: 'Vannucci',
    lcm: 'Carbone',
    rw: "D'Ambrosio",
    st: 'Camara',
    lw: 'Trentinella',
  });

  const vsPalermo = spezia433({
    gk: 'Doretti',
    rb: 'Mazzanti',
    lcb: 'Francini',
    rcb: 'Gafuri',
    lb: 'Michelotti',
    cdm: 'Longhi',
    rcm: 'Ghetti',
    lcm: 'Carbone',
    rw: 'Cassano',
    st: 'Camara',
    lw: 'Trentinella',
  });

  const vsPisa = spezia433({
    gk: 'Doretti',
    rb: 'Mazzanti',
    lcb: 'Vignali',
    rcb: 'Gafuri',
    lb: 'Michelotti',
    cdm: 'Vannucci',
    rcm: 'Berti',
    lcm: 'Carbone',
    rw: 'Cassano',
    st: 'Trentinella',
    lw: 'Maggiore',
  });

  const vsLatina = spezia433({
    gk: 'Guidi',
    rb: 'Mazzanti',
    lcb: 'Vignali',
    rcb: 'Francini',
    lb: 'Michelotti',
    cdm: 'Vannucci',
    rcm: 'Berti',
    lcm: 'Sartori',
    rw: 'Cassano',
    st: 'Trentinella',
    lw: 'Del Sante',
  });

  const vsMonopoli = spezia433({
    gk: 'Guidi',
    rb: 'Mazzanti',
    lcb: 'Vignali',
    rcb: 'Gafuri',
    lb: 'Ghetti',
    cdm: 'Longhi',
    rcm: 'Berti',
    lcm: 'Carbone',
    rw: 'Cassano',
    st: 'Camara',
    lw: 'Del Sante',
  });

  /** Coppa XI by shirt onto 5-3-2: 1 GK, 2 RWB, 5 RCB, 6 CB, 4 LCB, 3 LWB, 8 RCM, 7 CM, 10 LCM, 9 RS, 11 LS. */
  const vsNapoliCoppa = placeholder532('spezia').map((p) => ({ ...p, name: ['Guidi', 'Michelotti', 'Ghetti', "D'Auria", 'Vignali', 'Corallo', "D'Ambrosio", 'Di Emidio', 'Camara', 'Sartori', 'Trocino'][p.number - 1] }));

  const vsNapoli = spezia433({
    gk: 'Azzoni',
    rb: 'Mazzanti',
    lcb: 'Vignali',
    rcb: 'Francini',
    lb: 'Del Sante',
    cdm: 'Longhi',
    rcm: 'Vannucci',
    lcm: 'Carbone',
    rw: "D'Ambrosio",
    st: 'Trentinella',
    lw: 'Maggiore',
  });

  spezia.formationSystem = '1-4-3-3';
  spezia.alternateFormationSystems = ['1-5-3-2'];
  spezia.starters = vsNapoliCoppa;
  spezia.scoutedFormations = [
    {
      id: 'spezia-vs-napoli-coppa',
      label: { en: 'Starting XI vs Napoli (28 Oct, Coppa Italia)', it: 'Formazione iniziale vs Napoli (28 ott, Coppa Italia)' },
      system: '5-3-2',
      players: vsNapoliCoppa,
      notes: {
        en: 'Coppa Italia Primavera First Round, 28 Oct 2026, 15:00, Stadio G. Piccolo, Cercola (official team sheet). Guidi (VK) in goal; Vignali (K) at RCB. Mapped by shirt onto 5-3-2: 2 RWB, 5 RCB, 6 CB, 4 LCB, 3 LWB, 8 RCM, 7 CM, 10 LCM, 9 RS, 11 LS. Bench: Azzoni, Bertolone, Gafuri, Francini, Liguori, Del Sante, Enriquez Gonzalez, Bellacci, Ceccarelli. Coach Lupoli. No subs yet.',
        it: "Coppa Italia Primavera primo turno, 28 ott 2026, ore 15:00, Stadio G. Piccolo, Cercola (distinta ufficiale). Guidi (VK) in porta; Vignali (K) centrale destro. Mappata per numero sul 5-3-2: 2 esterno destro, 5 centrale destro, 6 centrale, 4 centrale sinistro, 3 esterno sinistro, 8 CC destro, 7 CC, 10 CC sinistro, 9 punta destra, 11 punta sinistra. Panchina: Azzoni, Bertolone, Gafuri, Francini, Liguori, Del Sante, Enriquez Gonzalez, Bellacci, Ceccarelli. Allenatore Lupoli. Nessun cambio finora.",
      },
    },
    {
      id: 'spezia-vs-napoli',
      label: { en: 'Starting XI vs Napoli (24 Oct, 3–1)', it: 'Formazione iniziale vs Napoli (24 ott, 3–1)' },
      system: '4-3-3',
      players: vsNapoli,
      notes: {
        en: "Primavera 2 MD6, 24 Oct 2026, Napoli 3–1 Spezia (our match). Azzoni in goal; Del Sante (#3) at LB, Vannucci (#8) RCM, Carbone (#10) LCM, Maggiore (#11) LW. Goal: Longhi 72'. Subs: Ghetti for Maggiore 51', D'Auria for D'Ambrosio 69', Sartori for Carbone 69', Camara for Vannucci 80' (switch to 4-4-2 at 80'). Reference XI for the Coppa Italia tie (28 Oct).",
        it: "Primavera 2 gior. 6, 24 ott 2026, Napoli 3–1 Spezia (nostra partita). Azzoni in porta; Del Sante (#3) terzino sinistro, Vannucci (#8) CC destro, Carbone (#10) CC sinistro, Maggiore (#11) ala sinistra. Gol: Longhi 72'. Sub: Ghetti per Maggiore 51', D'Auria per D'Ambrosio 69', Sartori per Carbone 69', Camara per Vannucci 80' (passaggio al 4-4-2 all'80'). XI di riferimento per la Coppa Italia (28 ott).",
      },
    },
    {
      id: 'spezia-vs-ascoli',
      label: { en: 'vs Ascoli (1–1)', it: 'vs Ascoli (1–1)' },
      system: '4-3-3',
      players: vsAscoli,
      notes: {
        en: "Primavera 2 MD1, 5 Sep 2026, away (distinta). Vannucci (C) at RCM, Longhi at CDM. Goal: Ghetti 84'. Subs: Ghetti for D'Ambrosio 52', Ceccarelli for Camara 63', Berti for Longhi 63', D'Auria for Vannucci 77'.",
        it: "Primavera 2 gior. 1, 5 set 2026, trasferta (distinta). Vannucci (C) CC destro, Longhi play. Gol: Ghetti 84'. Sub: Ghetti per D'Ambrosio 52', Ceccarelli per Camara 63', Berti per Longhi 63', D'Auria per Vannucci 77'.",
      },
    },
    {
      id: 'spezia-vs-palermo',
      label: { en: 'vs Palermo (2–3)', it: 'vs Palermo (2–3)' },
      system: '4-3-3',
      players: vsPalermo,
      notes: {
        en: "Primavera 2 MD2, 12 Sep 2026, home at Ferdeghini (distinta). HT 1–2. Cassano (C); Ghetti (#8) at RCM, Francini (#5) at LCB. Goals: Trentinella 4', 79'. Palermo: #10 14', #3 (marked A) 35', #9 54'. Subs: Vannucci for Ghetti HT, Sartori for Longhi 60', Vignali for Francini 60', Ceccarelli for Camara 68', Maggiore for Carbone 68'.",
        it: "Primavera 2 gior. 2, 12 set 2026, casa al Ferdeghini (distinta). Primo tempo 1–2. Cassano (C); Ghetti (#8) CC destro, Francini (#5) centrale sinistro. Gol: Trentinella 4'pt, 34'st. Palermo: #10 14'pt, #3 (A) 35'pt, #9 9'st. Sub: Vannucci per Ghetti INT, Sartori per Longhi 15'st, Vignali per Francini 15'st, Ceccarelli per Camara 23'st, Maggiore per Carbone 23'st.",
      },
    },
    {
      id: 'spezia-vs-pisa',
      label: { en: 'vs Pisa (3–0)', it: 'vs Pisa (3–0)' },
      system: '4-3-3',
      players: vsPisa,
      notes: {
        en: "Primavera 2 MD3, 19 Sep 2026, away at Peccioli (distinta). Vignali (C). Goals: Michelotti 9', Maggiore 25', Vannucci 76'. Subs: Ghetti for Mazzanti HT, Longhi for Berti 57', Camara for Trentinella 61', Sartori for Carbone 61', Di Emidio for Vannucci 81'.",
        it: "Primavera 2 gior. 3, 19 set 2026, trasferta a Peccioli (distinta). Vignali (C). Gol: Michelotti 9', Maggiore 25', Vannucci 76'. Sub: Ghetti per Mazzanti INT, Longhi per Berti 57', Camara per Trentinella 61', Sartori per Carbone 61', Di Emidio per Vannucci 81'.",
      },
    },
    {
      id: 'spezia-vs-monopoli',
      label: { en: 'vs Monopoli (0–2)', it: 'vs Monopoli (0–2)' },
      system: '4-3-3',
      players: vsMonopoli,
      notes: {
        en: "Primavera 2 MD4, 10 Oct 2026, home at Ferdeghini (TM line-up screenshots + spezia1906 tabellino). Mapped by shirt onto 4-3-3 (TM labels 4-3-1-2). Ghetti (#3) at LB. Monopoli goals: Illuzzi 12', Bottalico 90+2'. Subs: Trentinella for Cassano 46', Maggiore for Camara 46', Vannucci for Longhi 46', Sartori for Berti 65', D'Ambrosio for Carbone 83'.",
        it: "Primavera 2 gior. 4, 10 ott 2026, casa al Ferdeghini (screenshot formazioni TM + tabellino spezia1906). Mappata per numero sul 4-3-3 (TM indica 4-3-1-2). Ghetti (#3) terzino sinistro. Gol Monopoli: Illuzzi 12', Bottalico 90+2'. Sub: Trentinella per Cassano 46', Maggiore per Camara 46', Vannucci per Longhi 46', Sartori per Berti 65', D'Ambrosio per Carbone 83'.",
      },
    },
    {
      id: 'spezia-vs-latina',
      label: { en: 'vs Latina (1–5)', it: 'vs Latina (1–5)' },
      system: '4-3-3',
      players: vsLatina,
      notes: {
        en: "Primavera 2 MD5, 17 Oct 2026, home (distinta). HT 1–3. Guidi in goal; Vignali (C). Goal: Trentinella 9'. Subs: Di Emidio for Berti HT, Trocino for Del Sante 64', Camara for Sartori 71', Corallo for Francini 80'. Most recent scouted XI.",
        it: "Primavera 2 gior. 5, 17 ott 2026, casa (distinta). Primo tempo 1–3. Guidi in porta; Vignali (C). Gol: Trentinella 9'. Sub: Di Emidio per Berti INT, Trocino per Del Sante 19'st, Camara per Sartori 26'st, Corallo per Francini 35'st. XI scoutata più recente.",
      },
    },
  ];
  /** Depth = scouted XIs mapped by shirt number onto 4-3-3 (single CDM). */
  spezia.squadDepth = {
    system: '1-4-3-3',
    note: {
      en: 'Scouted 4-3-3 XIs so far (Ascoli MD1, Palermo MD2, Pisa MD3, Monopoli MD4, Latina MD5, Napoli MD6) mapped onto 4-3-3 (1 GK, 2 RB, 5 RCB, 6 LCB, 3 LB, 4 CDM, 8 LCM, 10 RCM, 11 RW, 9 ST, 7 LW). Order = most starts in that slot. The 28 Oct Coppa XI (5-3-2) is not counted.',
      it: 'Formazioni 4-3-3 scoutate finora (Ascoli gior. 1, Palermo gior. 2, Pisa gior. 3, Monopoli gior. 4, Latina gior. 5, Napoli gior. 6) mappate sul 4-3-3 (1 GK, 2 RB, 5 RCB, 6 LCB, 3 LB, 4 CDM, 8 LCM, 10 RCM, 11 RW, 9 ST, 7 LW). Ordine = più partite in quel ruolo. La formazione di Coppa del 28 ott (5-3-2) non è conteggiata.',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', players: [{ name: 'Doretti', starts: 3 }, { name: 'Guidi', starts: 2 }, { name: 'Azzoni', starts: 1 }] },
      { role: 'RB', top: '26%', left: '18%', players: [{ name: 'Mazzanti', starts: 6 }] },
      { role: 'RCB', top: '24%', left: '38%', players: [{ name: 'Gafuri', starts: 4 }, { name: 'Francini', starts: 2 }] },
      { role: 'LCB', top: '24%', left: '62%', players: [{ name: 'Vignali', starts: 4 }, { name: 'Francini', starts: 2 }] },
      { role: 'LB', top: '26%', left: '82%', players: [{ name: 'Michelotti', starts: 4 }, { name: 'Ghetti', starts: 1 }, { name: 'Del Sante', starts: 1 }] },
      { role: 'CDM', top: '40%', left: '50%', players: [{ name: 'Longhi', starts: 4 }, { name: 'Vannucci', starts: 2 }] },
      { role: 'RCM', top: '52%', left: '32%', players: [{ name: 'Berti', starts: 3 }, { name: 'Vannucci', starts: 2 }, { name: 'Ghetti', starts: 1 }] },
      { role: 'LCM', top: '52%', left: '68%', players: [{ name: 'Carbone', starts: 5 }, { name: 'Sartori', starts: 1 }] },
      { role: 'RW', top: '70%', left: '18%', players: [{ name: 'Cassano', starts: 4 }, { name: "D'Ambrosio", starts: 2 }] },
      { role: 'ST', top: '78%', left: '50%', players: [{ name: 'Camara', starts: 3 }, { name: 'Trentinella', starts: 3 }] },
      { role: 'LW', top: '70%', left: '82%', players: [{ name: 'Trentinella', starts: 2 }, { name: 'Del Sante', starts: 2 }, { name: 'Maggiore', starts: 2 }] },
    ],
  };
  /** Squad from distinte (no shirt numbers). Role = roles started in scouted XIs; bench-only = Transfermarkt profile position. Foot/height from Transfermarkt where listed (Tuttocampo roster empty); blanks = not published. */
  spezia.squad = [
    { name: 'Gabriele Doretti', position: 'GK', isGk: true, birthYear: 2010, heightCm: 184, preferredFoot: 'Destro' },
    { name: 'Enrico Sasha Guidi', position: 'GK', isGk: true, birthYear: 2008, heightCm: 191, preferredFoot: 'Destro' },
    { name: 'Matteo Azzoni', position: 'GK', isGk: true, birthYear: 2009, heightCm: 182, preferredFoot: 'Destro' },
    { name: 'Nicolò De Vita', position: 'GK (profile)', isGk: true, birthYear: 2009 },
    { name: 'Tommaso Mazzanti', position: 'RB', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Diego Vignali', position: 'LCB', birthYear: 2008, heightCm: 184, preferredFoot: 'Sinistro' },
    { name: 'Orlando Francini', position: 'RCB / LCB', birthYear: 2010, heightCm: 183 },
    { name: 'Alen Gafuri', position: 'RCB', birthYear: 2008 },
    { name: 'Tommaso Michelotti', position: 'LB', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Tommaso Vannucci', position: 'CDM / RCM', birthYear: 2008, heightCm: 169, preferredFoot: 'Destro' },
    { name: 'Tommaso Longhi', position: 'CDM', birthYear: 2009 },
    { name: 'Federico Berti', position: 'RCM', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Christian Carbone', position: 'LCM', birthYear: 2009, heightCm: 179, preferredFoot: 'Sinistro' },
    { name: 'Giovanni Sartori', position: 'LCM', birthYear: 2008 },
    { name: 'Armando Cassano', position: 'RW', birthYear: 2008, heightCm: 184, preferredFoot: 'Sinistro' },
    { name: "Christian D'Ambrosio", position: 'RW', birthYear: 2009, heightCm: 175, preferredFoot: 'Sinistro' },
    { name: 'Marco Trentinella', position: 'ST / LW', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Kabine Camara', position: 'ST', birthYear: 2007, heightCm: 197, preferredFoot: 'Destro' },
    { name: 'Antonino Maggiore', position: 'LW', birthYear: 2009 },
    { name: 'Davide Del Sante', position: 'LW / LB', birthYear: 2008, heightCm: 175, preferredFoot: 'Sinistro' },
    { name: 'Davide Ghetti', position: 'LB / RCM', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Gianmarco Di Emidio', position: 'CM (profile)', birthYear: 2009 },
    { name: 'Nicolò Corallo', position: 'RB', birthYear: 2009 },
    { name: "Alessio D'Auria", position: 'CM (profile)', birthYear: 2009 },
    { name: 'Luca Trocino', position: 'CM (profile)', birthYear: 2008, heightCm: 188, preferredFoot: 'Destro' },
    { name: 'Mathias Liguori', position: 'CM', birthYear: 2010, heightCm: 176, preferredFoot: 'Ambidestro' },
    { name: 'Thomas Ceccarelli', position: 'ST (profile)', birthYear: 2009 },
    { name: 'Bertolone', position: 'CB', birthYear: 2010 },
    { name: 'Enriquez Gonzalez', position: 'ST', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Giulio Bellacci', position: 'LW (profile)', birthYear: 2009, heightCm: 178, preferredFoot: 'Destro' },
  ];
}

const monopoli = OPPONENTS.find((o) => o.id === 'monopoli');
if (monopoli) {
  /** XIs by shirt onto 5-3-2: 1 GK, 2 RWB, 5 RCB, 6 CB, 4 LCB, 3 LWB, 8 RCM, 7 CM, 10 LCM, 9 RS, 11 LS. */
  const monopoli532 = (byShirt: string[]): PitchPlayer[] =>
    placeholder532('monopoli').map((p) => ({ ...p, name: byShirt[p.number - 1] }));
  const vs_cosenza = monopoli532(['De Michele', 'Paparella', 'Lanza', 'Di Bari', 'Turčinskas', 'Margheri', 'Ziedelis', 'Casillo', 'Tumminelli', 'Bennet', 'Illuzzi']);
  const vs_perugia = monopoli532(['De Michele', 'Paparella', 'Lanza', 'Montrone', 'Turčinskas', 'Margheri', 'Ziedelis', 'Casillo', 'Tumminelli', 'Bennet', 'Illuzzi']);
  const vs_pescara = monopoli532(['De Michele', 'Šedvartas', 'Lanza', 'Di Bari', 'Turčinskas', 'Margheri', 'Ziedelis', 'Casillo', 'Tumminelli', 'Positano', 'Illuzzi']);
  const vs_spezia = monopoli532(['De Michele', 'Šedvartas', 'Lanza', 'Di Bari', 'Turčinskas', 'Margheri', 'Ziedelis', 'Casillo', 'Tumminelli', 'Positano', 'Illuzzi']);
  const vs_benevento = monopoli532(['De Michele', 'Šedvartas', 'Lanza', 'Di Bari', 'Turčinskas', 'Cardinale', 'Ziedelis', 'Casillo', 'Tumminelli', 'Positano', 'Illuzzi']);
  const vs_ascoli = monopoli532(['De Michele', 'Šedvartas', 'Lanza', 'Di Bari', 'Turčinskas', 'Ziedelis', 'Errico', 'Casillo', 'Tumminelli', 'Positano', 'Illuzzi']);
  monopoli.formationSystem = '1-5-3-2';
  monopoli.starters = vs_ascoli;
  monopoli.scoutedFormations = [
    {
      id: 'monopoli-vs-ascoli',
      label: { en: 'vs Ascoli (2–0)', it: 'vs Ascoli (2–0)' },
      system: '5-3-2',
      players: vs_ascoli,
      notes: {
        en: 'Primavera 2 MD6, 24 Oct 2026, away at Picchio Village, Ascoli 0–2 Monopoli (distinta). Goals: Positano 38\', Bottalico 90+1\'. Subs: Bottalico for Tumminelli 68\', Manzari for Illuzzi 68\', Paparella for Errico 85\', Sette for Lanza 90+3\'.',
        it: 'Primavera 2 gior. 6, 24 ott 2026, trasferta al Picchio Village, Ascoli 0–2 Monopoli (distinta). Gol: Positano 38\', Bottalico 90+1\'. Sub: Bottalico per Tumminelli 23\'st, Manzari per Illuzzi 23\'st, Paparella per Errico 40\'st, Sette per Lanza 48\'st.',
      },
    },
    {
      id: 'monopoli-vs-benevento',
      label: { en: 'vs Benevento (2–2)', it: 'vs Benevento (2–2)' },
      system: '5-3-2',
      players: vs_benevento,
      notes: {
        en: 'Primavera 2 MD5, 17 Oct 2026, home at Gioia del Colle, Monopoli 2–2 Benevento (distinta; score and subs Transfermarkt). Goals: Casillo, Manzari. Subs: Bennet for Cardinale HT, Manzari for Positano 56\', Morrone for Illuzzi 72\', Bottalico for Tumminelli 72\'.',
        it: 'Primavera 2 gior. 5, 17 ott 2026, casa a Gioia del Colle, Monopoli 2–2 Benevento (distinta; risultato e cambi Transfermarkt). Gol: Casillo, Manzari. Sub: Bennet per Cardinale INT, Manzari per Positano 56\', Morrone per Illuzzi 72\', Bottalico per Tumminelli 72\'.',
      },
    },
    {
      id: 'monopoli-vs-spezia',
      label: { en: 'vs Spezia (2–0)', it: 'vs Spezia (2–0)' },
      system: '5-3-2',
      players: vs_spezia,
      notes: {
        en: 'Primavera 2 MD4, 10 Oct 2026, away at Ferdeghini, Spezia 0–2 Monopoli (Transfermarkt). Goals: Illuzzi 12\', Bottalico 90+2\'. Subs: Bottalico for Tumminelli 64\', Cardinale for Lanza 64\', Morrone for Illuzzi 73\', Bennet for Positano 73\'.',
        it: 'Primavera 2 gior. 4, 10 ott 2026, trasferta al Ferdeghini, Spezia 0–2 Monopoli (Transfermarkt). Gol: Illuzzi 12\', Bottalico 90+2\'. Sub: Bottalico per Tumminelli 64\', Cardinale per Lanza 64\', Morrone per Illuzzi 73\', Bennet per Positano 73\'.',
      },
    },
    {
      id: 'monopoli-vs-pescara',
      label: { en: 'vs Pescara (2–2)', it: 'vs Pescara (2–2)' },
      system: '5-3-2',
      players: vs_pescara,
      notes: {
        en: 'Primavera 2 MD3, 19 Sep 2026, home at Gioia del Colle, Monopoli 2–2 Pescara (distinta). Goals: Ziedelis 5\', Casillo 14\'. Subs: Morrone for Tumminelli 63\', Bennet for Positano 63\', Manzari for Illuzzi 76\', Ettorre for Casillo 85\'.',
        it: 'Primavera 2 gior. 3, 19 set 2026, casa a Gioia del Colle, Monopoli 2–2 Pescara (distinta). Gol: Ziedelis 5\', Casillo 14\'. Sub: Morrone per Tumminelli 18\'st, Bennet per Positano 18\'st, Manzari per Illuzzi 31\'st, Ettorre per Casillo 40\'st.',
      },
    },
    {
      id: 'monopoli-vs-perugia',
      label: { en: 'vs Perugia (0–3)', it: 'vs Perugia (0–3)' },
      system: '5-3-2',
      players: vs_perugia,
      notes: {
        en: 'Primavera 2 MD2, 12 Sep 2026, away at Perugia, Perugia 3–0 Monopoli (distinta). Subs: Manzari for Montrone HT, Šedvartas for Paparella HT, Positano for Bennet HT, Morrone for Casillo 70\', Bottalico for Tumminelli 75\'.',
        it: 'Primavera 2 gior. 2, 12 set 2026, trasferta a Perugia, Perugia 3–0 Monopoli (distinta). Sub: Manzari per Montrone INT, Šedvartas per Paparella INT, Positano per Bennet INT, Morrone per Casillo 25\'st, Bottalico per Tumminelli 30\'st.',
      },
    },
    {
      id: 'monopoli-vs-cosenza',
      label: { en: 'vs Cosenza (4–0)', it: 'vs Cosenza (4–0)' },
      system: '5-3-2',
      players: vs_cosenza,
      notes: {
        en: 'Primavera 2 MD1, 5 Sep 2026, home at Gioia del Colle, Monopoli 4–0 Cosenza (distinta; score and subs Transfermarkt). Goals: Casillo (pen.), Casillo, Illuzzi, Tumminelli. Subs: Positano for Bennet 59\', Morrone for Illuzzi 65\', Montrone for Tumminelli 65\', Bottalico for Tumminelli 78\', Ettorre for Casillo 78\'.',
        it: 'Primavera 2 gior. 1, 5 set 2026, casa a Gioia del Colle, Monopoli 4–0 Cosenza (distinta; risultato e cambi Transfermarkt). Gol: Casillo (rig.), Casillo, Illuzzi, Tumminelli. Sub: Positano per Bennet 59\', Morrone per Illuzzi 65\', Montrone per Tumminelli 65\', Bottalico per Tumminelli 78\', Ettorre per Casillo 78\'.',
      },
    },
  ];
  monopoli.squadDepth = {
    system: '1-5-3-2',
    note: {
      en: 'Primavera 2 MD1–MD6 (Cosenza, Perugia, Pescara, Spezia, Benevento, Ascoli).',
      it: 'Primavera 2 gior. 1–6 (Cosenza, Perugia, Pescara, Spezia, Benevento, Ascoli).',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', players: [{ name: 'De Michele', starts: 6 }] },
      { role: 'RWB', top: '34%', left: '10%', players: [{ name: 'Šedvartas', starts: 4 }, { name: 'Paparella', starts: 2 }] },
      { role: 'RCB', top: '24%', left: '30%', players: [{ name: 'Turčinskas', starts: 6 }] },
      { role: 'CB', top: '22%', left: '50%', players: [{ name: 'Margheri', starts: 4 }, { name: 'Cardinale', starts: 1 }, { name: 'Ziedelis', starts: 1 }] },
      { role: 'LCB', top: '24%', left: '70%', players: [{ name: 'Di Bari', starts: 5 }, { name: 'Montrone', starts: 1 }] },
      { role: 'LWB', top: '34%', left: '90%', players: [{ name: 'Lanza', starts: 6 }] },
      { role: 'RCM', top: '50%', left: '30%', players: [{ name: 'Casillo', starts: 6 }] },
      { role: 'CM', top: '46%', left: '50%', players: [{ name: 'Ziedelis', starts: 5 }, { name: 'Errico', starts: 1 }] },
      { role: 'LCM', top: '50%', left: '70%', players: [{ name: 'Positano', starts: 4 }, { name: 'Bennet', starts: 2 }] },
      { role: 'RS', top: '74%', left: '40%', players: [{ name: 'Tumminelli', starts: 6 }] },
      { role: 'LS', top: '74%', left: '60%', players: [{ name: 'Illuzzi', starts: 6 }] },
    ],
  };
  monopoli.substitutes = [
    { name: 'Giuseppe Positano', position: 'LCM' },
    { name: 'Christian Morrone', position: 'LS / RS / RCM' },
    { name: 'Marco Antonio Bottalico', position: 'RS' },
    { name: 'Antonio Manzari', position: 'LS / LCB / LCM' },
    { name: 'Jesse Jay Bennet', position: 'LCM / CB' },
    { name: 'Angelo Ettorre', position: 'RCM' },
    { name: 'Gabrielius Šedvartas', position: 'RWB' },
    { name: 'Giuseppe Montrone', position: 'RS' },
    { name: 'Lorenzo Giuseppe Cardinale', position: 'LWB' },
    { name: 'Marco Paparella', position: 'CM' },
    { name: 'Gabriele Sette', position: 'LWB' },
  ];
  monopoli.squad = [
    { name: 'Angelo Michele De Michele', position: 'GK', isGk: true, birthYear: 2009, heightCm: 181, preferredFoot: 'Destro' },
    { name: 'Francesco Soldano', position: 'GK', isGk: true, birthYear: 2010 },
    { name: 'Alessandro Palazzo', position: 'GK', isGk: true, birthYear: 2009 },
    { name: 'Salvatore Filolungo', position: 'GK', isGk: true, birthYear: 2008, heightCm: 176, preferredFoot: 'Sinistro' },
    { name: 'Gabrielius Šedvartas', position: 'RWB', birthYear: 2008, preferredFoot: 'Ambidestro' },
    { name: 'Marco Paparella', position: 'RWB', birthYear: 2008, preferredFoot: 'Sinistro' },
    { name: 'Jugas Turčinskas', position: 'RCB', birthYear: 2008, heightCm: 179, preferredFoot: 'Ambidestro' },
    { name: 'Emanuele Margheri', position: 'CB', birthYear: 2008, heightCm: 185, preferredFoot: 'Destro' },
    { name: 'Lorenzo Giuseppe Cardinale', position: 'CB', birthYear: 2009, heightCm: 194, preferredFoot: 'Destro' },
    { name: 'Andrea Di Bari', position: 'LCB', birthYear: 2007 },
    { name: 'Giuseppe Montrone', position: 'LCB', birthYear: 2009, heightCm: 171, preferredFoot: 'Destro' },
    { name: 'Manuel Lanza', position: 'LWB', birthYear: 2009, heightCm: 183, preferredFoot: 'Sinistro' },
    { name: 'Luigi Casillo', position: 'RCM', birthYear: 2008, heightCm: 185, preferredFoot: 'Destro' },
    { name: 'Jokubas Ziedelis', position: 'CM / CB', birthYear: 2008, preferredFoot: 'Ambidestro' },
    { name: 'Claudio Maria Errico', position: 'CM', birthYear: 2009, preferredFoot: 'Sinistro' },
    { name: 'Giuseppe Positano', position: 'LCM', birthYear: 2008, heightCm: 176, preferredFoot: 'Ambidestro' },
    { name: 'Jesse Jay Bennet', position: 'LCM', birthYear: 2008 },
    { name: 'Daniel Tumminelli', position: 'RS', birthYear: 2008, heightCm: 190, preferredFoot: 'Ambidestro' },
    { name: 'Francesco Illuzzi', position: 'LS', birthYear: 2009, heightCm: 179, preferredFoot: 'Ambidestro' },
    { name: 'Marco Antonio Bottalico', position: 'RS', birthYear: 2009, preferredFoot: 'Sinistro' },
    { name: 'Christian Morrone', birthYear: 2009, preferredFoot: 'Ambidestro' },
    { name: 'Antonio Manzari', birthYear: 2008, preferredFoot: 'Destro' },
    { name: 'Angelo Ettorre', birthYear: 2009, heightCm: 178, preferredFoot: 'Destro' },
    { name: 'Gabriele Sette', birthYear: 2009, heightCm: 177, preferredFoot: 'Destro' },
    { name: 'Nicola Albergo', birthYear: 2008, preferredFoot: 'Sinistro' },
    { name: 'Gabriele Guerra', birthYear: 2009, preferredFoot: 'Destro' },
    { name: 'Nicolò Gora', birthYear: 2009, heightCm: 185, preferredFoot: 'Sinistro' },
  ];
}

/**
 * Monopoli set pieces — all 19 from the reference tape (8 corners, 11 free kicks), logged by Francesco.
 * Same shape as Spezia's panels. Sides are as seen attacking the goal at the top; numbers on the pitch match the ordered list.
 * Zones: area 14 · near post 2 · far post 2 · short 1 · edge of box 0. Free-kick origins are drawn at the distance noted (capped at the bottom edge for 40–50 yd and halfway balls).
 * Takers: per-game counts from Francesco's multi-game list (corners and free kicks); no per-event attribution.
 */
if (monopoli) {
  monopoli.setPieces = {
    keyNotesTitle: { en: 'Key notes — 19 set pieces (8 corners, 11 free kicks)', it: 'Note chiave — 19 palle inattive (8 calci d’angolo, 11 punizioni)' },
    keyNotes: [
      { en: '14 of the 19 went into the middle of the penalty area, and only 1 was scored (78:43, headed from a left-side inswinging corner).', it: '14 su 19 sono finite nel mezzo dell’area di rigore e solo 1 è diventata gol (78:43, colpo di testa su calcio d’angolo con traiettoria rientrante da sinistra).' },
      { en: 'By zone: penalty area 14 · near post 2 · far post 2 · short 1 · edge of the box 0.', it: 'Per zona: area di rigore 14 · primo palo 2 · secondo palo 2 · corto 1 · limite dell’area 0.' },
      { en: 'Inswingers were the main delivery.', it: 'La traiettoria rientrante è stata la battuta principale.' },
      { en: 'Our white-shirted defenders won most of the first contacts.', it: 'I nostri difensori in maglia bianca hanno vinto la maggior parte dei primi contatti.' },
      { en: 'Both near-post balls came from corners; both far-post balls came from long free kicks.', it: 'Entrambi i palloni sul primo palo sono arrivati da calcio d’angolo; entrambi quelli sul secondo palo da punizioni lunghe.' },
    ],
    corners: {
      left: {
        arrows: [
          { x1: 12, y1: 8, x2: 138, y2: 15, n: 1, nAt: 'end' },
          { x1: 12, y1: 8, x2: 150, y2: 38, n: 2, nAt: 'end' },
          { x1: 12, y1: 8, x2: 162, y2: 50, n: 3, nAt: 'end' },
          { x1: 12, y1: 8, x2: 172, y2: 34, n: 4, nAt: 'end' },
          { x1: 12, y1: 8, x2: 152, y2: 62, n: 5, nAt: 'end' },
        ],
        note: {
          en: 'Šedvartas: 1 vs Benevento (goal). Lanza: 2 vs Ascoli.',
          it: 'Šedvartas: 1 contro il Benevento (gol). Lanza: 2 contro l’Ascoli.',
        },
        noteTitle: { en: 'Takers (left):', it: 'Battitori (sinistra):' },
        orderedNotesTitle: { en: 'In order (yellow numbers on the pitch):', it: 'In ordine (numeri gialli sul campo):' },
        orderedNotes: [
          { en: '22:06 — inswinger to the near post, cleared', it: '22:06 — traiettoria rientrante sul primo palo, respinto' },
          { en: '44:38 — inswinger into the area, cleared', it: '44:38 — traiettoria rientrante in area, respinto' },
          { en: '76:50 — inswinger into the area, punched out by the GK', it: '76:50 — traiettoria rientrante in area, respinto di pugno dal portiere' },
          { en: '78:43 — inswinger into the area, headed GOAL', it: '78:43 — traiettoria rientrante in area, gol di testa' },
          { en: '85:05 — inswinger into the area, cleared', it: '85:05 — traiettoria rientrante in area, respinto' },
        ],
      },
      right: {
        arrows: [
          { x1: 308, y1: 8, x2: 182, y2: 15, n: 1, nAt: 'end' },
          { x1: 308, y1: 8, x2: 168, y2: 44, n: 2, nAt: 'end' },
          { x1: 308, y1: 8, x2: 280, y2: 34, n: 3, nAt: 'end' },
        ],
        note: {
          en: 'Lanza: 1 vs Spezia (short combination). Ziedelis: 2 vs Ascoli, 1 vs Benevento.',
          it: 'Lanza: 1 contro lo Spezia (combinazione corta). Ziedelis: 2 contro l’Ascoli, 1 contro il Benevento.',
        },
        noteTitle: { en: 'Takers (right):', it: 'Battitori (destra):' },
        orderedNotesTitle: { en: 'In order (yellow numbers on the pitch):', it: 'In ordine (numeri gialli sul campo):' },
        orderedNotes: [
          { en: '3:08 — driven to the near post, cleared', it: '3:08 — tiro teso sul primo palo, respinto' },
          { en: '31:44 — outswinger into the penalty area, cleared', it: '31:44 — traiettoria uscente in area di rigore, respinto' },
          { en: '100:12 — short corner, then cross into the area, cleared', it: '100:12 — calcio d’angolo battuto corto, poi cross in area, respinto' },
        ],
      },
      takers: [
        { player: 'Lanza', foot: { en: 'Left', it: 'Sinistro' }, total: 3, fromLeft: 2, fromRight: 1 },
        { player: 'Ziedelis', foot: { en: 'Both feet', it: 'Ambidestro' }, total: 3, fromLeft: 0, fromRight: 3 },
        { player: 'Šedvartas', foot: { en: 'Both feet', it: 'Ambidestro' }, total: 1, fromLeft: 1, fromRight: 0 },
      ],
    },
    freeKicks: {
      left: {
        arrows: [
          { x1: 60, y1: 142, x2: 150, y2: 40, n: 1 },
          { x1: 24, y1: 172, x2: 190, y2: 16, n: 2 },
          { x1: 85, y1: 123, x2: 162, y2: 46, n: 3 },
          { x1: 66, y1: 172, x2: 148, y2: 58, n: 4 },
          { x1: 100, y1: 152, x2: 166, y2: 50, n: 5 },
          { x1: 78, y1: 154, x2: 144, y2: 52, n: 6 },
        ],
        note: {
          en: 'Positano: 1 vs Ascoli, 1 vs Benevento.',
          it: 'Positano: 1 contro l’Ascoli, 1 contro il Benevento.',
        },
        noteTitle: { en: 'Takers (left):', it: 'Battitori (sinistra):' },
        orderedNotesTitle: { en: 'Left side, in order (yellow numbers on the pitch):', it: 'Lato sinistro, in ordine (numeri gialli sul campo):' },
        orderedNotes: [
          { en: '11:24 — about 35 yd, outswinger into the area', it: '11:24 — da circa 32 m, traiettoria uscente in area' },
          { en: '21:14 — long ball from near halfway, to the far post', it: '21:14 — lancio lungo da quasi metà campo sul secondo palo' },
          { en: '33:52 — about 30 yd, dummy run then inswinger into the area, cleared', it: '33:52 — da circa 27 m, finta di corsa e poi traiettoria rientrante in area, respinto' },
          { en: '49:18 — 40–50 yd, lofted into the area, cleared', it: '49:18 — da 37–46 m, lancio alto in area, respinto' },
          { en: '83:44 — 35–40 yd, inswinger into the area, cleared', it: '83:44 — da 32–37 m, traiettoria rientrante in area, respinto' },
          { en: '84:43 — 35–40 yd, inswinger into the area, flicked on', it: '84:43 — da 32–37 m, traiettoria rientrante in area, deviato di testa' },
        ],
      },
      right: {
        arrows: [
          { x1: 272, y1: 170, x2: 160, y2: 44, n: 1 },
          { x1: 250, y1: 152, x2: 152, y2: 38, n: 2 },
          { x1: 292, y1: 142, x2: 130, y2: 16, n: 3 },
          { x1: 228, y1: 162, x2: 172, y2: 54, n: 4 },
          { x1: 212, y1: 150, x2: 150, y2: 48, n: 5 },
        ],
        note: {
          en: 'Positano: 1 vs Ascoli. Ziedelis: 1 vs Ascoli.',
          it: 'Positano: 1 contro l’Ascoli. Ziedelis: 1 contro l’Ascoli.',
        },
        noteTitle: { en: 'Takers (right):', it: 'Battitori (destra):' },
        orderedNotesTitle: { en: 'Right side, in order (yellow numbers on the pitch):', it: 'Lato destro, in ordine (numeri gialli sul campo):' },
        orderedNotes: [
          { en: '15:36 — far out, lofted into the area, cleared', it: '15:36 — da lontano, lancio alto in area, respinto' },
          { en: '23:28 — 35–40 yd, outswinger into the area, cleared', it: '23:28 — da 32–37 m, traiettoria uscente in area, respinto' },
          { en: '52:27 — about 35 yd, to the far post', it: '52:27 — da circa 32 m, sul secondo palo' },
          { en: '67:31 — about 40 yd, into the area', it: '67:31 — da circa 37 m, in area' },
          { en: '86:14 — 35–40 yd, dummy run then left-foot inswinger into the area, cleared', it: '86:14 — da 32–37 m, finta di corsa e poi traiettoria rientrante di sinistro in area, respinto' },
        ],
      },
      takers: [
        { player: 'Positano', foot: { en: 'Both feet', it: 'Ambidestro' }, total: 3, fromLeft: 2, fromRight: 1 },
        { player: 'Ziedelis', foot: { en: 'Both feet', it: 'Ambidestro' }, total: 1, fromLeft: 0, fromRight: 1 },
      ],
    },
  };
}

const frosinone = OPPONENTS.find((o) => o.id === 'frosinone');
if (frosinone) {
  /**
   * XIs by shirt onto 4-2-3-1: 1 GK, 2 RB, 5 RCB, 6 LCB, 3 LB, 4 RCM, 8 LCM, 11 CAM, 9 ST, 7 RW, 10 LW.
   * #7 (Taddei) is the RW and #10 (Menghini) the LW in every XI.
   */
  const frosinone4231 = (byShirt: string[], wingsSwapped = false): PitchPlayer[] => {
    const t = 'frosinone';
    const n = (shirt: number) => byShirt[shirt - 1];
    const wingRight = wingsSwapped
      ? { number: 10, name: n(10), role: 'RW' as const, teamId: t, top: '60%', left: '20%' }
      : { number: 7, name: n(7), role: 'RW' as const, teamId: t, top: '60%', left: '20%' };
    const wingLeft = wingsSwapped
      ? { number: 7, name: n(7), role: 'LW' as const, teamId: t, top: '60%', left: '80%' }
      : { number: 10, name: n(10), role: 'LW' as const, teamId: t, top: '60%', left: '80%' };
    return [
      { number: 1, name: n(1), role: 'GK', teamId: t, isGk: true, top: '8%', left: '50%' },
      { number: 2, name: n(2), role: 'RB', teamId: t, top: '22%', left: '18%' },
      { number: 5, name: n(5), role: 'RCB', teamId: t, top: '20%', left: '38%' },
      { number: 6, name: n(6), role: 'LCB', teamId: t, top: '20%', left: '62%' },
      { number: 3, name: n(3), role: 'LB', teamId: t, top: '22%', left: '82%' },
      { number: 4, name: n(4), role: 'RCM', teamId: t, top: '40%', left: '36%' },
      { number: 8, name: n(8), role: 'LCM', teamId: t, top: '40%', left: '64%' },
      wingRight,
      { number: 11, name: n(11), role: 'CAM', teamId: t, top: '58%', left: '50%' },
      wingLeft,
      { number: 9, name: n(9), role: 'ST', teamId: t, top: '78%', left: '50%' },
    ];
  };
  /** Same XI last three league matches (Cosenza, Perugia, Latina) — 4-2-3-1. */
  const xi4231 = ["Capanna", "Mirenzi", "Colafrancesco", "Esposito", "Reali", "Bosi", "Taddei", "Millozzi", "Carpentieri", "Menghini", "Marchetti"];
  /** vs Napoli MD8: Castellani RCM #4, Pantano LCB #6, Casagrande RW #7, Esposito LCM #8, Millozzi LW #10. */
  const xiVsNapoli = ["Capanna", "Mirenzi", "Colafrancesco", "Castellani", "Reali", "Pantano", "Casagrande", "Esposito", "Carpentieri", "Millozzi", "Marchetti"];
  const vs_napoli = frosinone4231(xiVsNapoli);
  const vs_latina = frosinone4231(xi4231);
  const vs_perugia = frosinone4231(xi4231);
  const vs_cosenza = frosinone4231(xi4231);
  frosinone.formationSystem = '1-4-2-3-1';
  frosinone.starters = vs_napoli;
  frosinone.scoutedFormations = [
    {
      id: 'frosinone-probable-xi',
      label: { en: 'Probable XI', it: 'Probabile XI' },
      system: '4-2-3-1',
      players: frosinone.starters,
      notes: {
        en: 'Latest XI: vs Napoli Primavera 2 MD8 (0–0), 4-2-3-1 by shirt (Castellani RCM, Pantano LCB, Casagrande RW, Millozzi LW, Marchetti CAM).',
        it: 'XI più recente: vs Napoli Primavera 2 gior. 8 (0–0), 4-2-3-1 per maglia (Castellani RCM, Pantano LCB, Casagrande RW, Millozzi LW, Marchetti CAM).',
      },
    },
    {
      id: 'frosinone-vs-napoli',
      label: { en: 'vs Napoli (0–0)', it: 'vs Napoli (0–0)' },
      system: '4-2-3-1',
      players: vs_napoli,
      notes: {
        en: "Primavera 2 MD8, 7 Nov 2026, away, Napoli 0–0 Frosinone (staff XI). Capanna; Mirenzi, Reali, Pantano, Colafrancesco; Castellani, Esposito; Casagrande, Marchetti, Millozzi; Carpentieri. Subs: Bosi for Casagrande 67', Ndao for Pantano 77', Taddei for Esposito 87'. Yellow: Millozzi 38'. Coach Guberti.",
        it: "Primavera 2 gior. 8, 7 nov 2026, trasferta, Napoli 0–0 Frosinone (XI staff). Capanna; Mirenzi, Reali, Pantano, Colafrancesco; Castellani, Esposito; Casagrande, Marchetti, Millozzi; Carpentieri. Sub: Bosi per Casagrande 67', Ndao per Pantano 77', Taddei per Esposito 87'. Giallo: Millozzi 38'. All. Guberti.",
      },
    },
    {
      id: 'frosinone-vs-latina',
      label: { en: "vs Latina (1–2)", it: "vs Latina (1–2)" },
      system: '4-2-3-1',
      players: vs_latina,
      notes: {
        en: "Primavera 2 MD7, 31 Oct 2026, home, Frosinone 1–2 Latina (distinta). HT 0–1. Goals: De Caro (L) 4', De Caro (L) 54', Mirenzi 68'. Subs: Morra for Carpentieri 43', Silvestri for Esposito 56', Danieli for Millozzi 56', Castellani for Taddei 65', Pantano for Reali 85'. Cards: Yellow Carpentieri 37', Colafrancesco; Mutarelli (L) 81'. Coach Guberti.",
        it: "Primavera 2 gior. 7, 31 ott 2026, casa, Frosinone 1–2 Latina (distinta). PT 0–1. Gol: De Caro (L) 4', De Caro (L) 54', Mirenzi 68'. Sub: Morra per Carpentieri 43', Silvestri per Esposito 56', Danieli per Millozzi 56', Castellani per Taddei 65', Pantano per Reali 85'. Cartellini: Gialli Carpentieri 37', Colafrancesco; Mutarelli (L) 81'. All. Guberti.",
      },
    },
    {
      id: 'frosinone-vs-perugia',
      label: { en: "vs Perugia (0–5)", it: "vs Perugia (0–5)" },
      system: '4-2-3-1',
      players: vs_perugia,
      notes: {
        en: "Primavera 2 MD6, 24 Oct 2026, away, Perugia 5–0 Frosinone (tabellino). Perugia goals: Dottori 37' (pen.), Agnissan 70', 75', 83', 90'+2. XI confirmed (Carpentieri listed as Carpineti). Subs: Casagrande for Taddei 58', Ndao for Marchetti 58', Pantano for Bosi 84', Castellani for Millozzi 84', Polinari for Carpentieri 84'. Bench unused: Monaldi, Trulli, Gori, Leonardi, Silvestri, Danieli, Montesano. Coach Guberti.",
        it: "Primavera 2 gior. 6, 24 ott 2026, trasferta, Perugia 5–0 Frosinone (tabellino). Gol Perugia: Dottori 37' (rig.), Agnissan 70', 75', 83', 90'+2. XI confermata (Carpentieri riportato come Carpineti). Sub: Casagrande per Taddei 58', Ndao per Marchetti 58', Pantano per Bosi 84', Castellani per Millozzi 84', Polinari per Carpentieri 84'. Panchina non usata: Monaldi, Trulli, Gori, Leonardi, Silvestri, Danieli, Montesano. All. Guberti.",
      },
    },
    {
      id: 'frosinone-vs-cosenza',
      label: { en: "vs Cosenza (2–1)", it: "vs Cosenza (2–1)" },
      system: '4-2-3-1',
      players: vs_cosenza,
      notes: {
        en: "Primavera 2 MD5, 17 Oct 2026, away, Cosenza 1–2 Frosinone (distinta). Starting XI from official sheet. Goals/subs cross-checked with Transfermarkt: Bosi 65', Carpentieri 69'; Mazzulla (C) 38'. Subs: Castroreale for Marchetti 62', Casagrande for Taddei 62', Ndao for Colafrancesco 84', Pantano for Carpentieri 90', Castellani for Millozzi 90'. Coach Guberti.",
        it: "Primavera 2 gior. 5, 17 ott 2026, trasferta, Cosenza 1–2 Frosinone (distinta). XI dalla distinta ufficiale. Gol/sub da Transfermarkt: Bosi 65', Carpentieri 69'; Mazzulla (C) 38'. Sub: Castroreale per Marchetti 62', Casagrande per Taddei 62', Ndao per Colafrancesco 84', Pantano per Carpentieri 90', Castellani per Millozzi 90'. All. Guberti.",
      },
    },
    {
      id: 'frosinone-vs-napoli',
      label: { en: 'vs Napoli (0–0)', it: 'vs Napoli (0–0)' },
      system: '',
      players: [
        { number: 1, name: 'Capanna', teamId: 'frosinone', isGk: true, positionUnknown: true, left: '50%' },
        { number: 2, name: 'Mirenzi', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 3, name: 'Colafrancesco', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 4, name: 'Castellani', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 5, name: 'Reali', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 6, name: 'Pantano', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 7, name: 'Casagrande', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 8, name: 'Esposito', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 9, name: 'Carpentieri', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 10, name: 'Millozzi', teamId: 'frosinone', positionUnknown: true, left: '50%' },
        { number: 11, name: 'Marchetti', teamId: 'frosinone', positionUnknown: true, left: '50%' },
      ],
      notes: {
        en: "Primavera 2 MD8, 7 Nov 2026, away at Stadio G. Piccolo, Cercola, Napoli 0–0 Frosinone. Identity and shirt numbers from the official distinta (Pantano captain, Colafrancesco vice; coach Guberti Stefano). Result and changes from mondoprimavera.com. Shape not recorded: the sheet is shirt-number order and is not the 4-2-3-1 used for Cosenza, Perugia and Latina. Subs: Bosi for Casagrande 67', Ndao for Pantano 77', Taddei for Esposito 87'. Yellow: Millozzi, minute not published. Bench unused: Monaldi, Montesano, Pugliatti, Trulli, Valente, Aversa, Morra, Silvestri, Danieli.",
        it: "Primavera 2 gior. 8, 7 nov 2026, trasferta allo Stadio G. Piccolo, Cercola, Napoli 0–0 Frosinone. Identità e numeri dalla distinta ufficiale (Pantano capitano, Colafrancesco vice; all. Guberti Stefano). Risultato e cambi da mondoprimavera.com. Modulo non registrato: la distinta è in ordine di maglia e non è il 4-2-3-1 di Cosenza, Perugia e Latina. Sub: Bosi per Casagrande 67', Ndao per Pantano 77', Taddei per Esposito 87'. Ammonito: Millozzi, minuto non pubblicato. Panchina non usata: Monaldi, Montesano, Pugliatti, Trulli, Valente, Aversa, Morra, Silvestri, Danieli.",
      },
    },
  ];
  frosinone.squadDepth = {
    system: '1-4-2-3-1',
    note: {
      en: 'Primavera 2 MD5–MD7 (Cosenza, Perugia, Latina) mapped onto 4-2-3-1 (1 GK, 2 RB, 5 RCB, 6 LCB, 3 LB, 8 LCM, 10 RCM, 7 LW, 11 RW, 9 ST; CAM unnumbered).',
      it: 'Primavera 2 gior. 5–7 (Cosenza, Perugia, Latina) mappate sul 4-2-3-1 (1 GK, 2 RB, 5 RCB, 6 LCB, 3 LB, 8 LCM, 10 RCM, 7 LW, 11 RW, 9 ST; trequartista senza numero).',
    },
    slots: [
      { role: 'GK', top: '10%', left: '50%', players: [{ name: "Capanna", starts: 3 }] },
      { role: 'RB', top: '28%', left: '14%', players: [{ name: "Mirenzi", starts: 3 }] },
      { role: 'RCB', top: '28%', left: '38%', players: [{ name: "Reali", starts: 3 }] },
      { role: 'LCB', top: '28%', left: '62%', players: [{ name: "Bosi", starts: 3 }] },
      { role: 'LB', top: '28%', left: '86%', players: [{ name: "Colafrancesco", starts: 3 }] },
      { role: 'RCM', top: '48%', left: '36%', players: [{ name: "Esposito", starts: 3 }] },
      { role: 'LCM', top: '48%', left: '64%', players: [{ name: "Millozzi", starts: 3 }] },
      { role: 'RW', top: '74%', left: '16%', players: [{ name: "Taddei", starts: 3 }] },
      { role: 'CAM', top: '62%', left: '50%', players: [{ name: "Marchetti", starts: 3 }] },
      { role: 'LW', top: '74%', left: '84%', players: [{ name: "Menghini", starts: 3 }] },
      { role: 'ST', top: '84%', left: '50%', players: [{ name: "Carpentieri", starts: 3 }] },
    ],
  };
  /** Most sub appearances across Cosenza + Perugia + Latina (came-on counts). */
  frosinone.substitutes = [
    { name: 'Cristian Pantano', position: 'RS / CB' },
    { name: 'Andrea Castellani', position: 'RCM / LCB' },
    { name: 'Gianfilippo Casagrande', position: 'CM / LS' },
    { name: 'Yankhoba Ndao', position: 'LWB / LS' },
    { name: 'Alessandro Castroreale', position: 'LS / RCM' },
    { name: 'Fabio Polinari', position: 'LS / RS' },
    { name: 'Roberto Morra', position: 'FW' },
    { name: 'Manuel Silvestri', position: 'ST' },
    { name: 'Alessio Danieli', position: 'RWB' },
    { name: 'Federico Montesano', position: 'CM' },
    { name: 'Lorenzo Trulli', position: 'RM / RW' },
    { name: 'Matias Monaldi', position: 'GK' },
  ];
  frosinone.squad = [
    { number: 1, name: "Tommaso Capanna", position: 'GK', isGk: true, birthYear: 2008, preferredFoot: 'Destro' },
    { name: "Luca Amato", position: 'GK', isGk: true, birthYear: 2010 },
    { name: "Mohamed Walid Serour", position: 'GK', isGk: true, birthYear: 2008 },
    { number: 12, name: "Matias Monaldi", position: 'GK', isGk: true, birthYear: 2009 },
    { name: "Valerio Spirito", position: 'GK', isGk: true, birthYear: 2010 },
    { name: "Andrea Leonardi", position: 'GK', isGk: true, birthYear: 2010 },
    { number: 6, name: "Cristian Pantano", position: 'CB', birthYear: 2008, heightCm: 191, preferredFoot: 'Destro' },
    { name: "Alessandro Grande", position: 'RCB / CB', birthYear: 2009, preferredFoot: 'Destro' },
    { name: "Massimo Anzidei", position: 'RWB / CB', birthYear: 2009, preferredFoot: 'Destro' },
    { number: 13, name: "Giorgio Bosi", position: 'LCB', birthYear: 2009, preferredFoot: 'Sinistro' },
    { name: "Francesco Molina", position: 'CB', birthYear: 2008, preferredFoot: 'Sinistro' },
    { number: 5, name: "Tommaso Reali", position: 'RCB', birthYear: 2008, heightCm: 186, preferredFoot: 'Destro' },
    { name: "Cristian Di Battista", position: 'CB', birthYear: 2008 },
    { number: 3, name: "Filippo Colafrancesco", position: 'LB', birthYear: 2008, preferredFoot: 'Sinistro' },
    { number: 14, name: "Yankhoba Ndao", position: 'LWB / LS', birthYear: 2009, heightCm: 182, preferredFoot: 'Sinistro' },
    { number: 19, name: "Gabriele Valente", position: 'LB', birthYear: 2009 },
    { name: "Jacopo Couto Rissone", position: 'LB', birthYear: 2009, preferredFoot: 'Sinistro' },
    { number: 2, name: "Andrea Mirenzi", position: 'RB', birthYear: 2008, preferredFoot: 'Destro' },
    { number: 4, name: "Andrea Castellani", position: 'LCM', birthYear: 2008, preferredFoot: 'Destro' },
    { name: "Domenico Agostini", position: 'CDM', birthYear: 2009, preferredFoot: 'Destro' },
    { number: 10, name: "Francesco Millozzi", position: 'LCM', birthYear: 2008, preferredFoot: 'Destro' },
    { name: "Lorenzo Menghini", position: 'LW', birthYear: 2008, preferredFoot: 'Destro' },
    { number: 8, name: "Valerio Esposito", position: 'RCM', birthYear: 2009, heightCm: 170, preferredFoot: 'Sinistro' },
    { number: 11, name: "Matteo Marchetti", position: 'CAM', birthYear: 2009, preferredFoot: 'Destro' },
    { number: 15, name: "Federico Montesano", position: 'CM', birthYear: 2009, preferredFoot: 'Ambidestro' },
    { name: "Matteo Carfagna", position: 'CM', birthYear: 2008, preferredFoot: 'Destro' },
    { number: 17, name: "Lorenzo Trulli", position: 'RM / RW', birthYear: 2009, heightCm: 177, preferredFoot: 'Ambidestro' },
    { number: 18, name: "Leonardo Taddei", position: 'RW', birthYear: 2009, preferredFoot: 'Destro' },
    { number: 7, name: "Gianfilippo Casagrande", position: 'RW / LW', birthYear: 2009, heightCm: 172, preferredFoot: 'Ambidestro' },
    { name: "Lorenzo Giurdanella", position: 'LW', birthYear: 2009 },
    { number: 23, name: "Alessio Danieli", position: 'LCM', birthYear: 2008, preferredFoot: 'Sinistro' },
    { number: 9, name: "Christian Carpentieri", position: 'ST', birthYear: 2008, heightCm: 174, preferredFoot: 'Ambidestro' },
    { name: "Fabio Polinari", position: 'LS / RS', birthYear: 2008, heightCm: 175, preferredFoot: 'Destro' },
    { number: 22, name: "Manuel Silvestri", position: 'ST', birthYear: 2009, preferredFoot: 'Destro' },
    { name: "Alessandro Castroreale", position: 'LS / RCM', birthYear: 2009, heightCm: 184, preferredFoot: 'Destro' },
    { number: 21, name: "Roberto Morra", position: 'CAM', birthYear: 2009 },
    { number: 16, name: "Pugliatti", birthYear: 2009 },
    { number: 20, name: "Aversa", birthYear: 2010 },
  ];
  /**
   * GK-area shooters from StatMan `/workspace/frosinone/shots/frosinone_shots_all.csv`
   * (13 identified of 87). Shirt→name via 4-2-3-1 rule matching all three scouted XIs
   * (2 Mirenzi, 6 Bosi, 7 Taddei, 8 Millozzi, 9 Carpentieri, 10 Menghini, 11 Marchetti).
   * Goal-target coords never recorded → omitted. Foot zones only when technique maps
   * cleanly to inside/toe/outside (laces / overhead / "not recorded" left unshaded).
   */
  frosinone.gkStrikers = [
    {
      id: 'frosinone-gk-carpentieri',
      name: 'Carpentieri',
      number: 9,
      clips: [],
      shots: [
        {
          id: 'fro-carp-perugia-03-13',
          title: {
            en: "Perugia 03:13 — inside box, left · left foot · Saved",
            it: "Perugia 03:13 — in area, sinistra · sinistro · Parato",
          },
          type: 'inside-box',
          pitchX: 25,
          pitchY: 92,
          foot: 'left',
        },
        {
          id: 'fro-carp-perugia-11-34',
          title: {
            en: "Perugia 11:34 — centre of box · overhead (foot side not recorded) · Crossbar (foul)",
            it: "Perugia 11:34 — centro area · rovesciata (piede non registrato) · Traversa (fallo)",
          },
          type: 'inside-box',
          pitchX: 50,
          pitchY: 90,
        },
        {
          id: 'fro-carp-perugia-18-03',
          title: {
            en: "Perugia 18:03 — outside box, right · left foot, laces · Saved",
            it: "Perugia 18:03 — fuori area, destra · sinistro, lacci · Parato",
          },
          type: 'outside-box',
          pitchX: 70,
          pitchY: 75,
          foot: 'left',
        },
        {
          id: 'fro-carp-cosenza-77-16',
          title: {
            en: "Cosenza 77:16 — edge of 6-yd box, centre · left foot, inside · GOAL",
            it: "Cosenza 77:16 — limite dei 6 m, centro · sinistro, interno · GOL",
          },
          type: 'inside-box',
          pitchX: 50,
          pitchY: 93,
          foot: 'left',
          footZone: 'inside',
        },
        {
          id: 'fro-carp-latina-51-16',
          title: {
            en: "Latina 51:16 — box centre · left foot, inside · GOAL",
            it: "Latina 51:16 — centro area · sinistro, interno · GOL",
          },
          type: 'inside-box',
          pitchX: 50,
          pitchY: 90,
          foot: 'left',
          footZone: 'inside',
        },
      ],
    },
    {
      id: 'frosinone-gk-marchetti',
      name: 'Marchetti',
      number: 11,
      clips: [],
      shots: [
        {
          id: 'fro-marc-perugia-26-56',
          title: {
            en: "Perugia 26:56 — left side of box · right foot, inside · Saved",
            it: "Perugia 26:56 — lato sinistro area · destro, interno · Parato",
          },
          type: 'inside-box',
          pitchX: 20,
          pitchY: 90,
          foot: 'right',
          footZone: 'inside',
        },
        {
          id: 'fro-marc-perugia-33-06',
          title: {
            en: "Perugia 33:06 — direct free kick · right foot, inside · Off target (pitch location doubtful — not plotted)",
            it: "Perugia 33:06 — punizione diretta · destro, interno · Fuori (posizione in dubbio — non plottata)",
          },
          type: 'free-kick',
          foot: 'right',
          footZone: 'inside',
        },
      ],
    },
    {
      id: 'frosinone-gk-bosi',
      name: 'Bosi',
      number: 6,
      clips: [],
      shots: [
        {
          id: 'fro-bosi-perugia-62-55',
          title: {
            en: "Perugia 62:55 — six-yard box centre · header · Off target",
            it: "Perugia 62:55 — centro dei 6 m · di testa · Fuori",
          },
          type: 'inside-box',
          pitchX: 45,
          pitchY: 92,
          body: 'head',
        },
        {
          id: 'fro-bosi-cosenza-69-35',
          title: {
            en: "Cosenza 69:35 — box right · left foot, inside · GOAL",
            it: "Cosenza 69:35 — area destra · sinistro, interno · GOL",
          },
          type: 'inside-box',
          pitchX: 75,
          pitchY: 85,
          foot: 'left',
          footZone: 'inside',
        },
      ],
    },
    {
      id: 'frosinone-gk-taddei',
      name: 'Taddei',
      number: 7,
      clips: [],
      shots: [
        {
          id: 'fro-tad-perugia-01-23',
          title: {
            en: "Perugia 01:23 — edge of box, centre-right · right foot · Off target",
            it: "Perugia 01:23 — limite area, centro-destra · destro · Fuori",
          },
          type: 'outside-box',
          pitchX: 60,
          pitchY: 80,
          foot: 'right',
        },
      ],
    },
    {
      id: 'frosinone-gk-millozzi',
      name: 'Millozzi',
      number: 8,
      clips: [],
      shots: [
        {
          id: 'fro-mil-perugia-07-56',
          title: {
            en: "Perugia 07:56 — outside box, right · right foot · Woodwork (crossbar)",
            it: "Perugia 07:56 — fuori area, destra · destro · Traversa",
          },
          type: 'outside-box',
          pitchX: 75,
          pitchY: 75,
          foot: 'right',
        },
      ],
    },
    {
      id: 'frosinone-gk-menghini',
      name: 'Menghini',
      number: 10,
      clips: [],
      shots: [
        {
          id: 'fro-men-perugia-08-11',
          title: {
            en: "Perugia 08:11 — inside box, centre · right foot · Off target",
            it: "Perugia 08:11 — in area, centro · destro · Fuori",
          },
          type: 'inside-box',
          pitchX: 50,
          pitchY: 88,
          foot: 'right',
        },
      ],
    },
    {
      id: 'frosinone-gk-mirenzi',
      name: 'Mirenzi',
      number: 2,
      clips: [],
      shots: [
        {
          id: 'fro-mir-perugia-93-04',
          title: {
            en: "Perugia 93:04 — centre of box · header · Off target",
            it: "Perugia 93:04 — centro area · di testa · Fuori",
          },
          type: 'inside-box',
          pitchX: 50,
          pitchY: 95,
          body: 'head',
        },
      ],
    },
  ];
}

/** Reference tapes from Vimeo Avversari folders (synced manually from folder uploads). */
function attachReferencePack(
  opponentId: string,
  matchSlug: string,
  references: OppositionOpponent['fixturePacks'][string]['referenceMatches'],
  reportItems: OppositionOpponent['fixturePacks'][string]['reportItems'] = []
) {
  const opponent = OPPONENTS.find((o) => o.id === opponentId);
  if (!opponent) return;
  const prev = opponent.fixturePacks[matchSlug];
  opponent.fixturePacks[matchSlug] = {
    referenceMatches: references,
    reportItems: reportItems.length
      ? reportItems
      : prev?.reportItems ?? [],
    strengthsWeaknesses:
      prev?.strengthsWeaknesses ?? EMPTY_STRENGTHS_WEAKNESSES,
    writtenReports: prev?.writtenReports ?? [],
  };
}

attachReferencePack(
  'avellino',
  '2026-09-05_campionato-avellino-vs-u19',
  [
    {
      id: 'avellino-ref-canosa',
      title: {
        en: 'Canosa vs Avellino 7–1',
        it: 'Canosa vs Avellino 7–1',
      },
      competition: {
        en: 'Friendly',
        it: 'Amichevole',
      },
      score: '7–1',
      videoFile: 'https://vimeo.com/1221765516/20c5bc9e45',
    },
    {
      id: 'avellino-ref-napoli-first-team',
      title: {
        en: 'Napoli vs Avellino 0–2',
        it: 'Napoli vs Avellino 0–2',
      },
      competition: {
        en: 'First-team friendly',
        it: 'Amichevole prima squadra',
      },
      score: '0–2',
      videoFile: 'https://vimeo.com/1232592955/7d4705db6b',
    },
  ],
  [
    {
      id: 'avellino-studio-report',
      title: {
        en: 'Studio Avellino SSCN',
        it: 'Studio Avellino SSCN',
      },
      description: {
        en: 'Opposition studio report (Avversari → Studio Report).',
        it: 'Studio report avversario (Avversari → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1223960715/f04ae7a909',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
  ]
);

attachReferencePack(
  'catanzaro',
  '2026-09-12_campionato-u19-vs-catanzaro',
  [
  {
    id: 'catanzaro-ref-latina',
    title: {
      en: 'Catanzaro vs Latina 2–0',
      it: 'Catanzaro vs Latina 2–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 1',
      it: 'Primavera 2 · Giornata 1',
    },
    score: '2–0',
    date: '2026-09-05',
    videoFile: 'https://vimeo.com/1224461888/2521a1a4f1',
  },
  {
    id: 'catanzaro-ref-salernitana',
    title: {
      en: 'Salernitana vs Catanzaro U19 3–0',
      it: 'Salernitana vs Catanzaro U19 3–0',
    },
    competition: {
      en: 'U19 reference',
      it: 'Riferimento U19',
    },
    score: '3–0',
    videoFile: 'https://vimeo.com/1218053897/6fa1a75c8c',
  },
  {
    id: 'catanzaro-ref-avellino',
    title: {
      en: 'Catanzaro vs Avellino 1–3',
      it: 'Catanzaro vs Avellino 1–3',
    },
    competition: {
      en: 'Primavera 2 · Matchday 24 (Girone C)',
      it: 'Primavera 2 · Giornata 24 (Girone C)',
    },
    score: '1–3',
    videoFile: 'https://vimeo.com/1218078567/7be6470e66',
  },
  ],
  [
    {
      id: 'catanzaro-studio-report',
      title: {
        en: 'Studio Catanzaro',
        it: 'Studio Catanzaro',
      },
      description: {
        en: 'Opposition studio report (Avversari → Studio Report).',
        it: 'Studio report avversario (Avversari → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1225651608/524a5457e3',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
    {
      id: 'catanzaro-match-prep',
      title: {
        en: 'Match Prep Catanzaro',
        it: 'Match Prep Catanzaro',
      },
      description: {
        en: 'Opposition studio report (Avversari → Studio Report).',
        it: 'Studio report avversario (Avversari → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1242054845/ed6381d925',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
  ]
);

{
  const catanzaro = OPPONENTS.find((o) => o.id === 'catanzaro');
  if (catanzaro) {
    catanzaro.clips = [
      {
        id: 'catanzaro-pellegrini-attacco',
        title: {
          en: 'Pellegrini — Attack',
          it: 'Pellegrini — Attacco',
        },
        videoFile: 'https://vimeo.com/1225440473/c8f92a4e75',
        section: 'last-30m',
        tags: ['vimeo', 'opposition', 'individual'],
      },
      {
        id: 'catanzaro-pio-greco-attacco',
        title: {
          en: 'Pio Greco — Attack',
          it: 'Pio Greco — Attacco',
        },
        videoFile: 'https://vimeo.com/1225440474/30b43e7036',
        section: 'last-30m',
        tags: ['vimeo', 'opposition', 'individual'],
      },
      {
        id: 'catanzaro-cesnauskis-report',
        title: {
          en: 'Cesnauskis — Individual report',
          it: 'Cesnauskis — Report individuale',
        },
        videoFile: 'https://vimeo.com/1225440475/eb642e5f69',
        section: 'last-30m',
        tags: ['vimeo', 'opposition', 'individual'],
      },
    ];
  }
}

attachReferencePack('pisa', '2026-10-10_campionato-u19-vs-pisa', [
  {
    id: 'pisa-ref-perugia',
    title: {
      en: 'Pisa vs Perugia 2–3',
      it: 'Pisa vs Perugia 2–3',
    },
    competition: {
      en: 'Reference',
      it: 'Riferimento',
    },
    score: '2–3',
    videoFile: 'https://vimeo.com/1224195986/18554068c6',
  },
  {
    id: 'pisa-ref-frosinone',
    title: {
      en: 'Frosinone vs Pisa 2–3',
      it: 'Frosinone vs Pisa 2–3',
    },
    competition: {
      en: 'Primavera 2 · Matchday 2',
      it: 'Primavera 2 · Giornata 2',
    },
    score: '2–3',
    videoFile: 'https://vimeo.com/1228617722/57b07ab4e9',
  },
  {
    id: 'pisa-ref-spezia',
    title: {
      en: 'Pisa vs Spezia 0–3',
      it: 'Pisa vs Spezia 0–3',
    },
    competition: {
      en: 'Primavera 2 · Matchday 3',
      it: 'Primavera 2 · Giornata 3',
    },
    score: '0–3',
    videoFile: 'https://vimeo.com/1228617723/8be1a3eb32',
  },
], [
  {
    id: 'pisa-studio-report',
    title: {
      en: 'Studio Pisa',
      it: 'Studio Pisa',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1233725684/232bbbd0f3',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

/** First-leg (campionato) Spezia pack only — not Coppa / return. */
attachReferencePack('spezia', '2026-10-24_campionato-u19-vs-spezia', [
  {
    id: 'spezia-ref-pisa',
    title: {
      en: 'Pisa vs Spezia 0–3',
      it: 'Pisa vs Spezia 0–3',
    },
    competition: {
      en: 'Primavera 2 · Matchday 3',
      it: 'Primavera 2 · Giornata 3',
    },
    score: '0–3',
    videoFile: 'https://vimeo.com/1228617723/8be1a3eb32',
  },
  {
    id: 'spezia-ref-monopoli',
    title: {
      en: 'Spezia vs Monopoli 0–2',
      it: 'Spezia vs Monopoli 0–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 4',
      it: 'Primavera 2 · Giornata 4',
    },
    score: '0–2',
    videoFile: 'https://vimeo.com/1235994929/30860268db',
  },
  {
    id: 'spezia-ref-latina',
    title: {
      en: 'Spezia vs Latina 1–5',
      it: 'Spezia vs Latina 1–5',
    },
    competition: {
      en: 'Primavera 2 · Matchday 5',
      it: 'Primavera 2 · Giornata 5',
    },
    score: '1–5',
    videoFile: 'https://vimeo.com/1236863969/e056daf97a',
  },
], [
  {
    id: 'spezia-studio-report',
    title: {
      en: 'Studio Spezia',
      it: 'Studio Spezia',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1238418484/eeb265e0bd',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

{
  const sp = OPPONENTS.find((o) => o.id === 'spezia');
  const leaguePack = sp?.fixturePacks['2026-10-24_campionato-u19-vs-spezia'];
  attachReferencePack(
    'spezia',
    '2026-10-28_coppa-italia-u19-vs-spezia',
    leaguePack?.referenceMatches ?? [],
    [
      {
        id: 'spezia-coppa-studio-report',
        title: {
          en: 'Studio Spezia (Coppa Italia)',
          it: 'Studio Spezia (Coppa Italia)',
        },
        description: {
          en: 'Opposition studio report (Avversari → Coppa Italia → Spezia → Studio Report).',
          it: 'Studio report avversario (Avversari → Coppa Italia → Spezia → Studio Report).',
        },
        videoFile: 'https://vimeo.com/1239813926/4d206b34a3',
        tags: ['vimeo', 'opposition', 'studio-report'],
      },
    ]
  );
}

attachReferencePack('monopoli', '2026-10-31_campionato-monopoli-vs-u19', [
  {
    id: 'monopoli-ref-spezia',
    title: {
      en: 'Spezia vs Monopoli 0–2',
      it: 'Spezia vs Monopoli 0–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 4',
      it: 'Primavera 2 · Giornata 4',
    },
    score: '0–2',
    videoFile: 'https://vimeo.com/1235994929/30860268db',
  },
  {
    id: 'monopoli-ref-benevento',
    title: {
      en: 'Monopoli vs Benevento 2–2',
      it: 'Monopoli vs Benevento 2–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 5',
      it: 'Primavera 2 · Giornata 5',
    },
    score: '2–2',
    videoFile: 'https://vimeo.com/1237874247/1c2787edc8',
  },
]);

attachReferencePack(
  'perugia',
  '2026-11-21_campionato-u19-vs-perugia',
  [
    {
      id: 'perugia-ref-monopoli',
      title: {
        en: 'Perugia vs Monopoli 3–0',
        it: 'Perugia vs Monopoli 3–0',
      },
      competition: {
        en: 'Primavera 2 · Matchday 2',
        it: 'Primavera 2 · Giornata 2',
      },
      score: '3–0',
      date: '2026-09-12',
      videoFile: 'https://vimeo.com/1245761277/79708c8f4a',
    },
    {
      id: 'perugia-ref-benevento',
      title: {
        en: 'Benevento vs Perugia 1–0',
        it: 'Benevento vs Perugia 1–0',
      },
      competition: {
        en: 'Primavera 2 · Matchday 7',
        it: 'Primavera 2 · Giornata 7',
      },
      score: '1–0',
      date: '2026-10-31',
      videoFile: 'https://vimeo.com/1242054563/5d28421c39',
    },
    {
      id: 'perugia-ref-pescara',
      title: {
        en: 'Perugia vs Pescara 3–2',
        it: 'Perugia vs Pescara 3–2',
      },
      competition: {
        en: 'Primavera 2 · Matchday 8',
        it: 'Primavera 2 · Giornata 8',
      },
      score: '3–2',
      date: '2026-11-07',
      videoFile: 'https://vimeo.com/1244934566/7695d42cc2',
    },
    {
      id: 'perugia-ref-frosinone',
      title: {
        en: 'Perugia vs Frosinone 5–0',
        it: 'Perugia vs Frosinone 5–0',
      },
      competition: {
        en: 'Primavera 2 · Matchday 6',
        it: 'Primavera 2 · Giornata 6',
      },
      score: '5–0',
      date: '2026-10-24',
      videoFile: 'https://vimeo.com/1241220538/3af1ec3a3c',
    },
  ],
  [
    {
      id: 'perugia-studio-report',
      title: {
        en: 'Studio Perugia',
        it: 'Studio Perugia',
      },
      description: {
        en: 'Opposition studio report (Avversari → Studio Report).',
        it: 'Studio report avversario (Avversari → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1246032146/45caa4dce4',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
    {
      id: 'perugia-studio-agnissan',
      title: {
        en: 'Elio Agnissan Studio',
        it: 'Studio Elio Agnissan',
      },
      description: {
        en: 'Individual Agnissan studio (Avversari → Perugia → Studio Report).',
        it: 'Studio individuale su Agnissan (Avversari → Perugia → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1248037038/168d1b4cdf',
      tags: ['vimeo', 'opposition', 'studio-report', 'agnissan'],
    },
    {
      id: 'perugia-studio-difesa-sui-lati',
      title: {
        en: 'Defending wide (for #10s and wingers)',
        it: 'Difesa sui lati (per trequartisti e ali)',
      },
      description: {
        en: 'How Perugia defend the flanks — video for attacking mids and wide players (Avversari → Perugia → Studio Report).',
        it: 'Come il Perugia difende sulle fasce — video per trequartisti e ali (Avversari → Perugia → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1248038702/3e2c499a44',
      tags: ['vimeo', 'opposition', 'studio-report', 'wide-defence'],
    },
  ],
);

attachReferencePack('pescara', '2026-12-05_campionato-u19-vs-pescara', [
  {
    id: 'pescara-ref-perugia',
    title: {
      en: 'Perugia vs Pescara 3–2',
      it: 'Perugia vs Pescara 3–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 8',
      it: 'Primavera 2 · Giornata 8',
    },
    score: '3–2',
    date: '2026-11-07',
    videoFile: 'https://vimeo.com/1244934566/7695d42cc2',
  },
  {
    id: 'pescara-ref-monopoli',
    title: {
      en: 'Monopoli vs Pescara 2–2',
      it: 'Monopoli vs Pescara 2–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 3',
      it: 'Primavera 2 · Giornata 3',
    },
    score: '2–2',
    date: '2026-09-19',
    videoFile: 'https://vimeo.com/1250592459/2aec015d4e',
  },
  {
    id: 'pescara-ref-cosenza',
    title: {
      en: 'Pescara vs Cosenza 5–0',
      it: 'Pescara vs Cosenza 5–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 9',
      it: 'Primavera 2 · Giornata 9',
    },
    score: '5–0',
    date: '2026-11-21',
    videoFile: 'https://vimeo.com/1250592460/8223c0559f',
  },
  {
    id: 'pescara-ref-pisa',
    title: {
      en: 'Pisa vs Pescara 6–1',
      it: 'Pisa vs Pescara 6–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 10',
      it: 'Primavera 2 · Giornata 10',
    },
    score: '6–1',
    date: '2026-11-28',
    videoFile: 'https://vimeo.com/1251676730/a065cbc3f5',
  },
], [
  {
    id: 'pescara-studio-report',
    title: {
      en: 'Studio Pescara',
      it: 'Studio Pescara',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1252527183/1ee75c02f4',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

attachReferencePack('benevento', '2026-11-28_campionato-benevento-vs-u19', [
  {
    id: 'benevento-ref-perugia',
    title: {
      en: 'Benevento vs Perugia 1–0',
      it: 'Benevento vs Perugia 1–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 7',
      it: 'Primavera 2 · Giornata 7',
    },
    score: '1–0',
    date: '2026-10-31',
    videoFile: 'https://vimeo.com/1242054563/5d28421c39',
  },
  {
    id: 'benevento-ref-latina',
    title: {
      en: 'Latina vs Benevento 0–1',
      it: 'Latina vs Benevento 0–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 8',
      it: 'Primavera 2 · Giornata 8',
    },
    score: '0–1',
    date: '2026-11-07',
    videoFile: 'https://vimeo.com/1244934512/6c4a680e83',
  },
  {
    id: 'benevento-ref-ascoli',
    title: {
      en: 'Ascoli vs Benevento 0–1',
      it: 'Ascoli vs Benevento 0–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 9',
      it: 'Primavera 2 · Giornata 9',
    },
    score: '0–1',
    date: '2026-11-21',
    videoFile: 'https://vimeo.com/1249164972/788708cb2d',
  },
  {
    id: 'benevento-ref-avellino',
    title: {
      en: 'Benevento vs Avellino 5–2',
      it: 'Benevento vs Avellino 5–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 10',
      it: 'Primavera 2 · Giornata 10',
    },
    score: '5–2',
    date: '2026-11-24',
    videoFile: 'https://vimeo.com/1250301069/ad6881a560',
  },
],
[
  {
    id: 'benevento-studio-report',
    title: {
      en: 'Studio Benevento',
      it: 'Studio Benevento',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1250106928/da12d57e02',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

/**
 * Benevento Primavera 26/27 squad.
 * Sources: Transfermarkt detailed kader verein/26332 saison 2026 plus/1, plus
 * individual TM profiles where height or foot was blank on the kader; official
 * club rosa (giovanili.beneventocalcio.club/primavera/giocatori) for full names,
 * DOBs and broad role groups; Tuttocampo rosa (BeneventoU19/1031264) for feet
 * and heights. Positions use the most specific TM role (CB, LB, CM, CAM, LW,
 * RW, ST, GK) and stay blank when TM only says Defender or Midfielder
 * (Striker / Centre-Forward mapped to ST). Palmieri and Scalici are
 * Centrocampista on Tuttocampo, so their positions stay blank.
 * No P2 shirt numbers (they change match to match by slot).
 * Donatiello is on the TM 26/27 squad (first team, 2nd club Primavera) but not
 * on the official Primavera page. Formicola and Coltorti DOBs resolved to
 * official + Tuttocampo (04/01/2008 and 06/06/2008). Bembo DOB conflict:
 * TM/official 26/06/2009 vs Tuttocampo 29/06/2009 (kept 26/06). Grilli is CF
 * on TM and a midfielder on the official rosa; Soprano is AM on TM and an
 * attacker on the official rosa; Jerradi is Midfield on TM and a defender on
 * the official rosa (position left blank).
 */
{
  const benevento = OPPONENTS.find((o) => o.id === 'benevento');
  if (benevento) {
    benevento.squad = [
      { name: 'Francesco Mandato', position: 'GK', isGk: true, birthYear: 2008, dateOfBirth: '2008-05-24' },
      { name: 'Gianmarco Rosa', position: 'GK', isGk: true, birthYear: 2009, heightCm: 185, preferredFoot: 'Sinistro', dateOfBirth: '2009-01-27' },
      { name: 'Davide Sessa', position: 'GK', isGk: true, birthYear: 2009, preferredFoot: 'Sinistro', dateOfBirth: '2009-09-15' },
      { name: 'Marcel Kwete', position: 'CB', birthYear: 2008, dateOfBirth: '2008-09-06' },
      { name: 'Francesco Biancafarina', position: 'CB', birthYear: 2008, dateOfBirth: '2008-10-25' },
      { name: "Angelo D'Ambrosio", position: 'CB', birthYear: 2008, dateOfBirth: '2008-04-23' },
      { name: 'Enrico Formicola', position: 'CB', birthYear: 2008, dateOfBirth: '2008-01-04' },
      { name: 'Gennaro Scarpitella', position: 'CB', birthYear: 2008, preferredFoot: 'Destro', dateOfBirth: '2008-08-23' },
      { name: 'Gianmatteo Masone', position: 'CB', birthYear: 2009, dateOfBirth: '2009-05-06' },
      { name: 'Davide Manuzzi', position: 'LB', birthYear: 2008, heightCm: 175, preferredFoot: 'Sinistro', dateOfBirth: '2008-09-30' },
      { name: 'Sergio Liguori', position: 'LB', birthYear: 2009, preferredFoot: 'Sinistro', dateOfBirth: '2009-03-27' },
      { name: 'Giovanni Paolini', position: 'CAM', birthYear: 2008, dateOfBirth: '2008-09-17' },
      { name: 'Mohamed Jerradi', position: 'CB', birthYear: 2009, dateOfBirth: '2009-01-17' },
      { name: 'Michele Viscovo', position: 'CM', birthYear: 2009, dateOfBirth: '2009-11-04' },
      { name: 'Matteo Del Gaudio', position: 'CM', birthYear: 2008, preferredFoot: 'Destro', dateOfBirth: '2008-01-28' },
      { name: 'Matteo Donatiello', position: 'CM', birthYear: 2006, heightCm: 172, preferredFoot: 'Destro', dateOfBirth: '2006-03-01' },
      { name: 'Giancarlo Soprano', position: 'ST', birthYear: 2008, heightCm: 190, preferredFoot: 'Sinistro', dateOfBirth: '2008-07-01' },
      { name: 'Alessandro Coltorti', position: 'LW', birthYear: 2008, heightCm: 180, preferredFoot: 'Destro', dateOfBirth: '2008-06-06' },
      { name: 'Vincenzo Battista', position: 'RW', birthYear: 2008, heightCm: 175, preferredFoot: 'Destro', dateOfBirth: '2008-01-26' },
      { name: 'Marco Giugliano', position: 'CAM', birthYear: 2008, preferredFoot: 'Destro', dateOfBirth: '2008-09-24' },
      { name: 'Filippo Grilli', position: 'CAM', birthYear: 2008, dateOfBirth: '2008-09-26' },
      { name: 'Diego Biancolino', position: 'ST', birthYear: 2009, dateOfBirth: '2009-08-15' },
      { name: 'Francesco De Benedetto', position: 'ST', birthYear: 2009, dateOfBirth: '2009-05-04' },
      { name: 'Carlo Lo Russo', position: 'RW', birthYear: 2009, dateOfBirth: '2009-07-06' },
      { name: 'Giuseppe Amico', position: 'ST', birthYear: 2009, dateOfBirth: '2009-11-20' },
      { name: 'Niccolò Pacifico', position: 'ST', birthYear: 2009, dateOfBirth: '2009-08-03' },
    ];

    /**
     * 4-2-3-1 from 9 Primavera 2 distinte (MD1–9). Tokens use the P2
     * role→number map, but wide players sit on the Transfermarkt side:
     * #7 Battista (TM RW) on the team's right (role LW so the token shows 7);
     * #11 on the left (role RW so the token shows 11). CAM uses RCM so the
     * unnumbered CAM slot still shows 10. #4 is the left pivot and #8
     * the right (both listed as CM on TM).
     */
    const benevento4231 = (byShirt: string[]): PitchPlayer[] => {
      const teamId = 'benevento';
      const n = (shirt: number) => byShirt[shirt - 1];
      return [
        { number: 1, name: n(1), role: 'GK', teamId, isGk: true, top: '8%', left: '50%' },
        { number: 2, name: n(2), role: 'RB', teamId, top: '22%', left: '18%' },
        { number: 5, name: n(5), role: 'RCB', teamId, top: '20%', left: '38%' },
        { number: 6, name: n(6), role: 'LCB', teamId, top: '20%', left: '62%' },
        { number: 3, name: n(3), role: 'LB', teamId, top: '22%', left: '82%' },
        { number: 4, name: n(4), role: 'CDM', teamId, top: '40%', left: '64%' },
        { number: 8, name: n(8), role: 'LCM', teamId, top: '40%', left: '36%' },
        { number: 7, name: n(7), role: 'LW', teamId, top: '60%', left: '20%' },
        { number: 10, name: n(10), role: 'RCM', teamId, top: '58%', left: '50%' },
        { number: 11, name: n(11), role: 'RW', teamId, top: '60%', left: '80%' },
        { number: 9, name: n(9), role: 'ST', teamId, top: '78%', left: '50%' },
      ];
    };

    const vsAscoli = benevento4231([
      'Rosa', 'Scarpitella', 'Manuzzi', 'Viscovo', 'Formicola', "D'Ambrosio",
      'Battista', 'Kwete', 'Soprano', 'Grilli', 'Lo Russo',
    ]);
    const vsLatina = benevento4231([
      'Rosa', 'Scarpitella', 'Manuzzi', 'Grilli', 'Formicola', "D'Ambrosio",
      'Battista', 'Kwete', 'Soprano', 'Giugliano', 'Coltorti',
    ]);
    const vsPerugia = benevento4231([
      'Mandato', 'Kwete', 'Manuzzi', 'Del Gaudio', 'Formicola', "D'Ambrosio",
      'Battista', 'Grilli', 'Soprano', 'Giugliano', 'Coltorti',
    ]);
    const vsAvellino = benevento4231([
      'Rosa', 'Kwete', 'Manuzzi', 'Del Gaudio', 'Formicola', "D'Ambrosio",
      'Battista', 'Grilli', 'Soprano', 'Giugliano', 'Coltorti',
    ]);
    const vsMonopoli = benevento4231([
      'Mandato', 'Kwete', 'Manuzzi', 'Del Gaudio', 'Formicola', "D'Ambrosio",
      'Coltorti', 'Donatiello', 'Soprano', 'Giugliano', 'Grilli',
    ]);

    benevento.formationSystem = '1-4-2-3-1';
    benevento.starters = vsAscoli;
    benevento.scoutedFormations = [
      {
        id: 'benevento-vs-ascoli',
        label: { en: 'vs Ascoli (0–1)', it: 'vs Ascoli (0–1)' },
        system: '4-2-3-1',
        players: vsAscoli,
        notes: {
          en: "Primavera 2 MD9, 21 Nov 2026, away at Picchio Village, Ascoli 0–1 Benevento (distinta; only Soprano 14′ pt is listed among the scorers, matching the 0–1 already recorded in this pack). 4-2-3-1: Rosa 1; Scarpitella 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Viscovo 4, Kwete 8; Battista 7, Grilli 10, Lo Russo 11; Soprano 9. Goal: Soprano 14′ pt. Subs: Paolini for Grilli 63′, De Benedetto for Lo Russo 75′, Amico for Soprano 84′, Jerradi for Viscovo 84′. Coach Pietrantonio Cristiani.",
          it: "Primavera 2 gior. 9, 21 nov 2026, trasferta al Picchio Village, Ascoli 0–1 Benevento (distinta; unico marcatore elencato Soprano 14′ pt, in linea con lo 0–1 già registrato in questo pacchetto). 4-2-3-1: Rosa 1; Scarpitella 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Viscovo 4, Kwete 8; Battista 7, Grilli 10, Lo Russo 11; Soprano 9. Gol: Soprano 14′ pt. Sub: Paolini per Grilli 63′, De Benedetto per Lo Russo 75′, Amico per Soprano 84′, Jerradi per Viscovo 84′. All. Pietrantonio Cristiani.",
        },
      },
      {
        id: 'benevento-vs-latina',
        label: { en: 'vs Latina (0–1)', it: 'vs Latina (0–1)' },
        system: '4-2-3-1',
        players: vsLatina,
        notes: {
          en: "Primavera 2 MD8, 7 Nov 2026, away at Ex Fulgorcavi, Latina 0–1 Benevento (distinta). 4-2-3-1: Rosa 1; Scarpitella 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Grilli 4, Kwete 8; Battista 7, Giugliano 10, Coltorti 11; Soprano 9. Goal: Giugliano 35′ st. Subs: Amico for Kwete 17′ st, Viscovo for Battista 17′ st, De Benedetto for Soprano 22′ st, Jerradi for Coltorti 38′ st. Yellow: Formicola, Battista, De Benedetto. Coach Panarelli sent off 48′ st (sheet prints the name as ‘Panrelli’) — double yellow.",
          it: "Primavera 2 gior. 8, 7 nov 2026, trasferta all'Ex Fulgorcavi, Latina 0–1 Benevento (distinta). 4-2-3-1: Rosa 1; Scarpitella 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Grilli 4, Kwete 8; Battista 7, Giugliano 10, Coltorti 11; Soprano 9. Gol: Giugliano 35′ st. Sub: Amico per Kwete 17′ st, Viscovo per Battista 17′ st, De Benedetto per Soprano 22′ st, Jerradi per Coltorti 38′ st. Gialli: Formicola, Battista, De Benedetto. All. Panarelli espulso al 48′ st (sulla distinta è scritto ‘Panrelli’) — doppio giallo.",
        },
      },
      {
        id: 'benevento-vs-perugia',
        label: { en: 'vs Perugia (1–0)', it: 'vs Perugia (1–0)' },
        system: '4-2-3-1',
        players: vsPerugia,
        notes: {
          en: "Primavera 2 MD7, 31 Oct 2026, home at Avellola, Benevento 1–0 Perugia (distinta; the sheet is printed as 6^ giornata). 4-2-3-1: Mandato 1; Kwete 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Del Gaudio 4, Grilli 8; Battista 7, Giugliano 10, Coltorti 11; Soprano 9. Goal: Soprano 22′ pt. Subs: Scarpitella for Coltorti 14′, Lo Russo for Giugliano 33′, Viscovo for Grilli 33′ (sheet does not mark pt/st on the Benevento changes). Yellow: Grilli 9′ st. Coach Panarelli.",
          it: "Primavera 2 gior. 7, 31 ott 2026, casa all'Avellola, Benevento 1–0 Perugia (distinta; il foglio è stampato come 6^ giornata). 4-2-3-1: Mandato 1; Kwete 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Del Gaudio 4, Grilli 8; Battista 7, Giugliano 10, Coltorti 11; Soprano 9. Gol: Soprano 22′ pt. Sub: Scarpitella per Coltorti 14′, Lo Russo per Giugliano 33′, Viscovo per Grilli 33′ (la distinta non indica pt/st sui cambi del Benevento). Giallo: Grilli 9′ st. All. Panarelli.",
        },
      },
      {
        id: 'benevento-vs-avellino',
        label: { en: 'vs Avellino (5–2)', it: 'vs Avellino (5–2)' },
        system: '4-2-3-1',
        players: vsAvellino,
        notes: {
          en: "Primavera 2 MD6, 24 Oct 2026, home at Avellola, Benevento 5–2 Avellino (distinta). 4-2-3-1: Rosa 1; Kwete 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Del Gaudio 4, Grilli 8; Battista 7, Giugliano 10, Coltorti 11; Soprano 9. Goals: Del Gaudio 35′ pt, Giugliano 4′ st, Coltorti 14′ st, Amico 39′ st, Battista 49′ st. Subs: Amico for Soprano 12′ st, Scarpitella for Giugliano 27′ st, De Benedetto for Coltorti 33′ st, Paolini for Grilli 33′ st, Jerradi for Formicola 33′ st. Yellow: Soprano 30′ pt, Battista 49′ st. Coach Panarelli.",
          it: "Primavera 2 gior. 6, 24 ott 2026, casa all'Avellola, Benevento 5–2 Avellino (distinta). 4-2-3-1: Rosa 1; Kwete 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Del Gaudio 4, Grilli 8; Battista 7, Giugliano 10, Coltorti 11; Soprano 9. Gol: Del Gaudio 35′ pt, Giugliano 4′ st, Coltorti 14′ st, Amico 39′ st, Battista 49′ st. Sub: Amico per Soprano 12′ st, Scarpitella per Giugliano 27′ st, De Benedetto per Coltorti 33′ st, Paolini per Grilli 33′ st, Jerradi per Formicola 33′ st. Gialli: Soprano 30′ pt, Battista 49′ st. All. Panarelli.",
        },
      },
      {
        id: 'benevento-vs-monopoli',
        label: { en: 'vs Monopoli (2–2)', it: 'vs Monopoli (2–2)' },
        system: '4-2-3-1',
        players: vsMonopoli,
        notes: {
          en: "Primavera 2 MD5, 17 Oct 2026, away at Stadio P. Martucci (Gioia del Colle), Monopoli 2–2 Benevento (distinta for the XI; score from the Monopoli pack / Transfermarkt — the sheet's score and substitution boxes are blank). 4-2-3-1: Mandato 1; Kwete 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Del Gaudio 4, Donatiello 8; Coltorti 7, Giugliano 10, Grilli 11; Soprano 9. Coach Panarelli. Bench on the sheet included Raoul Porcelli (12), who is not on the site squad list.",
          it: "Primavera 2 gior. 5, 17 ott 2026, trasferta allo Stadio P. Martucci (Gioia del Colle), Monopoli 2–2 Benevento (XI dalla distinta; risultato dal pacchetto Monopoli / Transfermarkt — caselle di risultato e sostituzioni vuote sul foglio). 4-2-3-1: Mandato 1; Kwete 2, Formicola 5, D'Ambrosio 6, Manuzzi 3; Del Gaudio 4, Donatiello 8; Coltorti 7, Giugliano 10, Grilli 11; Soprano 9. All. Panarelli. In panchina sulla distinta anche Raoul Porcelli (12), assente dalla rosa del sito.",
        },
      },
    ];
    benevento.squadDepth = {
      system: '1-4-2-3-1',
      note: {
        en: 'Primavera 2 MD1–9 (Frosinone, Pescara, Cosenza, Salernitana, Monopoli, Avellino, Perugia, Latina, Ascoli) mapped onto 4-2-3-1 from the distinte (1 Rosa, 2 Kwete, 3 Manuzzi, 5 Formicola, 6 D’Ambrosio, 4 Del Gaudio, 8 Donatiello, 10 Giugliano, 9 Soprano). Wide players placed by Transfermarkt side: #7 Battista (TM RW) on the right, #11 Grilli on the left (Coltorti is TM LW). Order = most starts in that slot.',
        it: 'Primavera 2 gior. 1–9 (Frosinone, Pescara, Cosenza, Salernitana, Monopoli, Avellino, Perugia, Latina, Ascoli) mappate sul 4-2-3-1 dalle distinte (1 Rosa, 2 Kwete, 3 Manuzzi, 5 Formicola, 6 D’Ambrosio, 4 Del Gaudio, 8 Donatiello, 10 Giugliano, 9 Soprano). Esterni sul lato Transfermarkt: n. 7 Battista (TM AD) a destra, n. 11 Grilli a sinistra (Coltorti è AS su TM). Ordine = più titolari in quel ruolo.',
      },
      slots: [
        { role: 'GK', top: '10%', left: '50%', players: [{ name: 'Rosa', starts: 7 }, { name: 'Mandato', starts: 2 }] },
        { role: 'RB', top: '28%', left: '14%', players: [{ name: 'Kwete', starts: 6 }, { name: 'Scarpitella', starts: 3 }] },
        { role: 'RCB', top: '28%', left: '38%', players: [{ name: 'Formicola', starts: 9 }] },
        { role: 'LCB', top: '28%', left: '62%', players: [{ name: "D'Ambrosio", starts: 9 }] },
        { role: 'LB', top: '28%', left: '86%', players: [{ name: 'Manuzzi', starts: 7 }, { name: 'Scarpitella', starts: 2 }] },
        { role: 'CDM', top: '48%', left: '64%', players: [{ name: 'Del Gaudio', starts: 7 }, { name: 'Grilli', starts: 1 }, { name: 'Viscovo', starts: 1 }] },
        { role: 'LCM', top: '48%', left: '36%', players: [{ name: 'Donatiello', starts: 5 }, { name: 'Kwete', starts: 2 }, { name: 'Grilli', starts: 2 }] },
        { role: 'RCM', top: '62%', left: '50%', players: [{ name: 'Giugliano', starts: 8 }, { name: 'Grilli', starts: 1 }] },
        { role: 'LW', top: '74%', left: '16%', players: [{ name: 'Battista', starts: 5 }, { name: 'Lo Russo', starts: 2 }, { name: 'Coltorti', starts: 1 }, { name: 'Kwete', starts: 1 }] },
        { role: 'RW', top: '74%', left: '84%', players: [{ name: 'Grilli', starts: 5 }, { name: 'Coltorti', starts: 3 }, { name: 'Lo Russo', starts: 1 }] },
        { role: 'ST', top: '84%', left: '50%', players: [{ name: 'Soprano', starts: 9 }] },
      ],
    };
    /** Came-on appearances from the 8 distinte with filled sub boxes (Monopoli excluded). */
    benevento.mostSubAppearances = [
      { name: 'De Benedetto', count: 7, role: 'ST' },
      { name: 'Amico', count: 6, role: 'ST' },
      { name: 'Coltorti', count: 4, role: 'LW' },
      { name: 'Jerradi', count: 4, role: 'CB' },
      { name: 'Paolini', count: 4, role: 'CAM' },
      { name: 'Viscovo', count: 4, role: 'CM' },
      { name: 'Scarpitella', count: 3, role: 'CB' },
      { name: 'Lo Russo', count: 1, role: 'RW' },
      { name: 'Mandato', count: 1, role: 'GK' },
      { name: 'Manuzzi', count: 1, role: 'LB' },
      { name: 'Pacifico', count: 1, role: 'ST' },
    ];
    benevento.substitutes = [
      { name: 'De Benedetto' },
      { name: 'Amico' },
      { name: 'Coltorti' },
      { name: 'Jerradi' },
      { name: 'Paolini' },
      { name: 'Viscovo' },
      { name: 'Scarpitella' },
      { name: 'Lo Russo' },
      { name: 'Mandato' },
      { name: 'Manuzzi' },
      { name: 'Pacifico' },
    ];
  }
}

attachReferencePack('frosinone', '2026-11-07_campionato-u19-vs-frosinone', [
  {
    id: 'frosinone-ref-perugia',
    title: {
      en: 'Perugia vs Frosinone 5–0',
      it: 'Perugia vs Frosinone 5–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 6',
      it: 'Primavera 2 · Giornata 6',
    },
    score: '5–0',
    date: '2026-10-24',
    videoFile: 'https://vimeo.com/1241220538/3af1ec3a3c',
  },
  {
    id: 'frosinone-ref-cosenza',
    title: {
      en: 'Cosenza vs Frosinone 1–2',
      it: 'Cosenza vs Frosinone 1–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 5',
      it: 'Primavera 2 · Giornata 5',
    },
    score: '1–2',
    videoFile: 'https://vimeo.com/1237876189/9c9f91db5c',
  },
  {
    id: 'frosinone-ref-palermo',
    title: {
      en: 'Frosinone vs Palermo 0–0',
      it: 'Frosinone vs Palermo 0–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 4',
      it: 'Primavera 2 · Giornata 4',
    },
    score: '0–0',
    date: '2026-10-10',
    videoFile: 'https://vimeo.com/1241209324/e5d2692e1e',
  },
  {
    id: 'frosinone-ref-latina',
    title: {
      en: 'Frosinone vs Latina 1–2',
      it: 'Frosinone vs Latina 1–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 7',
      it: 'Primavera 2 · Giornata 7',
    },
    score: '1–2',
    videoFile: 'https://vimeo.com/1242567335/d20b9bfcf3',
  },
], [
  {
    id: 'frosinone-studio-report',
    title: {
      en: 'Studio Frosinone',
      it: 'Studio Frosinone',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1243721761/0d107539b3',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

{
  const frosinonePack = OPPONENTS.find((o) => o.id === 'frosinone')?.fixturePacks[
    '2026-11-07_campionato-u19-vs-frosinone'
  ];
  if (frosinonePack) {
    frosinonePack.writtenReports = [
      {
        id: 'frosinone-relazione-tecnica',
        title: {
          en: 'Technical report — Frosinone',
          it: 'Relazione tecnica — Frosinone',
        },
        description: {
          en: 'Pre-match tactical report (staff, 2–5 November 2026).',
          it: 'Relazione tattica pre-gara (staff, 2–5 novembre 2026).',
        },
        videoFile: 'Relazione_Tecnica_Frosinone.pdf',
        kind: 'pdf',
      },
    ];
  }
}

const palermoReferenceMatches = [
  {
    id: 'palermo-ref-frosinone',
    title: {
      en: 'Frosinone vs Palermo 0–0',
      it: 'Frosinone vs Palermo 0–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 4',
      it: 'Primavera 2 · Giornata 4',
    },
    score: '0–0',
    date: '2026-10-10',
    videoFile: 'https://vimeo.com/1241209324/e5d2692e1e',
  },
  {
    id: 'palermo-ref-salernitana',
    title: {
      en: 'Salernitana vs Palermo 1–2',
      it: 'Salernitana vs Palermo 1–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 6',
      it: 'Primavera 2 · Giornata 6',
    },
    score: '1–2',
    date: '2026-10-24',
    videoFile: 'https://vimeo.com/1250610568/313c2bea1d',
  },
  {
    id: 'palermo-ref-latina',
    title: {
      en: 'Palermo vs Latina 1–0',
      it: 'Palermo vs Latina 1–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 10',
      it: 'Primavera 2 · Giornata 10',
    },
    score: '1–0',
    date: '2026-11-28',
    videoFile: 'https://vimeo.com/1251666437/10f439c468',
  },
  {
    id: 'palermo-ref-ascoli',
    title: {
      en: 'Palermo vs Ascoli 0–1',
      it: 'Palermo vs Ascoli 0–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 11',
      it: 'Primavera 2 · Giornata 11',
    },
    score: '0–1',
    date: '2026-12-05',
    videoFile: 'https://vimeo.com/1253111074/95076c3f87',
  },
];

const palermoStudioReports = [
  {
    id: 'palermo-studio-report',
    title: {
      en: 'Studio Palermo',
      it: 'Studio Palermo',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1254083361/4ef89c39fd',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
];

attachReferencePack(
  'palermo',
  '2026-12-12_campionato-u19-vs-palermo',
  [...palermoReferenceMatches],
  [...palermoStudioReports]
);

attachReferencePack(
  'palermo',
  '2027-02-13_campionato-palermo-vs-u19',
  [...palermoReferenceMatches],
  [...palermoStudioReports]
);

const latinaReferenceMatches = [
  {
    id: 'latina-ref-monopoli',
    title: {
      en: 'Latina vs Monopoli 1–2',
      it: 'Latina vs Monopoli 1–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 9',
      it: 'Primavera 2 · Giornata 9',
    },
    score: '1–2',
    date: '2026-11-21',
    videoFile: 'https://vimeo.com/1255624003/a093e93591',
  },
  {
    id: 'latina-ref-pisa',
    title: {
      en: 'Latina vs Pisa 0–0',
      it: 'Latina vs Pisa 0–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 11',
      it: 'Primavera 2 · Giornata 11',
    },
    score: '0–0',
    date: '2026-12-05',
    videoFile: 'https://vimeo.com/1255620063/bdbea264ea',
  },
  {
    id: 'latina-ref-pescara',
    title: {
      en: 'Pescara vs Latina 0–2',
      it: 'Pescara vs Latina 0–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 12',
      it: 'Primavera 2 · Giornata 12',
    },
    score: '0–2',
    date: '2026-12-12',
    videoFile: 'https://vimeo.com/1255622018/7810ad53f2',
  },
];

const latinaStudioReports = [
  {
    id: 'latina-studio-report-v5',
    title: {
      en: 'Team Studio Latina V5',
      it: 'Team Studio Latina V5',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1256477334/8801de2b5f',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
];

attachReferencePack(
  'latina',
  '2026-12-19_campionato-latina-vs-u19',
  [...latinaReferenceMatches],
  [...latinaStudioReports]
);

attachReferencePack(
  'latina',
  '2027-04-24_campionato-u19-vs-latina',
  [...latinaReferenceMatches],
  [...latinaStudioReports]
);

const cosenzaReferenceMatches = [
  {
    id: 'cosenza-ref-ascoli',
    title: {
      en: 'Cosenza vs Ascoli 1–1',
      it: 'Cosenza vs Ascoli 1–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 10',
      it: 'Primavera 2 · Giornata 10',
    },
    score: '1–1',
    date: '2026-11-28',
    videoFile: 'https://vimeo.com/1256870771/d0d32dd006',
  },
  {
    id: 'cosenza-ref-perugia',
    title: {
      en: 'Perugia vs Cosenza 1–1',
      it: 'Perugia vs Cosenza 1–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 11',
      it: 'Primavera 2 · Giornata 11',
    },
    score: '1–1',
    date: '2026-12-05',
    videoFile: 'https://vimeo.com/1256882138/0eb40a3578',
  },
  {
    id: 'cosenza-ref-palermo',
    title: {
      en: 'Palermo vs Cosenza 0–0',
      it: 'Palermo vs Cosenza 0–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 13',
      it: 'Primavera 2 · Giornata 13',
    },
    score: '0–0',
    date: '2026-12-19',
    videoFile: 'https://vimeo.com/1256874401/6a9d182770',
  },
];

attachReferencePack(
  'cosenza',
  '2027-01-09_campionato-cosenza-vs-u19',
  [...cosenzaReferenceMatches]
);

attachReferencePack(
  'cosenza',
  '2027-04-03_campionato-u19-vs-cosenza',
  [...cosenzaReferenceMatches]
);

const bariReferenceMatches = [
  {
    id: 'bari-ref-napoli',
    title: {
      en: 'Bari vs Napoli 1–1',
      it: 'Bari vs Napoli 1–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 5 · Our last meeting',
      it: 'Primavera 2 · Giornata 5 · Ultimo scontro diretto',
    },
    score: '1–1',
    date: '2026-10-17',
    videoFile: 'https://vimeo.com/1236877598/37d5947b29',
  },
  {
    id: 'bari-ref-catanzaro',
    title: {
      en: 'Bari vs Catanzaro 1–1',
      it: 'Bari vs Catanzaro 1–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 9',
      it: 'Primavera 2 · Giornata 9',
    },
    score: '1–1',
    date: '2026-11-21',
    videoFile: 'https://vimeo.com/1249167781/2c2960c8de',
  },
  {
    id: 'bari-ref-pisa',
    title: {
      en: 'Pisa vs Bari 1–2',
      it: 'Pisa vs Bari 1–2',
    },
    competition: {
      en: 'Primavera 2 · Matchday 10',
      it: 'Primavera 2 · Giornata 10',
    },
    score: '1–2',
    date: '2026-11-24',
    videoFile: 'https://vimeo.com/1250467789/c6369f5be6',
  },
  {
    id: 'bari-ref-spezia',
    title: {
      en: 'Spezia vs Bari 3–4',
      it: 'Spezia vs Bari 3–4',
    },
    competition: {
      en: 'Primavera 2 · Matchday 10',
      it: 'Primavera 2 · Giornata 10',
    },
    score: '3–4',
    date: '2026-11-28',
    videoFile: 'https://vimeo.com/1250987720/24e53476c0',
  },
] as const;

const bariStudioReports = [
  {
    id: 'bari-studio-report',
    title: {
      en: 'Studio Bari',
      it: 'Studio Bari',
    },
    description: {
      en: 'Opposition studio report for our first league meeting (Avversari → Studio Report).',
      it: 'Studio report avversario per il primo scontro di campionato (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1236350398/bbbe7d7a75',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
];

const bariCoppaStudioReports = [
  {
    id: 'bari-coppa-studio-report',
    title: {
      en: 'Studio Bari (Coppa Italia)',
      it: 'Studio Bari (Coppa Italia)',
    },
    description: {
      en: 'Opposition studio report for Coppa Italia Round of 32 (Avversari → Studio Report).',
      it: 'Studio report avversario per i Sedicesimi di Coppa Italia (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1251490226/71cbc4f87c',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
];

attachReferencePack(
  'bari',
  '2026-10-17_campionato-bari-vs-u19',
  [...bariReferenceMatches],
  [...bariStudioReports]
);

/** Coppa Italia Round of 32 — 2 Dec 2026: Coppa studio + recent reference tapes. */
attachReferencePack(
  'bari',
  '2026-12-02_coppa-italia-u19-vs-bari',
  [...bariReferenceMatches],
  [...bariCoppaStudioReports]
);

attachReferencePack('villarreal', '2026-10-13_uyl-villarreal-vs-u19', [
  {
    id: 'villarreal-ref-castellon',
    title: {
      en: 'Villarreal vs Castellón 4–1',
      it: 'Villarreal vs Castellón 4–1',
    },
    competition: {
      en: 'Reference',
      it: 'Riferimento',
    },
    score: '4–1',
    videoFile: 'https://vimeo.com/1234860406/e1b875d5e4',
  },
  {
    id: 'villarreal-ref-murcia',
    title: {
      en: 'Villarreal vs Murcia 2–1',
      it: 'Villarreal vs Murcia 2–1',
    },
    competition: {
      en: 'Reference',
      it: 'Riferimento',
    },
    score: '2–1',
    videoFile: 'https://vimeo.com/1230868725/0e86e46065',
  },
  {
    id: 'villarreal-ref-elche',
    title: {
      en: 'Villarreal vs Elche 0–3',
      it: 'Villarreal vs Elche 0–3',
    },
    competition: {
      en: 'Reference',
      it: 'Riferimento',
    },
    score: '0–3',
    videoFile: 'https://vimeo.com/1230868731/d15bad2661',
  },
  {
    id: 'villarreal-ref-dortmund',
    title: {
      en: 'Borussia Dortmund vs Villarreal 2–3',
      it: 'Borussia Dortmund vs Villarreal 2–3',
    },
    competition: {
      en: 'Reference',
      it: 'Riferimento',
    },
    score: '2–3',
    videoFile: 'https://vimeo.com/1230868736/4cb23ac504',
  },
], [
  {
    id: 'villarreal-studio-report',
    title: {
      en: 'Studio Villarreal',
      it: 'Studio Villarreal',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1235111245/81b9fadd69',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

attachReferencePack(
  'bodo-glimt',
  '2026-10-20_uyl-u19-vs-bodo-glimt',
  [
    {
      id: 'bodo-ref-bayern',
      title: {
        en: 'Bayern Munich vs Bodø/Glimt 5–1',
        it: 'Bayern Monaco vs Bodø/Glimt 5–1',
      },
      competition: {
        en: 'Reference',
        it: 'Riferimento',
      },
      score: '5–1',
      videoFile: 'https://vimeo.com/1233037991/104b28fbfe',
    },
    {
      id: 'bodo-ref-bvb',
      title: {
        en: 'Bodø/Glimt vs Borussia Dortmund 0–5',
        it: 'Bodø/Glimt vs Borussia Dortmund 0–5',
      },
      competition: {
        en: 'Reference',
        it: 'Riferimento',
      },
      score: '0–5',
      videoFile: 'https://vimeo.com/1236007680/e9ec2c549c',
    },
  ],
  [
    {
      id: 'bodo-studio-report',
      title: {
        en: 'Studio Bodø/Glimt',
        it: 'Studio Bodø/Glimt',
      },
      description: {
        en: 'Opposition studio report (Avversari → Studio Report).',
        it: 'Studio report avversario (Avversari → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1237225036/b2fc9bbaf5',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
  ]
);

attachReferencePack(
  'monopoli',
  '2026-10-31_campionato-monopoli-vs-u19',
  [
    {
      id: 'monopoli-ref-ascoli',
      title: {
        en: 'Ascoli vs Monopoli 0–2',
        it: 'Ascoli vs Monopoli 0–2',
      },
      competition: {
        en: 'Primavera 2 · Matchday 6',
        it: 'Primavera 2 · Giornata 6',
      },
      score: '0–2',
      date: '2026-10-24',
      videoFile: 'https://vimeo.com/1239270820/7b70199d35',
    },
    {
      id: 'monopoli-ref-benevento',
      title: {
        en: 'Monopoli vs Benevento 2–2',
        it: 'Monopoli vs Benevento 2–2',
      },
      competition: {
        en: 'Primavera 2 · Matchday 5',
        it: 'Primavera 2 · Giornata 5',
      },
      score: '2–2',
      date: '2026-10-17',
      videoFile: 'https://vimeo.com/1237874247/1c2787edc8',
    },
    {
      id: 'monopoli-ref-spezia',
      title: {
        en: 'Spezia vs Monopoli 0–2',
        it: 'Spezia vs Monopoli 0–2',
      },
      competition: {
        en: 'Primavera 2 · Matchday 4',
        it: 'Primavera 2 · Giornata 4',
      },
      score: '0–2',
      date: '2026-10-10',
      videoFile: 'https://vimeo.com/1235994929/30860268db',
    },
    {
      id: 'monopoli-ref-pescara',
      title: {
        en: 'Monopoli vs Pescara 2–2',
        it: 'Monopoli vs Pescara 2–2',
      },
      competition: {
        en: 'Primavera 2 · Matchday 3',
        it: 'Primavera 2 · Giornata 3',
      },
      score: '2–2',
      date: '2026-09-19',
      videoFile: 'https://vimeo.com/1250592459/2aec015d4e',
    },
  ],
  [
    {
      id: 'monopoli-studio-report',
      title: {
        en: 'Studio Monopoli',
        it: 'Studio Monopoli',
      },
      description: {
        en: 'Opposition studio report (Avversari → Studio Report).',
        it: 'Studio report avversario (Avversari → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1241228015/386c5aec76',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
  ]
);

const ascoliReferenceMatches = [
  {
    id: 'ascoli-ref-spezia',
    title: {
      en: 'Ascoli vs Spezia',
      it: 'Ascoli vs Spezia',
    },
    competition: {
      en: 'Reference · First leg',
      it: 'Riferimento · Andata',
    },
    videoFile: 'https://vimeo.com/1225049015/95b818e419',
  },
  {
    id: 'ascoli-ref-bari',
    title: {
      en: 'Bari vs Ascoli',
      it: 'Bari vs Ascoli',
    },
    competition: {
      en: 'Primavera 2 · Matchday 2',
      it: 'Primavera 2 · Giornata 2',
    },
    videoFile: 'https://vimeo.com/1226442948/3870ec7bac',
  },
  {
    id: 'ascoli-ref-salernitana',
    title: {
      en: 'Salernitana vs Ascoli 1–0',
      it: 'Salernitana vs Ascoli 1–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 13',
      it: 'Primavera 2 · Giornata 13',
    },
    score: '1–0',
    date: '2026-12-19',
    videoFile: 'https://vimeo.com/1256882261/5c32670f7e',
  },
];

const ascoliStudioReports = [
  {
    id: 'ascoli-studio-report',
    title: {
      en: 'Studio Ascoli',
      it: 'Studio Ascoli',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1228007586/b5ac126223',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
];

attachReferencePack(
  'ascoli',
  '2026-09-19_campionato-ascoli-vs-u19',
  [...ascoliReferenceMatches],
  [...ascoliStudioReports]
);

attachReferencePack(
  'ascoli',
  '2027-01-30_campionato-u19-vs-ascoli',
  [...ascoliReferenceMatches],
  [...ascoliStudioReports]
);

const salernitanaReferenceMatches = [
  {
    id: 'salernitana-ref-frosinone',
    title: {
      en: 'Frosinone vs Salernitana 1–1',
      it: 'Frosinone vs Salernitana 1–1',
    },
    competition: {
      en: 'Primavera 2 · Matchday 12',
      it: 'Primavera 2 · Giornata 12',
    },
    score: '1–1',
    date: '2026-12-12',
    videoFile: 'https://vimeo.com/1256883215/c7d3db0845',
  },
  {
    id: 'salernitana-ref-ascoli',
    title: {
      en: 'Salernitana vs Ascoli 1–0',
      it: 'Salernitana vs Ascoli 1–0',
    },
    competition: {
      en: 'Primavera 2 · Matchday 13',
      it: 'Primavera 2 · Giornata 13',
    },
    score: '1–0',
    date: '2026-12-19',
    videoFile: 'https://vimeo.com/1256882261/5c32670f7e',
  },
];

attachReferencePack(
  'salernitana',
  '2027-01-16_campionato-u19-vs-salernitana',
  [...salernitanaReferenceMatches]
);

attachReferencePack(
  'salernitana',
  '2027-04-17_campionato-salernitana-vs-u19',
  [...salernitanaReferenceMatches]
);

attachReferencePack('porto', '2026-11-04_uyl-porto-vs-u19', [
  {
    id: 'porto-ref-man-city',
    title: {
      en: 'Porto vs Manchester City 3–1',
      it: 'Porto vs Manchester City 3–1',
    },
    competition: {
      en: 'UEFA Youth League reference',
      it: 'Riferimento UEFA Youth League',
    },
    score: '3–1',
    videoFile: 'https://vimeo.com/1225051128/cd33c8c29e',
  },
  {
    id: 'porto-ref-braga',
    title: {
      en: 'SC Braga vs Porto 2–4',
      it: 'SC Braga vs Porto 2–4',
    },
    competition: {
      en: 'UEFA Youth League reference',
      it: 'Riferimento UEFA Youth League',
    },
    score: '2–4',
    videoFile: 'https://vimeo.com/1235987474/ada586d7c0',
  },
  {
    id: 'porto-ref-psv',
    title: {
      en: 'Porto vs PSV 3–1',
      it: 'Porto vs PSV 3–1',
    },
    competition: {
      en: 'UEFA Youth League reference',
      it: 'Riferimento UEFA Youth League',
    },
    score: '3–1',
    videoFile: 'https://vimeo.com/1239477870/8e604367d7',
  },
  {
    id: 'porto-ref-real-betis',
    title: {
      en: 'Real Betis vs Porto 5–0',
      it: 'Real Betis vs Porto 5–0',
    },
    competition: {
      en: 'UEFA Youth League reference',
      it: 'Riferimento UEFA Youth League',
    },
    score: '5–0',
    videoFile: 'https://vimeo.com/1239477871/7ce8b1b173',
  },
],
[
  {
    id: 'porto-studio-report',
    title: {
      en: 'Studio Porto',
      it: 'Studio Porto',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1242352327/c45e162a20',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

attachReferencePack(
  'man-city',
  '2026-11-24_uyl-man-city-vs-u19',
  [
    {
      id: 'man-city-ref-port-vale',
      title: {
        en: 'Port Vale vs Manchester City 5–0',
        it: 'Port Vale vs Manchester City 5–0',
      },
      competition: {
        en: 'UEFA Youth League reference',
        it: 'Riferimento UEFA Youth League',
      },
      score: '5–0',
      date: '2026-11-12',
      videoFile: 'https://vimeo.com/1246321511/1ff897bf94',
    },
    {
      id: 'man-city-ref-leipzig',
      title: {
        en: 'RB Leipzig vs Manchester City 1–2',
        it: 'RB Leipzig vs Manchester City 1–2',
      },
      competition: {
        en: 'UEFA Youth League reference',
        it: 'Riferimento UEFA Youth League',
      },
      score: '1–2',
      date: '2026-11-08',
      videoFile: 'https://vimeo.com/1244937094/70177835be',
    },
    {
      id: 'man-city-ref-aek',
      title: {
        en: 'Manchester City vs AEK Athens 1–1',
        it: 'Manchester City vs AEK Athens 1–1',
      },
      competition: {
        en: 'UEFA Youth League reference',
        it: 'Riferimento UEFA Youth League',
      },
      score: '1–1',
      videoFile: 'https://vimeo.com/1240759240/57eeb8eda5',
    },
    {
      id: 'man-city-ref-psg',
      title: {
        en: 'Manchester City vs PSG 0–2',
        it: 'Manchester City vs PSG 0–2',
      },
      competition: {
        en: 'UEFA Youth League reference',
        it: 'Riferimento UEFA Youth League',
      },
      score: '0–2',
      videoFile: 'https://vimeo.com/1240759239/ff8a17036b',
    },
    {
      id: 'man-city-ref-porto',
      title: {
        en: 'Porto vs Manchester City 3–1',
        it: 'Porto vs Manchester City 3–1',
      },
      competition: {
        en: 'UEFA Youth League reference',
        it: 'Riferimento UEFA Youth League',
      },
      score: '3–1',
      videoFile: 'https://vimeo.com/1225051128/cd33c8c29e',
    },
  ],
  [
    {
      id: 'man-city-studio-report',
      title: {
        en: 'Studio City',
        it: 'Studio City',
      },
      description: {
        en: 'Opposition studio report (Avversari → Studio Report).',
        it: 'Studio report avversario (Avversari → Studio Report).',
      },
      videoFile: 'https://vimeo.com/1247811311/14dee2f513',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
  ],
);

attachReferencePack('club-brugge', '2026-12-08_uyl-u19-vs-club-brugge', [
  {
    id: 'brugge-ref-lens',
    title: {
      en: 'Club Brugge vs Lens 4–2',
      it: 'Club Brugge vs Lens 4–2',
    },
    competition: {
      en: 'UEFA Youth League · Matchday 3',
      it: 'UEFA Youth League · Giornata 3',
    },
    score: '4–2',
    date: '2026-10-20',
    videoFile: 'https://vimeo.com/1250582434/9eb54df2ba',
  },
  {
    id: 'brugge-ref-inter',
    title: {
      en: 'Inter vs Club Brugge 1–1',
      it: 'Inter vs Club Brugge 1–1',
    },
    competition: {
      en: 'UEFA Youth League reference',
      it: 'Riferimento UEFA Youth League',
    },
    score: '1–1',
    videoFile: 'https://vimeo.com/1235985370/b1003a19f9',
  },
  {
    id: 'brugge-ref-liverpool',
    title: {
      en: 'Club Brugge vs Liverpool 4–3',
      it: 'Club Brugge vs Liverpool 4–3',
    },
    competition: {
      en: 'UEFA Youth League · Matchday 5',
      it: 'UEFA Youth League · Giornata 5',
    },
    score: '4–3',
    date: '2026-11-25',
    videoFile: 'https://vimeo.com/1251677408/6d037843b8',
  },
  {
    id: 'brugge-ref-psv',
    title: {
      en: 'PSV vs Club Brugge 3–2',
      it: 'PSV vs Club Brugge 3–2',
    },
    competition: {
      en: 'UEFA Youth League · Matchday 4',
      it: 'UEFA Youth League · Giornata 4',
    },
    score: '3–2',
    date: '2026-11-04',
    videoFile: 'https://vimeo.com/1252651481/bc41677e36',
  },
], [
  {
    id: 'brugge-studio-report',
    title: {
      en: 'Studio Club Brugge',
      it: 'Studio Club Brugge',
    },
    description: {
      en: 'Opposition studio report (Avversari → Studio Report).',
      it: 'Studio report avversario (Avversari → Studio Report).',
    },
    videoFile: 'https://vimeo.com/1253100198/e1f1fa846c',
    tags: ['vimeo', 'opposition', 'studio-report'],
  },
]);

attachReferencePack(
  'arsenal',
  '2026-09-09_uyl-u19-vs-arsenal',
  [
    {
      id: 'arsenal-ref-palace',
      title: {
        en: 'Arsenal vs Crystal Palace 1–1',
        it: 'Arsenal vs Crystal Palace 1–1',
      },
      competition: {
        en: 'Premier League 2',
        it: 'Premier League 2',
      },
      score: '1–1',
      videoFile: 'https://vimeo.com/1224049897/cdb30b3351',
    },
    {
      id: 'arsenal-ref-barnet',
      title: {
        en: 'Barnet vs Arsenal 5–1',
        it: 'Barnet vs Arsenal 5–1',
      },
      competition: {
        en: 'Reference',
        it: 'Riferimento',
      },
      score: '5–1',
      videoFile: 'https://vimeo.com/1223839016/ff3b231d33',
    },
    {
      id: 'arsenal-ref-bayern',
      title: {
        en: 'Arsenal vs Bayern 4–2',
        it: 'Arsenal vs Bayern 4–2',
      },
      competition: {
        en: 'Reference',
        it: 'Riferimento',
      },
      score: '4–2',
      videoFile: 'https://vimeo.com/1223838643/18bc3e6c10',
    },
  ],
  [
    {
      id: 'arsenal-studio-attacco-piazzati',
      title: {
        en: 'Arsenal Studio — Attack & Set Pieces',
        it: 'Arsenal Studio — Attacco e Piazzati',
      },
      description: {
        en: 'Opposition studio report: attacking phase and set pieces.',
        it: 'Studio report avversario: fase offensiva e palle inattive.',
      },
      videoFile: 'https://vimeo.com/1224890071/72edc06eb5',
      tags: ['vimeo', 'opposition', 'studio-report'],
    },
    {
      id: 'arsenal-studio-gk',      title: {
        en: 'Team Studio Arsenal (GK)',
        it: 'Team Studio Arsenal (GK)',
      },
      description: {
        en: 'Goalkeeper opposition studio.',
        it: 'Studio avversario portieri.',
      },
      videoFile: 'https://vimeo.com/1224464415/28961f4b09',
      tags: ['vimeo', 'opposition', 'studio-report', 'goalkeeper'],
    },
    {
      id: 'arsenal-annous-rigori',
      title: {
        en: 'Annous — Penalties',
        it: 'Annous — Rigori',
      },
      description: {
        en: 'Penalty clips (Annous).',
        it: 'Clip sui rigori (Annous).',
      },
      videoFile: 'https://vimeo.com/1224464440/56bc805fef',
      tags: ['vimeo', 'opposition', 'set-piece'],
    },
  ]
);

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


{
  /* __MANCITY_SET_PIECE_CLIPS__ */
  const manCitySp = OPPONENTS.find((o) => o.id === 'man-city');
  if (manCitySp) {
    manCitySp.clips = [
      ...manCitySp.clips,
      {"id":"mancity-sp-attackingcorners-1247805525","title":{"en":"Corner 1 · Tyrone Samba - Inswinger pen a","it":"Angolo 1 · Tyrone Samba - Inswinger pen a"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 8:21 · Tyrone Samba - Inswinger pen a","it":"Palle inattive Man City · Vimeo Offensivi · 8:21 · Tyrone Samba - Inswinger pen a"},"videoFile":"https://vimeo.com/1247805525/faca7e341a","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805520","title":{"en":"Corner 2 · Mcaidoo - Inswinger far post","it":"Angolo 2 · Mcaidoo - Inswinger far post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 14:17 · Mcaidoo - Inswinger far post","it":"Palle inattive Man City · Vimeo Offensivi · 14:17 · Mcaidoo - Inswinger far post"},"videoFile":"https://vimeo.com/1247805520/e54d5104fa","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805516","title":{"en":"Corner 3 · Gorman - Outswinger near post","it":"Angolo 3 · Gorman - Outswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 22:00 · Gorman - Outswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 22:00 · Gorman - Outswinger near post"},"videoFile":"https://vimeo.com/1247805516/817155b0fa","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805491","title":{"en":"Corner 4 · Parker - Inswinger 6 yard box","it":"Angolo 4 · Parker - Inswinger 6 yard box"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 23:27 · Parker - Inswinger 6 yard box","it":"Palle inattive Man City · Vimeo Offensivi · 23:27 · Parker - Inswinger 6 yard box"},"videoFile":"https://vimeo.com/1247805491/3245db9574","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805476","title":{"en":"Corner 5 · Gorman - Inswinger 6 yard box","it":"Angolo 5 · Gorman - Inswinger 6 yard box"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 30:22 · Gorman - Inswinger 6 yard box","it":"Palle inattive Man City · Vimeo Offensivi · 30:22 · Gorman - Inswinger 6 yard box"},"videoFile":"https://vimeo.com/1247805476/b68583e97e","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805249","title":{"en":"Free kick 1 · Mcaidoo - Inswinger penalty ar","it":"Punizione 1 · Mcaidoo - Inswinger penalty ar"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 31:47 · Mcaidoo - Inswinger penalty ar","it":"Palle inattive Man City · Vimeo Offensivi · 31:47 · Mcaidoo - Inswinger penalty ar"},"videoFile":"https://vimeo.com/1247805249/9f950e54c0","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805472","title":{"en":"Corner 6 · Mcaidoo - Inswinger near post","it":"Angolo 6 · Mcaidoo - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 31:58 · Mcaidoo - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 31:58 · Mcaidoo - Inswinger near post"},"videoFile":"https://vimeo.com/1247805472/c9aa18eaf6","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805463","title":{"en":"Corner 7 · Mcaidoo - Inswinger near post","it":"Angolo 7 · Mcaidoo - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 32:05 · Mcaidoo - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 32:05 · Mcaidoo - Inswinger near post"},"videoFile":"https://vimeo.com/1247805463/028ea1649d","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805462","title":{"en":"Corner 8 · Mcaidoo - Inswinger near post","it":"Angolo 8 · Mcaidoo - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 32:43 · Mcaidoo - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 32:43 · Mcaidoo - Inswinger near post"},"videoFile":"https://vimeo.com/1247805462/ae8a820b3d","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805229","title":{"en":"Free kick 2 · Gorman - Short","it":"Punizione 2 · Gorman - Short"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 35:23 · Gorman - Short","it":"Palle inattive Man City · Vimeo Offensivi · 35:23 · Gorman - Short"},"videoFile":"https://vimeo.com/1247805229/ede9f9f305","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805222","title":{"en":"Free kick 3 · Gorman - Inswinger far post","it":"Punizione 3 · Gorman - Inswinger far post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 40:35 · Gorman - Inswinger far post","it":"Palle inattive Man City · Vimeo Offensivi · 40:35 · Gorman - Inswinger far post"},"videoFile":"https://vimeo.com/1247805222/0a0cb20df6","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805436","title":{"en":"Corner 9 · Gorman - Inswinger near post","it":"Angolo 9 · Gorman - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 41:28 · Gorman - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 41:28 · Gorman - Inswinger near post"},"videoFile":"https://vimeo.com/1247805436/6937e86589","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805218","title":{"en":"Free kick 4 · Mcaidoo - inswinger to penaty","it":"Punizione 4 · Mcaidoo - inswinger to penaty"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 47:49 · Mcaidoo - inswinger to penaty","it":"Palle inattive Man City · Vimeo Offensivi · 47:49 · Mcaidoo - inswinger to penaty"},"videoFile":"https://vimeo.com/1247805218/a0c38e4911","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805179","title":{"en":"Free kick 5 · Braithwaite - Sho0rt","it":"Punizione 5 · Braithwaite - Sho0rt"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 47:52 · Braithwaite - Sho0rt","it":"Palle inattive Man City · Vimeo Offensivi · 47:52 · Braithwaite - Sho0rt"},"videoFile":"https://vimeo.com/1247805179/767b0fa306","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805433","title":{"en":"Corner 10 · Tyrone Samba - Inswinger near","it":"Angolo 10 · Tyrone Samba - Inswinger near"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 48:32 · Tyrone Samba - Inswinger near","it":"Palle inattive Man City · Vimeo Offensivi · 48:32 · Tyrone Samba - Inswinger near"},"videoFile":"https://vimeo.com/1247805433/78cb00ede8","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805425","title":{"en":"Corner 11 · Parker - Inswinger far post","it":"Angolo 11 · Parker - Inswinger far post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 48:45 · Parker - Inswinger far post","it":"Palle inattive Man City · Vimeo Offensivi · 48:45 · Parker - Inswinger far post"},"videoFile":"https://vimeo.com/1247805425/0bf431c8c3","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805420","title":{"en":"Corner 12 · Parker - short","it":"Angolo 12 · Parker - short"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 51:09 · Parker - short","it":"Palle inattive Man City · Vimeo Offensivi · 51:09 · Parker - short"},"videoFile":"https://vimeo.com/1247805420/f931b82b4e","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805183","title":{"en":"Free kick 6 · Gorman - Outswinger penalty ar","it":"Punizione 6 · Gorman - Outswinger penalty ar"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 51:49 · Gorman - Outswinger penalty ar","it":"Palle inattive Man City · Vimeo Offensivi · 51:49 · Gorman - Outswinger penalty ar"},"videoFile":"https://vimeo.com/1247805183/5e56232042","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805399","title":{"en":"Corner 13 · Gorman - Outswinger near post","it":"Angolo 13 · Gorman - Outswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 54:59 · Gorman - Outswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 54:59 · Gorman - Outswinger near post"},"videoFile":"https://vimeo.com/1247805399/4f7c3ee9df","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805390","title":{"en":"Corner 14 · Tyrone Samba - Inswinger near","it":"Angolo 14 · Tyrone Samba - Inswinger near"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 57:15 · Tyrone Samba - Inswinger near","it":"Palle inattive Man City · Vimeo Offensivi · 57:15 · Tyrone Samba - Inswinger near"},"videoFile":"https://vimeo.com/1247805390/98df5e0988","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805181","title":{"en":"Free kick 7 · Braithwaite - Short","it":"Punizione 7 · Braithwaite - Short"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 62:42 · Braithwaite - Short","it":"Palle inattive Man City · Vimeo Offensivi · 62:42 · Braithwaite - Short"},"videoFile":"https://vimeo.com/1247805181/c23d08b608","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805339","title":{"en":"Corner 15 · Tyrone Samba - short","it":"Angolo 15 · Tyrone Samba - short"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 66:07 · Tyrone Samba - short","it":"Palle inattive Man City · Vimeo Offensivi · 66:07 · Tyrone Samba - short"},"videoFile":"https://vimeo.com/1247805339/ae6427d449","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805336","title":{"en":"Corner 16 · Mcaidoo - Inswinger near post","it":"Angolo 16 · Mcaidoo - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 68:03 · Mcaidoo - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 68:03 · Mcaidoo - Inswinger near post"},"videoFile":"https://vimeo.com/1247805336/633609f5ab","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805333","title":{"en":"Corner 17 · Midwood - Inswinger near post","it":"Angolo 17 · Midwood - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 78:21 · Midwood - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 78:21 · Midwood - Inswinger near post"},"videoFile":"https://vimeo.com/1247805333/c158b885b0","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805332","title":{"en":"Corner 18 · Parker - Inswinger near post","it":"Angolo 18 · Parker - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 83:11 · Parker - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 83:11 · Parker - Inswinger near post"},"videoFile":"https://vimeo.com/1247805332/ff0f520eaa","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingfreekicks-1247805182","title":{"en":"Free kick 8 · Felix Samba - Outswinger far p","it":"Punizione 8 · Felix Samba - Outswinger far p"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 111:21 · Felix Samba - Outswinger far p","it":"Palle inattive Man City · Vimeo Offensivi · 111:21 · Felix Samba - Outswinger far p"},"videoFile":"https://vimeo.com/1247805182/87a173f4bf","section":"attacking-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805286","title":{"en":"Corner 19 · Wain - Inswinger near post","it":"Angolo 19 · Wain - Inswinger near post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 111:39 · Wain - Inswinger near post","it":"Palle inattive Man City · Vimeo Offensivi · 111:39 · Wain - Inswinger near post"},"videoFile":"https://vimeo.com/1247805286/f7faed7135","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-attackingcorners-1247805264","title":{"en":"Corner 20 · Houlihan - Inswinger far post","it":"Angolo 20 · Houlihan - Inswinger far post"},"comments":{"en":"Man City set pieces · Vimeo Offensivi · 112:46 · Houlihan - Inswinger far post","it":"Palle inattive Man City · Vimeo Offensivi · 112:46 · Houlihan - Inswinger far post"},"videoFile":"https://vimeo.com/1247805264/9db629d9e9","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingfreekicks-1247805726","title":{"en":"Defending free kick 1","it":"Punizione subita 1"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 10:07","it":"Palle inattive Man City · Vimeo Difensivi · 10:07"},"videoFile":"https://vimeo.com/1247805726/a682418458","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805835","title":{"en":"Defending corner 1","it":"Angolo subito 1"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 13:09","it":"Palle inattive Man City · Vimeo Difensivi · 13:09"},"videoFile":"https://vimeo.com/1247805835/769c42d200","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805573","title":{"en":"Defending corner 2","it":"Angolo subito 2"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 22:57","it":"Palle inattive Man City · Vimeo Difensivi · 22:57"},"videoFile":"https://vimeo.com/1247805573/bb0d4578c7","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingfreekicks-1247805707","title":{"en":"Defending free kick 2","it":"Punizione subita 2"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 39:08","it":"Palle inattive Man City · Vimeo Difensivi · 39:08"},"videoFile":"https://vimeo.com/1247805707/9f592d2d0b","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805566","title":{"en":"Defending corner 3","it":"Angolo subito 3"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 44:25","it":"Palle inattive Man City · Vimeo Difensivi · 44:25"},"videoFile":"https://vimeo.com/1247805566/40429a7531","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805558","title":{"en":"Defending corner 4","it":"Angolo subito 4"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 44:51","it":"Palle inattive Man City · Vimeo Difensivi · 44:51"},"videoFile":"https://vimeo.com/1247805558/f1a6231985","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805524","title":{"en":"Defending corner 5","it":"Angolo subito 5"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 45:33","it":"Palle inattive Man City · Vimeo Difensivi · 45:33"},"videoFile":"https://vimeo.com/1247805524/393a434e52","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805823","title":{"en":"Defending corner 6","it":"Angolo subito 6"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 50:05","it":"Palle inattive Man City · Vimeo Difensivi · 50:05"},"videoFile":"https://vimeo.com/1247805823/f9c7698ab2","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingfreekicks-1247805696","title":{"en":"Defending free kick 3","it":"Punizione subita 3"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 53:00","it":"Palle inattive Man City · Vimeo Difensivi · 53:00"},"videoFile":"https://vimeo.com/1247805696/f8ad95a178","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805793","title":{"en":"Defending corner 7","it":"Angolo subito 7"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 54:56","it":"Palle inattive Man City · Vimeo Difensivi · 54:56"},"videoFile":"https://vimeo.com/1247805793/2336dd77fe","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805792","title":{"en":"Defending corner 8","it":"Angolo subito 8"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 73:41","it":"Palle inattive Man City · Vimeo Difensivi · 73:41"},"videoFile":"https://vimeo.com/1247805792/c5db21175b","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805782","title":{"en":"Defending corner 9","it":"Angolo subito 9"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 81:59","it":"Palle inattive Man City · Vimeo Difensivi · 81:59"},"videoFile":"https://vimeo.com/1247805782/fdbd6241ac","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingfreekicks-1247805675","title":{"en":"Defending free kick 4","it":"Punizione subita 4"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 84:25","it":"Palle inattive Man City · Vimeo Difensivi · 84:25"},"videoFile":"https://vimeo.com/1247805675/0733948aea","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingfreekicks-1247805582","title":{"en":"Defending free kick 5","it":"Punizione subita 5"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 92:23","it":"Palle inattive Man City · Vimeo Difensivi · 92:23"},"videoFile":"https://vimeo.com/1247805582/0e887cb73e","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"mancity-sp-defendingcorners-1247805773","title":{"en":"Defending corner 10","it":"Angolo subito 10"},"comments":{"en":"Man City set pieces · Vimeo Difensivi · 102:09","it":"Palle inattive Man City · Vimeo Difensivi · 102:09"},"videoFile":"https://vimeo.com/1247805773/7c4de659f8","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
    ];
  }
}



{
  /* __PERUGIA_GK_STRIKERS__ */
  const perugiaGk = OPPONENTS.find((o) => o.id === 'perugia');
  if (perugiaGk) {
    const vimeoGk = [
      {
        "id": "perugia-gk-agnissan",
        "name": "Agnissan",
        "number": 9,
        "shots": [],
        "clips": [
          {
            "id": "perugia-gk-agnissan-1247981286",
            "title": {
              "en": "20:18 · Finish",
              "it": "20:18 · Conclusione"
            },
            "videoFile": "https://vimeo.com/1247981286/01f03b5df6",
            "comments": {
              "en": "Perugia Tiri · Agnissan · 20:18",
              "it": "Perugia Tiri · Agnissan · 20:18"
            }
          },
          {
            "id": "perugia-gk-agnissan-1247981283",
            "title": {
              "en": "70:56 · Build-up finish · GOAL",
              "it": "70:56 · Conclusione da impostazione · GOL"
            },
            "videoFile": "https://vimeo.com/1247981283/d1a45149e2",
            "comments": {
              "en": "Perugia Tiri · Agnissan · 70:56 · GOAL",
              "it": "Perugia Tiri · Agnissan · 70:56 · GOL"
            }
          },
          {
            "id": "perugia-gk-agnissan-1247981282",
            "title": {
              "en": "75:29 · Build-up finish · GOAL",
              "it": "75:29 · Conclusione da impostazione · GOL"
            },
            "videoFile": "https://vimeo.com/1247981282/d0b4d5bb11",
            "comments": {
              "en": "Perugia Tiri · Agnissan · 75:29 · GOAL",
              "it": "Perugia Tiri · Agnissan · 75:29 · GOL"
            }
          },
          {
            "id": "perugia-gk-agnissan-1247981285",
            "title": {
              "en": "84:09 · Set-piece finish · GOAL",
              "it": "84:09 · Conclusione da piazzato · GOL"
            },
            "videoFile": "https://vimeo.com/1247981285/4bb453664c",
            "comments": {
              "en": "Perugia Tiri · Agnissan · 84:09 · GOAL",
              "it": "Perugia Tiri · Agnissan · 84:09 · GOL"
            }
          },
          {
            "id": "perugia-gk-agnissan-1247988201",
            "title": {
              "en": "Agnissan · 2-0",
              "it": "Agnissan · 2-0"
            },
            "videoFile": "https://vimeo.com/1247988201/cca82ff57b",
            "comments": {
              "en": "Perugia Tiri · Agnissan · 2-0",
              "it": "Perugia Tiri · Agnissan · 2-0"
            }
          },
          {
            "id": "perugia-gk-agnissan-1247982068",
            "title": {
              "en": "Agnissan · 5-0",
              "it": "Agnissan · 5-0"
            },
            "videoFile": "https://vimeo.com/1247982068/e0ac342ef3",
            "comments": {
              "en": "Perugia Tiri · Agnissan · 5-0",
              "it": "Perugia Tiri · Agnissan · 5-0"
            }
          },
          {
            "id": "perugia-gk-agnissan-1248037038",
            "title": {
              "en": "Elio Agnissan Studio",
              "it": "Studio Elio Agnissan"
            },
            "videoFile": "https://vimeo.com/1248037038/168d1b4cdf",
            "comments": {
              "en": "Perugia · individual Agnissan studio · 3:07",
              "it": "Perugia · studio individuale Agnissan · 3:07"
            }
          }
        ]
      },
      {
        "id": "perugia-gk-merico",
        "name": "Merico",
        "number": 7,
        "shots": [],
        "clips": [
          {
            "id": "perugia-gk-merico-1247982277",
            "title": {
              "en": "38:19 · Build-up finish",
              "it": "38:19 · Conclusione da costruzione"
            },
            "videoFile": "https://vimeo.com/1247982277/9791409e9b",
            "comments": {
              "en": "Perugia Tiri · Merico · 38:19",
              "it": "Perugia Tiri · Merico · 38:19"
            }
          },
          {
            "id": "perugia-gk-merico-1247982406",
            "title": {
              "en": "57:30 · Set-piece finish",
              "it": "57:30 · Conclusione da piazzato"
            },
            "videoFile": "https://vimeo.com/1247982406/059ca3d96a",
            "comments": {
              "en": "Perugia Tiri · Merico · 57:30",
              "it": "Perugia Tiri · Merico · 57:30"
            }
          },
          {
            "id": "perugia-gk-merico-1247982342",
            "title": {
              "en": "77:12 · Transition finish",
              "it": "77:12 · Conclusione da transizione"
            },
            "videoFile": "https://vimeo.com/1247982342/a1efd1f113",
            "comments": {
              "en": "Perugia Tiri · Merico · 77:12",
              "it": "Perugia Tiri · Merico · 77:12"
            }
          }
        ]
      },
      {
        "id": "perugia-gk-ciani",
        "name": "Ciani",
        "number": 11,
        "shots": [],
        "clips": [
          {
            "id": "perugia-gk-ciani-1247982813",
            "title": {
              "en": "34:02 · Build-up finish",
              "it": "34:02 · Conclusione da impostazione"
            },
            "videoFile": "https://vimeo.com/1247982813/95e4d0d7ad",
            "comments": {
              "en": "Perugia Tiri · Ciani · 34:02",
              "it": "Perugia Tiri · Ciani · 34:02"
            }
          },
          {
            "id": "perugia-gk-ciani-1247982472",
            "title": {
              "en": "40:06 · Transition finish",
              "it": "40:06 · Conclusione da transizione"
            },
            "videoFile": "https://vimeo.com/1247982472/d3055f6a3a",
            "comments": {
              "en": "Perugia Tiri · Ciani · 40:06",
              "it": "Perugia Tiri · Ciani · 40:06"
            }
          },
          {
            "id": "perugia-gk-ciani-1247982609",
            "title": {
              "en": "87:47 · Build-up finish",
              "it": "87:47 · Conclusione da impostazione"
            },
            "videoFile": "https://vimeo.com/1247982609/5229f4e708",
            "comments": {
              "en": "Perugia Tiri · Ciani · 87:47",
              "it": "Perugia Tiri · Ciani · 87:47"
            }
          }
        ]
      }
    ];
    // Keep the scouted shot maps; only attach the Vimeo clips by profile id.
    for (const v of vimeoGk) {
      const existing = perugiaGk.gkStrikers.find((p) => p.id === v.id);
      if (existing) existing.clips = v.clips;
      else perugiaGk.gkStrikers.push(v);
    }
  }
}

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


{
  /* __PERUGIA_SET_PIECE_CLIPS__ */
  const perugiaSp = OPPONENTS.find((o) => o.id === 'perugia');
  if (perugiaSp) {
    perugiaSp.clips = [
      ...perugiaSp.clips,
      {"id":"perugia-sp-attackingcorners-1245486755","title":{"en":"Corner 1","it":"Angolo 1"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 0:00","it":"Palle inattive Perugia · Vimeo Offensivi · 0:00"},"videoFile":"https://vimeo.com/1245486755/d518c53e23","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245486752","title":{"en":"Corner 2","it":"Angolo 2"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 0:00","it":"Palle inattive Perugia · Vimeo Offensivi · 0:00"},"videoFile":"https://vimeo.com/1245486752/0c4e49c4f0","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245486803","title":{"en":"Corner 3","it":"Angolo 3"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 3:10","it":"Palle inattive Perugia · Vimeo Offensivi · 3:10"},"videoFile":"https://vimeo.com/1245486803/2665b569f4","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245486953","title":{"en":"Corner 4","it":"Angolo 4"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 6:20","it":"Palle inattive Perugia · Vimeo Offensivi · 6:20"},"videoFile":"https://vimeo.com/1245486953/cbfe0d8f61","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487178","title":{"en":"Corner 5","it":"Angolo 5"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 15:28","it":"Palle inattive Perugia · Vimeo Offensivi · 15:28"},"videoFile":"https://vimeo.com/1245487178/b7e2680c5d","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487240","title":{"en":"Corner 6","it":"Angolo 6"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 17:33","it":"Palle inattive Perugia · Vimeo Offensivi · 17:33"},"videoFile":"https://vimeo.com/1245487240/fbf31e147b","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487284","title":{"en":"Corner 7","it":"Angolo 7"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 17:48","it":"Palle inattive Perugia · Vimeo Offensivi · 17:48"},"videoFile":"https://vimeo.com/1245487284/fd545aafc2","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487338","title":{"en":"Corner 8","it":"Angolo 8"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 19:17","it":"Palle inattive Perugia · Vimeo Offensivi · 19:17"},"videoFile":"https://vimeo.com/1245487338/190b14ee0d","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487417","title":{"en":"Corner 9","it":"Angolo 9"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 20:58","it":"Palle inattive Perugia · Vimeo Offensivi · 20:58"},"videoFile":"https://vimeo.com/1245487417/06a854f22d","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487420","title":{"en":"Corner 10","it":"Angolo 10"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 22:51","it":"Palle inattive Perugia · Vimeo Offensivi · 22:51"},"videoFile":"https://vimeo.com/1245487420/5c50f6f682","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487621","title":{"en":"Corner 11","it":"Angolo 11"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 24:35","it":"Palle inattive Perugia · Vimeo Offensivi · 24:35"},"videoFile":"https://vimeo.com/1245487621/9e36077285","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487632","title":{"en":"Corner 12","it":"Angolo 12"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 25:41","it":"Palle inattive Perugia · Vimeo Offensivi · 25:41"},"videoFile":"https://vimeo.com/1245487632/f0ac07d050","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487698","title":{"en":"Corner 13","it":"Angolo 13"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 26:12","it":"Palle inattive Perugia · Vimeo Offensivi · 26:12"},"videoFile":"https://vimeo.com/1245487698/381ed6e1ef","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487705","title":{"en":"Corner 14","it":"Angolo 14"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 26:43","it":"Palle inattive Perugia · Vimeo Offensivi · 26:43"},"videoFile":"https://vimeo.com/1245487705/20e63f2886","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245487986","title":{"en":"Corner 15","it":"Angolo 15"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 27:23","it":"Palle inattive Perugia · Vimeo Offensivi · 27:23"},"videoFile":"https://vimeo.com/1245487986/325e6dc578","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488003","title":{"en":"Corner 16","it":"Angolo 16"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 36:00","it":"Palle inattive Perugia · Vimeo Offensivi · 36:00"},"videoFile":"https://vimeo.com/1245488003/7a20196743","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488259","title":{"en":"Corner 17","it":"Angolo 17"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 36:22","it":"Palle inattive Perugia · Vimeo Offensivi · 36:22"},"videoFile":"https://vimeo.com/1245488259/2cdcfa8f53","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488380","title":{"en":"Corner 18","it":"Angolo 18"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 41:52","it":"Palle inattive Perugia · Vimeo Offensivi · 41:52"},"videoFile":"https://vimeo.com/1245488380/9862f17775","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488553","title":{"en":"Corner 19","it":"Angolo 19"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 42:31","it":"Palle inattive Perugia · Vimeo Offensivi · 42:31"},"videoFile":"https://vimeo.com/1245488553/6fd9ab30e6","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488580","title":{"en":"Corner 20","it":"Angolo 20"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 46:03","it":"Palle inattive Perugia · Vimeo Offensivi · 46:03"},"videoFile":"https://vimeo.com/1245488580/f941b245d0","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488703","title":{"en":"Corner 21","it":"Angolo 21"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 55:20","it":"Palle inattive Perugia · Vimeo Offensivi · 55:20"},"videoFile":"https://vimeo.com/1245488703/a7b9e97a4e","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488745","title":{"en":"Corner 22","it":"Angolo 22"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 57:30","it":"Palle inattive Perugia · Vimeo Offensivi · 57:30"},"videoFile":"https://vimeo.com/1245488745/9052fd2cf3","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488855","title":{"en":"Corner 23","it":"Angolo 23"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 57:46","it":"Palle inattive Perugia · Vimeo Offensivi · 57:46"},"videoFile":"https://vimeo.com/1245488855/b65c674678","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488931","title":{"en":"Corner 24","it":"Angolo 24"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 57:58","it":"Palle inattive Perugia · Vimeo Offensivi · 57:58"},"videoFile":"https://vimeo.com/1245488931/8860bb370c","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488950","title":{"en":"Corner 25","it":"Angolo 25"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 65:07","it":"Palle inattive Perugia · Vimeo Offensivi · 65:07"},"videoFile":"https://vimeo.com/1245488950/8e431916e3","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245488988","title":{"en":"Corner 26","it":"Angolo 26"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 65:53","it":"Palle inattive Perugia · Vimeo Offensivi · 65:53"},"videoFile":"https://vimeo.com/1245488988/3d4ac4e590","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489101","title":{"en":"Corner 27","it":"Angolo 27"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 72:30","it":"Palle inattive Perugia · Vimeo Offensivi · 72:30"},"videoFile":"https://vimeo.com/1245489101/66a8f7707f","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489120","title":{"en":"Corner 28","it":"Angolo 28"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 79:22","it":"Palle inattive Perugia · Vimeo Offensivi · 79:22"},"videoFile":"https://vimeo.com/1245489120/30712a5156","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489262","title":{"en":"Corner 29","it":"Angolo 29"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 80:09","it":"Palle inattive Perugia · Vimeo Offensivi · 80:09"},"videoFile":"https://vimeo.com/1245489262/45be682483","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489580","title":{"en":"Corner 30","it":"Angolo 30"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 80:39","it":"Palle inattive Perugia · Vimeo Offensivi · 80:39"},"videoFile":"https://vimeo.com/1245489580/9edc61b7b5","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489728","title":{"en":"Corner 31","it":"Angolo 31"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 82:10","it":"Palle inattive Perugia · Vimeo Offensivi · 82:10"},"videoFile":"https://vimeo.com/1245489728/4e76c2e427","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489752","title":{"en":"Corner 32","it":"Angolo 32"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 84:09","it":"Palle inattive Perugia · Vimeo Offensivi · 84:09"},"videoFile":"https://vimeo.com/1245489752/658468a2b4","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489761","title":{"en":"Corner 33","it":"Angolo 33"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 86:30","it":"Palle inattive Perugia · Vimeo Offensivi · 86:30"},"videoFile":"https://vimeo.com/1245489761/8ec694f292","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489769","title":{"en":"Corner 34","it":"Angolo 34"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 88:32","it":"Palle inattive Perugia · Vimeo Offensivi · 88:32"},"videoFile":"https://vimeo.com/1245489769/4f3b7378b0","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489951","title":{"en":"Corner 35","it":"Angolo 35"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 89:40","it":"Palle inattive Perugia · Vimeo Offensivi · 89:40"},"videoFile":"https://vimeo.com/1245489951/311706ffb8","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489959","title":{"en":"Corner 36","it":"Angolo 36"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 91:40","it":"Palle inattive Perugia · Vimeo Offensivi · 91:40"},"videoFile":"https://vimeo.com/1245489959/cf96a5880c","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245489964","title":{"en":"Corner 37","it":"Angolo 37"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 92:28","it":"Palle inattive Perugia · Vimeo Offensivi · 92:28"},"videoFile":"https://vimeo.com/1245489964/fa104251d2","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-attackingcorners-1245490004","title":{"en":"Corner 38","it":"Angolo 38"},"comments":{"en":"Perugia set pieces · Vimeo Offensivi · 97:09","it":"Palle inattive Perugia · Vimeo Offensivi · 97:09"},"videoFile":"https://vimeo.com/1245490004/e2c7b1a5c0","section":"attacking-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingfreekicks-1242570060","title":{"en":"Defending free kick 1","it":"Punizione subita 1"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 4:31","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 4:31"},"videoFile":"https://vimeo.com/1242570060/2cc7828614","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486081","title":{"en":"Defending corner 1","it":"Angolo subito 1"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 21:40","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 21:40"},"videoFile":"https://vimeo.com/1245486081/0955bc6dda","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486098","title":{"en":"Defending corner 2","it":"Angolo subito 2"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 25:53","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 25:53"},"videoFile":"https://vimeo.com/1245486098/bd4bc7abc9","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1242569586","title":{"en":"Defending corner 3","it":"Angolo subito 3"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 34:22","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 34:22"},"videoFile":"https://vimeo.com/1242569586/eae5a8a7fd","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245484896","title":{"en":"Defending corner 4","it":"Angolo subito 4"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Benevento · 37:51","it":"Palle inattive Perugia · Vimeo Difensivi · vs Benevento · 37:51"},"videoFile":"https://vimeo.com/1245484896/2731f5e777","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486118","title":{"en":"Defending corner 5","it":"Angolo subito 5"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 38:26","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 38:26"},"videoFile":"https://vimeo.com/1245486118/52251d0338","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingfreekicks-1242569965","title":{"en":"Defending free kick 2","it":"Punizione subita 2"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 40:17","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 40:17"},"videoFile":"https://vimeo.com/1242569965/3311dd2fa3","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245484898","title":{"en":"Defending corner 6","it":"Angolo subito 6"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Benevento · 45:06","it":"Palle inattive Perugia · Vimeo Difensivi · vs Benevento · 45:06"},"videoFile":"https://vimeo.com/1245484898/e6719e8f0a","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245484895","title":{"en":"Defending corner 7","it":"Angolo subito 7"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Benevento · 45:56","it":"Palle inattive Perugia · Vimeo Difensivi · vs Benevento · 45:56"},"videoFile":"https://vimeo.com/1245484895/b548ec2881","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245484897","title":{"en":"Defending corner 8","it":"Angolo subito 8"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Benevento · 45:56","it":"Palle inattive Perugia · Vimeo Difensivi · vs Benevento · 45:56"},"videoFile":"https://vimeo.com/1245484897/24e67d0040","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingfreekicks-1242569951","title":{"en":"Defending free kick 3","it":"Punizione subita 3"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 47:26","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 47:26"},"videoFile":"https://vimeo.com/1242569951/7fec5b475c","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245484955","title":{"en":"Defending corner 9","it":"Angolo subito 9"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Benevento · 48:46","it":"Palle inattive Perugia · Vimeo Difensivi · vs Benevento · 48:46"},"videoFile":"https://vimeo.com/1245484955/0c0d5bd315","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486312","title":{"en":"Defending corner 10","it":"Angolo subito 10"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 49:49","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 49:49"},"videoFile":"https://vimeo.com/1245486312/facc7f6925","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingfreekicks-1242569884","title":{"en":"Defending free kick 4","it":"Punizione subita 4"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 51:18","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 51:18"},"videoFile":"https://vimeo.com/1242569884/fc2c48cc30","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486366","title":{"en":"Defending corner 11","it":"Angolo subito 11"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 55:21","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 55:21"},"videoFile":"https://vimeo.com/1245486366/4f6647dff2","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1242569456","title":{"en":"Defending corner 12","it":"Angolo subito 12"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 62:42","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 62:42"},"videoFile":"https://vimeo.com/1242569456/6915954af0","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486370","title":{"en":"Defending corner 13","it":"Angolo subito 13"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 63:00","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 63:00"},"videoFile":"https://vimeo.com/1245486370/2b2ff224f0","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1242569425","title":{"en":"Defending corner 14","it":"Angolo subito 14"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 64:06","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 64:06"},"videoFile":"https://vimeo.com/1242569425/f77328513d","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245485056","title":{"en":"Defending corner 15","it":"Angolo subito 15"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Benevento · 74:04","it":"Palle inattive Perugia · Vimeo Difensivi · vs Benevento · 74:04"},"videoFile":"https://vimeo.com/1245485056/a0bca8440a","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1242569194","title":{"en":"Defending corner 16","it":"Angolo subito 16"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 77:26","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 77:26"},"videoFile":"https://vimeo.com/1242569194/ecee2ffe71","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingfreekicks-1242569796","title":{"en":"Defending free kick 5","it":"Punizione subita 5"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 85:44","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 85:44"},"videoFile":"https://vimeo.com/1242569796/4d67dc21a2","section":"defending-free-kicks","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486374","title":{"en":"Defending corner 17","it":"Angolo subito 17"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 87:00","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 87:00"},"videoFile":"https://vimeo.com/1245486374/a188f12e62","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486424","title":{"en":"Defending corner 18","it":"Angolo subito 18"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 87:29","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 87:29"},"videoFile":"https://vimeo.com/1245486424/cf7214fa64","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486569","title":{"en":"Defending corner 19","it":"Angolo subito 19"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 89:50","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 89:50"},"videoFile":"https://vimeo.com/1245486569/e4de8b88b3","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1242569685","title":{"en":"Defending corner 20","it":"Angolo subito 20"},"comments":{"en":"Perugia defending · reused from Frosinone Offensivi (vs Frosinone) · 90:10","it":"Perugia in difesa · da Frosinone Offensivi (vs Frosinone) · 90:10"},"videoFile":"https://vimeo.com/1242569685/8b26469c77","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {"id":"perugia-sp-defendingcorners-1245486571","title":{"en":"Defending corner 21","it":"Angolo subito 21"},"comments":{"en":"Perugia set pieces · Vimeo Difensivi · vs Pescara · 95:34","it":"Palle inattive Perugia · Vimeo Difensivi · vs Pescara · 95:34"},"videoFile":"https://vimeo.com/1245486571/a0e71981eb","section":"defending-corners","tags":["vimeo","opposition","set-piece"]},
      {
        id: 'perugia-midblock-difesa-sui-lati-1248038702',
        title: {
          en: 'Defending wide (for #10s and wingers)',
          it: 'Difesa sui lati (per trequartisti e ali)',
        },
        comments: {
          en: 'Perugia · how they defend the flanks · Studio Report · 1:58',
          it: 'Perugia · come difendono sulle fasce · Studio Report · 1:58',
        },
        videoFile: 'https://vimeo.com/1248038702/3e2c499a44',
        section: 'mid-block',
        tags: ['vimeo', 'opposition', 'wide-defence'],
      },
      {
        id: 'perugia-last30m-agnissan-studio-1248037038',
        title: {
          en: 'Elio Agnissan Studio',
          it: 'Studio Elio Agnissan',
        },
        comments: {
          en: 'Perugia · individual Agnissan studio · Studio Report · 3:07',
          it: 'Perugia · studio individuale Agnissan · Studio Report · 3:07',
        },
        videoFile: 'https://vimeo.com/1248037038/168d1b4cdf',
        section: 'last-30m',
        tags: ['vimeo', 'opposition', 'agnissan'],
      },
    ];
  }
}

/** Spezia set pieces (vs Napoli, 24 Oct 2026) — for Coppa Italia 28 Oct. Vimeo: Angoli / Punizioni / Falli Laterali Spezia. */
{
  const speziaSp = OPPONENTS.find((o) => o.id === "spezia");
  if (speziaSp) {
    speziaSp.clips = [
      ...speziaSp.clips,
      {
        id: "spezia-sp-corner-1239267842",
        title: { en: "Corner Spezia 1", it: "Angolo Spezia 1" },
        comments: { en: "Napoli vs Spezia, 24 Oct 2026", it: "Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239267842/31ff3b9af6",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-corner-1239267966",
        title: { en: "Corner Spezia 2", it: "Angolo Spezia 2" },
        comments: { en: "Napoli vs Spezia, 24 Oct 2026", it: "Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239267966/41d83a566f",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-corner-1239267844",
        title: { en: "Corner Spezia 3", it: "Angolo Spezia 3" },
        comments: { en: "Napoli vs Spezia, 24 Oct 2026", it: "Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239267844/5bbfb662b6",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-corner-1239267841",
        title: { en: "Corner Spezia 4", it: "Angolo Spezia 4" },
        comments: { en: "Napoli vs Spezia, 24 Oct 2026", it: "Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239267841/c860dbce6e",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-corner-1239267843",
        title: { en: "Corner Spezia 5", it: "Angolo Spezia 5" },
        comments: { en: "Napoli vs Spezia, 24 Oct 2026", it: "Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239267843/0526e30b75",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-fk-1239268732",
        title: { en: "Free kick Spezia 1", it: "Punizione Spezia 1" },
        comments: { en: "9' · Napoli vs Spezia, 24 Oct 2026", it: "9' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268732/d66830c1c5",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-fk-1239268774",
        title: { en: "Free kick Spezia 2", it: "Punizione Spezia 2" },
        comments: { en: "26' · Napoli vs Spezia, 24 Oct 2026", it: "26' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268774/b42862bb69",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-fk-1239268729",
        title: { en: "Free kick Spezia 3", it: "Punizione Spezia 3" },
        comments: { en: "34' · Napoli vs Spezia, 24 Oct 2026", it: "34' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268729/677f287e32",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-fk-1239268731",
        title: { en: "Free kick Spezia 4", it: "Punizione Spezia 4" },
        comments: { en: "44' · Napoli vs Spezia, 24 Oct 2026", it: "44' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268731/74279e1f57",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-fk-1239268730",
        title: { en: "Free kick Spezia 5", it: "Punizione Spezia 5" },
        comments: { en: "47' · Napoli vs Spezia, 24 Oct 2026", it: "47' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268730/038607b5eb",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-fk-1239268776",
        title: { en: "Free kick Spezia 6", it: "Punizione Spezia 6" },
        comments: { en: "48' · Napoli vs Spezia, 24 Oct 2026", it: "48' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268776/9e811f891a",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-throw-1239268811",
        title: { en: "Throw-in Spezia 1", it: "Fallo laterale Spezia 1" },
        comments: { en: "49' · Napoli vs Spezia, 24 Oct 2026", it: "49' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268811/db0c10d810",
        section: "attacking-throw-ins",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-throw-1239268800",
        title: { en: "Throw-in Spezia 2", it: "Fallo laterale Spezia 2" },
        comments: { en: "60' · Napoli vs Spezia, 24 Oct 2026", it: "60' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268800/d70ed2a3fb",
        section: "attacking-throw-ins",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "spezia-sp-throw-1239268799",
        title: { en: "Throw-in Spezia 3", it: "Fallo laterale Spezia 3" },
        comments: { en: "61' · Napoli vs Spezia, 24 Oct 2026", it: "61' · Napoli vs Spezia, 24 ott 2026" },
        videoFile: "https://vimeo.com/1239268799/badf1844ba",
        section: "attacking-throw-ins",
        tags: ["vimeo", "opposition", "set-piece"],
      },
    ];
  }
}

/** Monopoli set-piece clips (Vimeo folders Angolo / Punizioni / Angoli / Punizioni, synced 30 Oct 2026). */
{
  const monopoliSp = OPPONENTS.find((o) => o.id === "monopoli");
  if (monopoliSp) {
    monopoliSp.clips = [
      ...monopoliSp.clips,
      {
        id: "monopoli-sp-corner-1241192052",
        title: { en: "Corner Monopoli 1", it: "Angolo Monopoli 1" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 1", it: "Palle inattive Monopoli · Vimeo Angolo 1" },
        videoFile: "https://vimeo.com/1241192052/92fbb2d769",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-corner-1241192055",
        title: { en: "Corner Monopoli 2", it: "Angolo Monopoli 2" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 2", it: "Palle inattive Monopoli · Vimeo Angolo 2" },
        videoFile: "https://vimeo.com/1241192055/bf90dcc3d0",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-corner-1241192051",
        title: { en: "Corner Monopoli 3", it: "Angolo Monopoli 3" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 3", it: "Palle inattive Monopoli · Vimeo Angolo 3" },
        videoFile: "https://vimeo.com/1241192051/8daf235baf",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-corner-1241192112",
        title: { en: "Corner Monopoli 4", it: "Angolo Monopoli 4" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 4", it: "Palle inattive Monopoli · Vimeo Angolo 4" },
        videoFile: "https://vimeo.com/1241192112/f0a844f155",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-corner-1241192191",
        title: { en: "Corner Monopoli 5", it: "Angolo Monopoli 5" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 5", it: "Palle inattive Monopoli · Vimeo Angolo 5" },
        videoFile: "https://vimeo.com/1241192191/398bff10e1",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-corner-1241192205",
        title: { en: "Corner Monopoli 6", it: "Angolo Monopoli 6" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 6", it: "Palle inattive Monopoli · Vimeo Angolo 6" },
        videoFile: "https://vimeo.com/1241192205/f72a114560",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-corner-1241192226",
        title: { en: "Corner Monopoli 7", it: "Angolo Monopoli 7" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 7", it: "Palle inattive Monopoli · Vimeo Angolo 7" },
        videoFile: "https://vimeo.com/1241192226/bb917ef779",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-corner-1241192049",
        title: { en: "Corner Monopoli 8", it: "Angolo Monopoli 8" },
        comments: { en: "Monopoli set pieces · Vimeo Angolo 8", it: "Palle inattive Monopoli · Vimeo Angolo 8" },
        videoFile: "https://vimeo.com/1241192049/b31b18c157",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-fk-1241192457",
        title: { en: "Free kick Monopoli 1", it: "Punizione Monopoli 1" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 1", it: "Palle inattive Monopoli · Vimeo Punizioni 1" },
        videoFile: "https://vimeo.com/1241192457/dfaacfaaa3",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-fk-1241192342",
        title: { en: "Free kick Monopoli 2", it: "Punizione Monopoli 2" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 2", it: "Palle inattive Monopoli · Vimeo Punizioni 2" },
        videoFile: "https://vimeo.com/1241192342/327a3cd25b",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-fk-1241192363",
        title: { en: "Free kick Monopoli 3", it: "Punizione Monopoli 3" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 3", it: "Palle inattive Monopoli · Vimeo Punizioni 3" },
        videoFile: "https://vimeo.com/1241192363/85c2af3f76",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-fk-1241192261",
        title: { en: "Free kick Monopoli 4", it: "Punizione Monopoli 4" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 4", it: "Palle inattive Monopoli · Vimeo Punizioni 4" },
        videoFile: "https://vimeo.com/1241192261/800251520c",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241192733",
        title: { en: "Defending corner Monopoli 1", it: "Angolo subito Monopoli 1" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 1", it: "Palle inattive Monopoli · Vimeo Angoli 1" },
        videoFile: "https://vimeo.com/1241192733/46933e1861",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241192744",
        title: { en: "Defending corner Monopoli 2", it: "Angolo subito Monopoli 2" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 2", it: "Palle inattive Monopoli · Vimeo Angoli 2" },
        videoFile: "https://vimeo.com/1241192744/bc39fc1162",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241192749",
        title: { en: "Defending corner Monopoli 3", it: "Angolo subito Monopoli 3" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 3", it: "Palle inattive Monopoli · Vimeo Angoli 3" },
        videoFile: "https://vimeo.com/1241192749/0da783a8b8",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241192764",
        title: { en: "Defending corner Monopoli 4", it: "Angolo subito Monopoli 4" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 4", it: "Palle inattive Monopoli · Vimeo Angoli 4" },
        videoFile: "https://vimeo.com/1241192764/667f1c043f",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241192775",
        title: { en: "Defending corner Monopoli 5", it: "Angolo subito Monopoli 5" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 5", it: "Palle inattive Monopoli · Vimeo Angoli 5" },
        videoFile: "https://vimeo.com/1241192775/f847b283ee",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193007",
        title: { en: "Defending corner Monopoli 6", it: "Angolo subito Monopoli 6" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 6", it: "Palle inattive Monopoli · Vimeo Angoli 6" },
        videoFile: "https://vimeo.com/1241193007/fbececd750",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193005",
        title: { en: "Defending corner Monopoli 7", it: "Angolo subito Monopoli 7" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 7", it: "Palle inattive Monopoli · Vimeo Angoli 7" },
        videoFile: "https://vimeo.com/1241193005/15c88e9c4f",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193016",
        title: { en: "Defending corner Monopoli 8", it: "Angolo subito Monopoli 8" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 8", it: "Palle inattive Monopoli · Vimeo Angoli 8" },
        videoFile: "https://vimeo.com/1241193016/52d110b545",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193028",
        title: { en: "Defending corner Monopoli 9", it: "Angolo subito Monopoli 9" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 9", it: "Palle inattive Monopoli · Vimeo Angoli 9" },
        videoFile: "https://vimeo.com/1241193028/22071497cf",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193108",
        title: { en: "Defending corner Monopoli 10", it: "Angolo subito Monopoli 10" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 10", it: "Palle inattive Monopoli · Vimeo Angoli 10" },
        videoFile: "https://vimeo.com/1241193108/23eb245972",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193110",
        title: { en: "Defending corner Monopoli 11", it: "Angolo subito Monopoli 11" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 11", it: "Palle inattive Monopoli · Vimeo Angoli 11" },
        videoFile: "https://vimeo.com/1241193110/2705ca137a",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193116",
        title: { en: "Defending corner Monopoli 12", it: "Angolo subito Monopoli 12" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 12", it: "Palle inattive Monopoli · Vimeo Angoli 12" },
        videoFile: "https://vimeo.com/1241193116/f5be086da8",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193124",
        title: { en: "Defending corner Monopoli 13", it: "Angolo subito Monopoli 13" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 13", it: "Palle inattive Monopoli · Vimeo Angoli 13" },
        videoFile: "https://vimeo.com/1241193124/3cbd44eff0",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dcorner-1241193169",
        title: { en: "Defending corner Monopoli 14", it: "Angolo subito Monopoli 14" },
        comments: { en: "Monopoli set pieces · Vimeo Angoli 14", it: "Palle inattive Monopoli · Vimeo Angoli 14" },
        videoFile: "https://vimeo.com/1241193169/9f7e47cdb6",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dfk-1241192572",
        title: { en: "Defending free kick Monopoli 1", it: "Punizione subita Monopoli 1" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 1", it: "Palle inattive Monopoli · Vimeo Punizioni 1" },
        videoFile: "https://vimeo.com/1241192572/4132ded941",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dfk-1241192575",
        title: { en: "Defending free kick Monopoli 2", it: "Punizione subita Monopoli 2" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 2", it: "Palle inattive Monopoli · Vimeo Punizioni 2" },
        videoFile: "https://vimeo.com/1241192575/059a4b8901",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dfk-1241192576",
        title: { en: "Defending free kick Monopoli 3", it: "Punizione subita Monopoli 3" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 3", it: "Palle inattive Monopoli · Vimeo Punizioni 3" },
        videoFile: "https://vimeo.com/1241192576/2abee1212f",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dfk-1241192660",
        title: { en: "Defending free kick Monopoli 4", it: "Punizione subita Monopoli 4" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 4", it: "Palle inattive Monopoli · Vimeo Punizioni 4" },
        videoFile: "https://vimeo.com/1241192660/919f382c8a",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dfk-1241192669",
        title: { en: "Defending free kick Monopoli 5", it: "Punizione subita Monopoli 5" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 5", it: "Palle inattive Monopoli · Vimeo Punizioni 5" },
        videoFile: "https://vimeo.com/1241192669/3039ffc5e4",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dfk-1241192666",
        title: { en: "Defending free kick Monopoli 6", it: "Punizione subita Monopoli 6" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 6", it: "Palle inattive Monopoli · Vimeo Punizioni 6" },
        videoFile: "https://vimeo.com/1241192666/0b6909f90c",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "monopoli-sp-dfk-1241192574",
        title: { en: "Defending free kick Monopoli 7", it: "Punizione subita Monopoli 7" },
        comments: { en: "Monopoli set pieces · Vimeo Punizioni 7", it: "Palle inattive Monopoli · Vimeo Punizioni 7" },
        videoFile: "https://vimeo.com/1241192574/5d8e91af2c",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
    ];
  }
}

/** Frosinone set-piece clips (Vimeo Avversari → Frosinone → Clips Piazzati, synced 2 Nov 2026). */
{
{
  /* __BARI_SET_PIECE_CLIPS__ */
  const bariSp = OPPONENTS.find((o) => o.id === 'bari');
  if (bariSp) {
    bariSp.clips = [
      ...bariSp.clips,
      {"id": "bari-sp-attackingcorners-1251471590", "title": {"en": "Corner 1", "it": "Angolo 1"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 3:10", "it": "Palle inattive Bari · Vimeo Offensivi · 3:10"}, "videoFile": "https://vimeo.com/1251471590/a7c581ce5d", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251474013", "title": {"en": "Defending corner 1", "it": "Angolo subito 1"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 5:52", "it": "Palle inattive Bari · Vimeo Difensivi · 5:52"}, "videoFile": "https://vimeo.com/1251474013/b5f3719857", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251473752", "title": {"en": "Defending corner 2", "it": "Angolo subito 2"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 14:50", "it": "Palle inattive Bari · Vimeo Difensivi · 14:50"}, "videoFile": "https://vimeo.com/1251473752/196f5f4290", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingfreekicks-1251471232", "title": {"en": "Free kick 1", "it": "Punizione 1"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 16:48", "it": "Palle inattive Bari · Vimeo Offensivi · 16:48"}, "videoFile": "https://vimeo.com/1251471232/a4b3bd6df5", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingcorners-1251471600", "title": {"en": "Corner 2", "it": "Angolo 2"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 18:05", "it": "Palle inattive Bari · Vimeo Offensivi · 18:05"}, "videoFile": "https://vimeo.com/1251471600/79558f3ce1", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingfreekicks-1251472738", "title": {"en": "Defending free kick 1", "it": "Punizione subita 1"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 27:56", "it": "Palle inattive Bari · Vimeo Difensivi · 27:56"}, "videoFile": "https://vimeo.com/1251472738/7702e3af2a", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingfreekicks-1251472580", "title": {"en": "Defending free kick 2", "it": "Punizione subita 2"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 33:30", "it": "Palle inattive Bari · Vimeo Difensivi · 33:30"}, "videoFile": "https://vimeo.com/1251472580/27c7e2200a", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingfreekicks-1251471229", "title": {"en": "Free kick 2", "it": "Punizione 2"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 37:16", "it": "Palle inattive Bari · Vimeo Offensivi · 37:16"}, "videoFile": "https://vimeo.com/1251471229/9c6ea24374", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingcorners-1251471963", "title": {"en": "Corner 3", "it": "Angolo 3"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 37:52", "it": "Palle inattive Bari · Vimeo Offensivi · 37:52"}, "videoFile": "https://vimeo.com/1251471963/48026a4800", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251473669", "title": {"en": "Defending corner 3 · REVIEW", "it": "Angolo subito 3 · REVIEW"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 39:15", "it": "Palle inattive Bari · Vimeo Difensivi · 39:15"}, "videoFile": "https://vimeo.com/1251473669/e4be0c56d4", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251473536", "title": {"en": "Defending corner 4 · REVIEW", "it": "Angolo subito 4 · REVIEW"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 41:40", "it": "Palle inattive Bari · Vimeo Difensivi · 41:40"}, "videoFile": "https://vimeo.com/1251473536/f3ccd85edb", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingcorners-1251471972", "title": {"en": "Corner 4", "it": "Angolo 4"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 42:25", "it": "Palle inattive Bari · Vimeo Offensivi · 42:25"}, "videoFile": "https://vimeo.com/1251471972/58be715640", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251473465", "title": {"en": "Defending corner 5", "it": "Angolo subito 5"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 48:16", "it": "Palle inattive Bari · Vimeo Difensivi · 48:16"}, "videoFile": "https://vimeo.com/1251473465/a2268e427f", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingfreekicks-1251472503", "title": {"en": "Defending free kick 3", "it": "Punizione subita 3"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 51:12", "it": "Palle inattive Bari · Vimeo Difensivi · 51:12"}, "videoFile": "https://vimeo.com/1251472503/fa0deb20f2", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingfreekicks-1251471228", "title": {"en": "Free kick 3", "it": "Punizione 3"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 52:43", "it": "Palle inattive Bari · Vimeo Offensivi · 52:43"}, "videoFile": "https://vimeo.com/1251471228/cfaac7b5de", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingfreekicks-1251471230", "title": {"en": "Free kick 4", "it": "Punizione 4"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 54:56", "it": "Palle inattive Bari · Vimeo Offensivi · 54:56"}, "videoFile": "https://vimeo.com/1251471230/d91979ff41", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingfreekicks-1251471480", "title": {"en": "Free kick 5", "it": "Punizione 5"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 68:51", "it": "Palle inattive Bari · Vimeo Offensivi · 68:51"}, "videoFile": "https://vimeo.com/1251471480/f3f09ea155", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingfreekicks-1251471549", "title": {"en": "Free kick 6", "it": "Punizione 6"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 71:52", "it": "Palle inattive Bari · Vimeo Offensivi · 71:52"}, "videoFile": "https://vimeo.com/1251471549/ab8c521ab5", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingcorners-1251472000", "title": {"en": "Corner 5", "it": "Angolo 5"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 73:20", "it": "Palle inattive Bari · Vimeo Offensivi · 73:20"}, "videoFile": "https://vimeo.com/1251472000/e256de2254", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingfreekicks-1251472322", "title": {"en": "Defending free kick 4", "it": "Punizione subita 4"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 77:28", "it": "Palle inattive Bari · Vimeo Difensivi · 77:28"}, "videoFile": "https://vimeo.com/1251472322/c3a8c5b7a8", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251473222", "title": {"en": "Defending corner 6", "it": "Angolo subito 6"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 78:10", "it": "Palle inattive Bari · Vimeo Difensivi · 78:10"}, "videoFile": "https://vimeo.com/1251473222/4f0d007021", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingfreekicks-1251472263", "title": {"en": "Defending free kick 5", "it": "Punizione subita 5"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 79:32", "it": "Palle inattive Bari · Vimeo Difensivi · 79:32"}, "videoFile": "https://vimeo.com/1251472263/49a1e658bf", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingfreekicks-1251471560", "title": {"en": "Free kick 7", "it": "Punizione 7"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 83:20", "it": "Palle inattive Bari · Vimeo Offensivi · 83:20"}, "videoFile": "https://vimeo.com/1251471560/9034d3c55a", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-attackingcorners-1251472001", "title": {"en": "Corner 6", "it": "Angolo 6"}, "comments": {"en": "Bari set pieces · Vimeo Offensivi · 84:08", "it": "Palle inattive Bari · Vimeo Offensivi · 84:08"}, "videoFile": "https://vimeo.com/1251472001/eb76f081b3", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251473141", "title": {"en": "Defending corner 7 · REVIEW", "it": "Angolo subito 7 · REVIEW"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 85:20", "it": "Palle inattive Bari · Vimeo Difensivi · 85:20"}, "videoFile": "https://vimeo.com/1251473141/659ba98111", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251473028", "title": {"en": "Defending corner 8 · REVIEW", "it": "Angolo subito 8 · REVIEW"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 94:35", "it": "Palle inattive Bari · Vimeo Difensivi · 94:35"}, "videoFile": "https://vimeo.com/1251473028/0642c5dd70", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "bari-sp-defendingcorners-1251472900", "title": {"en": "Defending corner 9", "it": "Angolo subito 9"}, "comments": {"en": "Bari set pieces · Vimeo Difensivi · 96:00", "it": "Palle inattive Bari · Vimeo Difensivi · 96:00"}, "videoFile": "https://vimeo.com/1251472900/708f669ecc", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
    ];
  }
}

{
  /* __BRUGGE_SET_PIECE_CLIPS__ */
  const bruggeSp = OPPONENTS.find((o) => o.id === 'club-brugge');
  if (bruggeSp) {
    bruggeSp.clips = [
      ...bruggeSp.clips,
      {"id": "brugge-sp-attackingcorners-1253103794", "title": {"en": "Corner 1", "it": "Angolo 1"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 6:02", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 6:02"}, "videoFile": "https://vimeo.com/1253103794/7d8dce7b0e", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253103967", "title": {"en": "Corner 2", "it": "Angolo 2"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 28:49", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 28:49"}, "videoFile": "https://vimeo.com/1253103967/f4e00cdae0", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253103976", "title": {"en": "Corner 3", "it": "Angolo 3"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 40:47", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 40:47"}, "videoFile": "https://vimeo.com/1253103976/7a3b5bb26a", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104003", "title": {"en": "Corner 4", "it": "Angolo 4"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 41:23", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 41:23"}, "videoFile": "https://vimeo.com/1253104003/3d43d63590", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104063", "title": {"en": "Corner 5", "it": "Angolo 5"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 44:29", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 44:29"}, "videoFile": "https://vimeo.com/1253104063/5ad55a3203", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104122", "title": {"en": "Corner 6", "it": "Angolo 6"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 46:04", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 46:04"}, "videoFile": "https://vimeo.com/1253104122/d14c43c8f9", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104174", "title": {"en": "Corner 7", "it": "Angolo 7"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 48:27", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 48:27"}, "videoFile": "https://vimeo.com/1253104174/30a0c4fca4", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104219", "title": {"en": "Corner 8", "it": "Angolo 8"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 49:24", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 49:24"}, "videoFile": "https://vimeo.com/1253104219/ab0205d483", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104239", "title": {"en": "Corner 9", "it": "Angolo 9"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 58:59", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 58:59"}, "videoFile": "https://vimeo.com/1253104239/a6c1eb5229", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104264", "title": {"en": "Corner 10", "it": "Angolo 10"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 62:52", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 62:52"}, "videoFile": "https://vimeo.com/1253104264/5c75c98dfc", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104341", "title": {"en": "Corner 11", "it": "Angolo 11"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 64:51", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 64:51"}, "videoFile": "https://vimeo.com/1253104341/20934e61e1", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104488", "title": {"en": "Corner 12", "it": "Angolo 12"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 67:11", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 67:11"}, "videoFile": "https://vimeo.com/1253104488/c1fa04a34b", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104505", "title": {"en": "Corner 13", "it": "Angolo 13"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 70:50", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 70:50"}, "videoFile": "https://vimeo.com/1253104505/22ea38bd7e", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104525", "title": {"en": "Corner 14", "it": "Angolo 14"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 78:14", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 78:14"}, "videoFile": "https://vimeo.com/1253104525/c735a8e3d3", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104630", "title": {"en": "Corner 15", "it": "Angolo 15"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 78:57", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 78:57"}, "videoFile": "https://vimeo.com/1253104630/2efb24e54c", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104730", "title": {"en": "Corner 16", "it": "Angolo 16"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 82:36", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 82:36"}, "videoFile": "https://vimeo.com/1253104730/3bb009bbff", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104785", "title": {"en": "Corner 17", "it": "Angolo 17"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 86:32", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 86:32"}, "videoFile": "https://vimeo.com/1253104785/311d27818c", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104898", "title": {"en": "Corner 18", "it": "Angolo 18"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 88:08", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 88:08"}, "videoFile": "https://vimeo.com/1253104898/03fce26ab6", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingcorners-1253104921", "title": {"en": "Corner 19", "it": "Angolo 19"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 89:02", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 89:02"}, "videoFile": "https://vimeo.com/1253104921/95195536a6", "section": "attacking-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105181", "title": {"en": "Free kick 1", "it": "Punizione 1"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 5:21", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 5:21"}, "videoFile": "https://vimeo.com/1253105181/6df783903c", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105215", "title": {"en": "Free kick 2", "it": "Punizione 2"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 8:39", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 8:39"}, "videoFile": "https://vimeo.com/1253105215/ac88088c5c", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105234", "title": {"en": "Free kick 3", "it": "Punizione 3"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 21:18", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 21:18"}, "videoFile": "https://vimeo.com/1253105234/3a9dec58d2", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105286", "title": {"en": "Free kick 4", "it": "Punizione 4"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 21:28", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 21:28"}, "videoFile": "https://vimeo.com/1253105286/ee6fd5a431", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105310", "title": {"en": "Free kick 5", "it": "Punizione 5"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 22:40", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 22:40"}, "videoFile": "https://vimeo.com/1253105310/4ecb618f3c", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105382", "title": {"en": "Free kick 6", "it": "Punizione 6"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 31:15", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 31:15"}, "videoFile": "https://vimeo.com/1253105382/636d9824ed", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105418", "title": {"en": "Free kick 7", "it": "Punizione 7"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 40:27", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 40:27"}, "videoFile": "https://vimeo.com/1253105418/123e062570", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105463", "title": {"en": "Free kick 8", "it": "Punizione 8"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 54:42", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 54:42"}, "videoFile": "https://vimeo.com/1253105463/588529fc7e", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105481", "title": {"en": "Free kick 9", "it": "Punizione 9"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 56:05", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 56:05"}, "videoFile": "https://vimeo.com/1253105481/f5841ce5fc", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105571", "title": {"en": "Free kick 10", "it": "Punizione 10"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 67:25", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 67:25"}, "videoFile": "https://vimeo.com/1253105571/8ab74ce1f1", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105625", "title": {"en": "Free kick 11", "it": "Punizione 11"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 68:48", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 68:48"}, "videoFile": "https://vimeo.com/1253105625/017f82be3a", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105639", "title": {"en": "Free kick 12", "it": "Punizione 12"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 71:57", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 71:57"}, "videoFile": "https://vimeo.com/1253105639/0bc41d161c", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105683", "title": {"en": "Free kick 13", "it": "Punizione 13"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 80:56", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 80:56"}, "videoFile": "https://vimeo.com/1253105683/7cdd410cde", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105713", "title": {"en": "Free kick 14", "it": "Punizione 14"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 85:05", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 85:05"}, "videoFile": "https://vimeo.com/1253105713/96869ad287", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-attackingfreekicks-1253105716", "title": {"en": "Free kick 15", "it": "Punizione 15"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 90:34", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 90:34"}, "videoFile": "https://vimeo.com/1253105716/0a4aa90e40", "section": "attacking-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101566", "title": {"en": "Defending corner 1", "it": "Angolo subito 1"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 8:10", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 8:10"}, "videoFile": "https://vimeo.com/1253101566/0e4af000d1", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101567", "title": {"en": "Defending corner 2", "it": "Angolo subito 2"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 8:38", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 8:38"}, "videoFile": "https://vimeo.com/1253101567/598102abb4", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101565", "title": {"en": "Defending corner 3", "it": "Angolo subito 3"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 10:27", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 10:27"}, "videoFile": "https://vimeo.com/1253101565/a9ad01a96e", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101617", "title": {"en": "Defending corner 4", "it": "Angolo subito 4"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 13:25", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 13:25"}, "videoFile": "https://vimeo.com/1253101617/829d7d57ca", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101799", "title": {"en": "Defending corner 5", "it": "Angolo subito 5"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 18:48", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 18:48"}, "videoFile": "https://vimeo.com/1253101799/11321d797f", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101865", "title": {"en": "Defending corner 6", "it": "Angolo subito 6"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 19:39", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 19:39"}, "videoFile": "https://vimeo.com/1253101865/4db305ad61", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101982", "title": {"en": "Defending corner 7", "it": "Angolo subito 7"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 26:05", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 26:05"}, "videoFile": "https://vimeo.com/1253101982/98e2807359", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101986", "title": {"en": "Defending corner 8", "it": "Angolo subito 8"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 40:15", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 40:15"}, "videoFile": "https://vimeo.com/1253101986/2e85f6b4be", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102058", "title": {"en": "Defending corner 9", "it": "Angolo subito 9"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 52:40", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 52:40"}, "videoFile": "https://vimeo.com/1253102058/8a6b8b663a", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102139", "title": {"en": "Defending corner 10", "it": "Angolo subito 10"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 53:13", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 53:13"}, "videoFile": "https://vimeo.com/1253102139/bfa2922630", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102189", "title": {"en": "Defending corner 11", "it": "Angolo subito 11"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 61:05", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 61:05"}, "videoFile": "https://vimeo.com/1253102189/539cabd4c8", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102202", "title": {"en": "Defending corner 12", "it": "Angolo subito 12"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 63:41", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 63:41"}, "videoFile": "https://vimeo.com/1253102202/035c815dce", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102414", "title": {"en": "Defending corner 13", "it": "Angolo subito 13"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 64:08", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 64:08"}, "videoFile": "https://vimeo.com/1253102414/13dd14c315", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102451", "title": {"en": "Defending corner 14", "it": "Angolo subito 14"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 71:35", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 71:35"}, "videoFile": "https://vimeo.com/1253102451/f6ce993f3e", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102470", "title": {"en": "Defending corner 15", "it": "Angolo subito 15"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 82:17", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 82:17"}, "videoFile": "https://vimeo.com/1253102470/6e3a029702", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102628", "title": {"en": "Defending corner 16", "it": "Angolo subito 16"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 82:56", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 82:56"}, "videoFile": "https://vimeo.com/1253102628/2da1367ec5", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102680", "title": {"en": "Defending corner 17", "it": "Angolo subito 17"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 89:11", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 89:11"}, "videoFile": "https://vimeo.com/1253102680/cc296891d7", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253102725", "title": {"en": "Defending corner 18", "it": "Angolo subito 18"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 91:41", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 91:41"}, "videoFile": "https://vimeo.com/1253102725/db109cbfdc", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103335", "title": {"en": "Defending free kick 1", "it": "Punizione subita 1"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 15:50", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 15:50"}, "videoFile": "https://vimeo.com/1253103335/453c3571ba", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103383", "title": {"en": "Defending free kick 2", "it": "Punizione subita 2"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 18:38", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 18:38"}, "videoFile": "https://vimeo.com/1253103383/c4485359c5", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103404", "title": {"en": "Defending free kick 3", "it": "Punizione subita 3"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 22:15", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 22:15"}, "videoFile": "https://vimeo.com/1253103404/7958c064ac", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103543", "title": {"en": "Defending free kick 4", "it": "Punizione subita 4"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 30:00", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 30:00"}, "videoFile": "https://vimeo.com/1253103543/0467d11f4d", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103574", "title": {"en": "Defending free kick 5", "it": "Punizione subita 5"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 30:42", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 30:42"}, "videoFile": "https://vimeo.com/1253103574/8aa605a2e5", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103630", "title": {"en": "Defending free kick 6", "it": "Punizione subita 6"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 46:00", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 46:00"}, "videoFile": "https://vimeo.com/1253103630/a4c393777c", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103688", "title": {"en": "Defending free kick 7", "it": "Punizione subita 7"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 46:39", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 46:39"}, "videoFile": "https://vimeo.com/1253103688/595e974d9f", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103735", "title": {"en": "Defending free kick 8", "it": "Punizione subita 8"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 49:44", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 49:44"}, "videoFile": "https://vimeo.com/1253103735/0ae298a3e6", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103741", "title": {"en": "Defending free kick 9", "it": "Punizione subita 9"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 95:03", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 95:03"}, "videoFile": "https://vimeo.com/1253103741/487e98c4d0", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253105007", "title": {"en": "Kickoff 1", "it": "Calcio d'inizio 1"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 0:00", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 0:00"}, "videoFile": "https://vimeo.com/1253105007/ff74a3feb4", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253105017", "title": {"en": "Kickoff 2", "it": "Calcio d'inizio 2"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 0:03", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 0:03"}, "videoFile": "https://vimeo.com/1253105017/f25b97e701", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253105041", "title": {"en": "Kickoff 3", "it": "Calcio d'inizio 3"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 0:08", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 0:08"}, "videoFile": "https://vimeo.com/1253105041/e2423d093d", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253105171", "title": {"en": "Kickoff 4", "it": "Calcio d'inizio 4"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 47:20", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 47:20"}, "videoFile": "https://vimeo.com/1253105171/e898db9245", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253102898", "title": {"en": "Defending kickoff 1", "it": "Calcio d'inizio subito 1"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 0:00", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 0:00"}, "videoFile": "https://vimeo.com/1253102898/56588a169b", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253102909", "title": {"en": "Defending kickoff 2", "it": "Calcio d'inizio subito 2"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 5:10", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 5:10"}, "videoFile": "https://vimeo.com/1253102909/b5c1f46763", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253102967", "title": {"en": "Defending kickoff 3", "it": "Calcio d'inizio subito 3"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 30:14", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 30:14"}, "videoFile": "https://vimeo.com/1253102967/c028e22710", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253103061", "title": {"en": "Defending kickoff 4", "it": "Calcio d'inizio subito 4"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 45:34", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 45:34"}, "videoFile": "https://vimeo.com/1253103061/c1833df3c4", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253103103", "title": {"en": "Defending kickoff 5", "it": "Calcio d'inizio subito 5"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 48:00", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 48:00"}, "videoFile": "https://vimeo.com/1253103103/80177f991a", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253103247", "title": {"en": "Defending kickoff 6", "it": "Calcio d'inizio subito 6"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 49:32", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 49:32"}, "videoFile": "https://vimeo.com/1253103247/27acbb556f", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-set-piece-1253105820", "title": {"en": "Penalty for", "it": "Rigore a favore"}, "comments": {"en": "Club Brugge set pieces · Vimeo Offensivi · 34:50", "it": "Palle inattive Club Brugge · Vimeo Offensivi · 34:50"}, "videoFile": "https://vimeo.com/1253105820/6e022e3bf4", "section": "set-piece", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-set-piece-1253101388", "title": {"en": "Penalty against", "it": "Rigore contro"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 96:39", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 96:39"}, "videoFile": "https://vimeo.com/1253101388/b9b04d28bd", "section": "set-piece", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103736", "title": {"en": "Defending free kick · favorite", "it": "Punizione subita · preferita"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 50:01", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 50:01"}, "videoFile": "https://vimeo.com/1253103736/5016bb4304", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingfreekicks-1253103382", "title": {"en": "Defending free kick · favorite", "it": "Punizione subita · preferita"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 19:04", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 19:04"}, "videoFile": "https://vimeo.com/1253103382/024d72910b", "section": "defending-free-kicks", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-kickoffs-1253103143", "title": {"en": "Defending kickoff · favorite", "it": "Calcio d'inizio subito · preferito"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 48:00", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 48:00"}, "videoFile": "https://vimeo.com/1253103143/93f111f47d", "section": "kickoffs", "tags": ["vimeo", "opposition", "set-piece"]},
      {"id": "brugge-sp-defendingcorners-1253101935", "title": {"en": "Defending corner · favorite", "it": "Angolo subito · preferito"}, "comments": {"en": "Club Brugge set pieces · Vimeo Difensivi · 19:42", "it": "Palle inattive Club Brugge · Vimeo Difensivi · 19:42"}, "videoFile": "https://vimeo.com/1253101935/e86fd0e34c", "section": "defending-corners", "tags": ["vimeo", "opposition", "set-piece"]},
    ];
  }
}

  const frosinoneSp = OPPONENTS.find((o) => o.id === "frosinone");
  if (frosinoneSp) {
    frosinoneSp.clips = [
      ...frosinoneSp.clips,
      {
        id: "frosinone-sp-attackingcorners-1242569610",
        title: { en: "Corner 1", it: "Angolo 1" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 24:32",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 24:32",
        },
        videoFile: "https://vimeo.com/1242569610/15c8e36b3a",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569599",
        title: { en: "Corner 2", it: "Angolo 2" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 26:48",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 26:48",
        },
        videoFile: "https://vimeo.com/1242569599/a501989353",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569586",
        title: { en: "Corner 3", it: "Angolo 3" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 34:22",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 34:22",
        },
        videoFile: "https://vimeo.com/1242569586/eae5a8a7fd",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569537",
        title: { en: "Corner 4", it: "Angolo 4" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 41:55",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 41:55",
        },
        videoFile: "https://vimeo.com/1242569537/c6d5f55a0d",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569508",
        title: { en: "Corner 5", it: "Angolo 5" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 42:17",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 42:17",
        },
        videoFile: "https://vimeo.com/1242569508/f65df94ece",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569485",
        title: { en: "Corner 6", it: "Angolo 6" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 44:03",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 44:03",
        },
        videoFile: "https://vimeo.com/1242569485/1640bf4e73",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569459",
        title: { en: "Corner 7", it: "Angolo 7" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 56:23",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 56:23",
        },
        videoFile: "https://vimeo.com/1242569459/71f4a9e3db",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569456",
        title: { en: "Corner 8", it: "Angolo 8" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 62:42",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 62:42",
        },
        videoFile: "https://vimeo.com/1242569456/6915954af0",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569443",
        title: { en: "Corner 9", it: "Angolo 9" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 63:58",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 63:58",
        },
        videoFile: "https://vimeo.com/1242569443/12893d88cf",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569425",
        title: { en: "Corner 10", it: "Angolo 10" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 64:06",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 64:06",
        },
        videoFile: "https://vimeo.com/1242569425/f77328513d",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569348",
        title: { en: "Corner 11", it: "Angolo 11" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 64:16",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 64:16",
        },
        videoFile: "https://vimeo.com/1242569348/ad15113470",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569323",
        title: { en: "Corner 12", it: "Angolo 12" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 64:43",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 64:43",
        },
        videoFile: "https://vimeo.com/1242569323/a4e415f13c",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569285",
        title: { en: "Corner 13", it: "Angolo 13" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 66:59",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 66:59",
        },
        videoFile: "https://vimeo.com/1242569285/58d3e5fa4c",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569195",
        title: { en: "Corner 14", it: "Angolo 14" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 68:54",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 68:54",
        },
        videoFile: "https://vimeo.com/1242569195/0bc3719b32",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569197",
        title: { en: "Corner 15", it: "Angolo 15" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 69:29",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 69:29",
        },
        videoFile: "https://vimeo.com/1242569197/60e1a8d990",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569196",
        title: { en: "Corner 16", it: "Angolo 16" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 74:28",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 74:28",
        },
        videoFile: "https://vimeo.com/1242569196/f100ff264e",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569194",
        title: { en: "Corner 17", it: "Angolo 17" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 77:26",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 77:26",
        },
        videoFile: "https://vimeo.com/1242569194/ecee2ffe71",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569756",
        title: { en: "Corner 18", it: "Angolo 18" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 86:20",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 86:20",
        },
        videoFile: "https://vimeo.com/1242569756/9300ae02f7",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569749",
        title: { en: "Corner 19", it: "Angolo 19" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 87:41",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 87:41",
        },
        videoFile: "https://vimeo.com/1242569749/d11f94cfc7",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569750",
        title: { en: "Corner 20", it: "Angolo 20" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 89:38",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 89:38",
        },
        videoFile: "https://vimeo.com/1242569750/48df6243e6",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569738",
        title: { en: "Corner 21", it: "Angolo 21" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 90:02",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 90:02",
        },
        videoFile: "https://vimeo.com/1242569738/f0a23d9557",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569685",
        title: { en: "Corner 22", it: "Angolo 22" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 90:10",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 90:10",
        },
        videoFile: "https://vimeo.com/1242569685/8b26469c77",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569644",
        title: { en: "Corner 23", it: "Angolo 23" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 90:48",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 90:48",
        },
        videoFile: "https://vimeo.com/1242569644/a7d018ece7",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569643",
        title: { en: "Corner 24", it: "Angolo 24" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 92:12",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 92:12",
        },
        videoFile: "https://vimeo.com/1242569643/9844fe862b",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingcorners-1242569614",
        title: { en: "Corner 25", it: "Angolo 25" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Angoli · 92:35",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Angoli · 92:35",
        },
        videoFile: "https://vimeo.com/1242569614/1b2a9a32d6",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242570060",
        title: { en: "Free kick 1", it: "Punizione 1" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 4:31",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 4:31",
        },
        videoFile: "https://vimeo.com/1242570060/2cc7828614",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242570052",
        title: { en: "Free kick 2", it: "Punizione 2" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 9:08",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 9:08",
        },
        videoFile: "https://vimeo.com/1242570052/fbdefd1da1",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242570044",
        title: { en: "Free kick 3", it: "Punizione 3" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 24:49",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 24:49",
        },
        videoFile: "https://vimeo.com/1242570044/3033dee974",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569968",
        title: { en: "Free kick 4", it: "Punizione 4" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 35:21",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 35:21",
        },
        videoFile: "https://vimeo.com/1242569968/7d8cf883ad",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569965",
        title: { en: "Free kick 5", it: "Punizione 5" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 40:17",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 40:17",
        },
        videoFile: "https://vimeo.com/1242569965/3311dd2fa3",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569951",
        title: { en: "Free kick 6", it: "Punizione 6" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 47:26",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 47:26",
        },
        videoFile: "https://vimeo.com/1242569951/7fec5b475c",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569945",
        title: { en: "Free kick 7", it: "Punizione 7" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 49:03",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 49:03",
        },
        videoFile: "https://vimeo.com/1242569945/46fb307003",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569884",
        title: { en: "Free kick 8", it: "Punizione 8" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 51:18",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 51:18",
        },
        videoFile: "https://vimeo.com/1242569884/fc2c48cc30",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569883",
        title: { en: "Free kick 9", it: "Punizione 9" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 54:09",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 54:09",
        },
        videoFile: "https://vimeo.com/1242569883/0e7011d1e6",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569867",
        title: { en: "Free kick 10", it: "Punizione 10" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 66:37",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 66:37",
        },
        videoFile: "https://vimeo.com/1242569867/eb0414c23b",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569856",
        title: { en: "Free kick 11", it: "Punizione 11" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 82:43",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 82:43",
        },
        videoFile: "https://vimeo.com/1242569856/cb44038ed9",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-attackingfreekicks-1242569796",
        title: { en: "Free kick 12", it: "Punizione 12" },
        comments: {
          en: "Frosinone set pieces · Vimeo Offensivi · Punizioni · 85:44",
          it: "Palle inattive Frosinone · Vimeo Offensivi · Punizioni · 85:44",
        },
        videoFile: "https://vimeo.com/1242569796/4d67dc21a2",
        section: "attacking-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568436",
        title: { en: "Defending corner 1", it: "Angolo subito 1" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 6:20",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 6:20",
        },
        videoFile: "https://vimeo.com/1242568436/1f0b85f784",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568425",
        title: { en: "Defending corner 2", it: "Angolo subito 2" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 8:22",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 8:22",
        },
        videoFile: "https://vimeo.com/1242568425/9eed5b7f82",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568393",
        title: { en: "Defending corner 3", it: "Angolo subito 3" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 14:35",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 14:35",
        },
        videoFile: "https://vimeo.com/1242568393/bf8cf1dd06",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568469",
        title: { en: "Defending corner 4", it: "Angolo subito 4" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 16:34",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 16:34",
        },
        videoFile: "https://vimeo.com/1242568469/e8b9065211",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568358",
        title: { en: "Defending corner 5", it: "Angolo subito 5" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 17:39",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 17:39",
        },
        videoFile: "https://vimeo.com/1242568358/75cc516b38",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568338",
        title: { en: "Defending corner 6", it: "Angolo subito 6" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 21:29",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 21:29",
        },
        videoFile: "https://vimeo.com/1242568338/ae6cb2c53b",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568272",
        title: { en: "Defending corner 7", it: "Angolo subito 7" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 22:26",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 22:26",
        },
        videoFile: "https://vimeo.com/1242568272/bb94f40f50",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568530",
        title: { en: "Defending corner 8", it: "Angolo subito 8" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 22:32",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 22:32",
        },
        videoFile: "https://vimeo.com/1242568530/85e2105479",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568534",
        title: { en: "Defending corner 9", it: "Angolo subito 9" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 23:01",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 23:01",
        },
        videoFile: "https://vimeo.com/1242568534/2a8d082697",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242569542",
        title: { en: "Defending corner 10", it: "Angolo subito 10" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 38:27",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 38:27",
        },
        videoFile: "https://vimeo.com/1242569542/16e4098a77",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568270",
        title: { en: "Defending corner 11", it: "Angolo subito 11" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 42:31",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 42:31",
        },
        videoFile: "https://vimeo.com/1242568270/71c0dc96ae",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568263",
        title: { en: "Defending corner 12", it: "Angolo subito 12" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 44:45",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 44:45",
        },
        videoFile: "https://vimeo.com/1242568263/6230d9cbbb",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568225",
        title: { en: "Defending corner 13", it: "Angolo subito 13" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 46:03",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 46:03",
        },
        videoFile: "https://vimeo.com/1242568225/09965c3a51",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568585",
        title: { en: "Defending corner 14", it: "Angolo subito 14" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 54:18",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 54:18",
        },
        videoFile: "https://vimeo.com/1242568585/fa4f857b6f",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568197",
        title: { en: "Defending corner 15", it: "Angolo subito 15" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 57:46",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 57:46",
        },
        videoFile: "https://vimeo.com/1242568197/beb285d6ec",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568198",
        title: { en: "Defending corner 16", it: "Angolo subito 16" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 79:22",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 79:22",
        },
        videoFile: "https://vimeo.com/1242568198/71c16bffb8",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568155",
        title: { en: "Defending corner 17", it: "Angolo subito 17" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 80:41",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 80:41",
        },
        videoFile: "https://vimeo.com/1242568155/77eae5f0e5",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568154",
        title: { en: "Defending corner 18", it: "Angolo subito 18" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 84:09",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 84:09",
        },
        videoFile: "https://vimeo.com/1242568154/c006448ff7",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingcorners-1242568156",
        title: { en: "Defending corner 19", it: "Angolo subito 19" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Angoli · 94:01",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Angoli · 94:01",
        },
        videoFile: "https://vimeo.com/1242568156/24d908b62b",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568609",
        title: { en: "Defending free kick 1", it: "Punizione subita 1" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 3:21",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 3:21",
        },
        videoFile: "https://vimeo.com/1242568609/7d7f0b6c8f",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568893",
        title: { en: "Defending free kick 2", it: "Punizione subita 2" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 15:28",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 15:28",
        },
        videoFile: "https://vimeo.com/1242568893/6a0351336f",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568891",
        title: { en: "Defending free kick 3", it: "Punizione subita 3" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 15:30",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 15:30",
        },
        videoFile: "https://vimeo.com/1242568891/08a9d77616",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568658",
        title: { en: "Defending free kick 4", it: "Punizione subita 4" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 33:20",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 33:20",
        },
        videoFile: "https://vimeo.com/1242568658/0ed752cdc4",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568886",
        title: { en: "Defending free kick 5", it: "Punizione subita 5" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 37:40",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 37:40",
        },
        videoFile: "https://vimeo.com/1242568886/2e7c8a808e",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568819",
        title: { en: "Defending free kick 6", it: "Punizione subita 6" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 41:52",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 41:52",
        },
        videoFile: "https://vimeo.com/1242568819/7f5605c531",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568813",
        title: { en: "Defending free kick 7", it: "Punizione subita 7" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 50:01",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 50:01",
        },
        videoFile: "https://vimeo.com/1242568813/b96939aa24",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568752",
        title: { en: "Defending free kick 8", it: "Punizione subita 8" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 59:53",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 59:53",
        },
        videoFile: "https://vimeo.com/1242568752/6aa8a29441",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568702",
        title: { en: "Defending free kick 9", it: "Punizione subita 9" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 81:34",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 81:34",
        },
        videoFile: "https://vimeo.com/1242568702/51937360fc",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568691",
        title: { en: "Defending free kick 10", it: "Punizione subita 10" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 84:16",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 84:16",
        },
        videoFile: "https://vimeo.com/1242568691/3047f90e58",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "frosinone-sp-defendingfreekicks-1242568664",
        title: { en: "Defending free kick 11", it: "Punizione subita 11" },
        comments: {
          en: "Frosinone set pieces · Vimeo Difensivi · Punizioni · 88:41",
          it: "Palle inattive Frosinone · Vimeo Difensivi · Punizioni · 88:41",
        },
        videoFile: "https://vimeo.com/1242568664/12bb057dd4",
        section: "defending-free-kicks",
        tags: ["vimeo", "opposition", "set-piece"],
      },
    ];
    frosinoneSp.setPieces = {
      source: {
        en: 'Attacking set pieces tagged from Vimeo Offensivi (C01–C25 corners, F01–F12 free kicks). Corner landings from second-pass NEAR/CENTRAL/FAR review; yellow first-header flags compared across two passes (confirmed = both, possible = one only).',
        it: 'Palle inattive offensive taggate da Vimeo Offensivi (C01–C25 angoli, F01–F12 punizioni). Atterraggi angoli dalla seconda passata NEAR/CENTRAL/FAR; primi colpi di testa gialli confrontati su due passate (confermato = entrambe, possibile = una sola).',
      },
      keyNotesTitle: {
        en: 'Key notes — Frosinone attacking: 37 set pieces (25 corners, 12 free kicks)',
        it: 'Note chiave — Frosinone in attacco: 37 palle inattive (25 calci d’angolo, 12 punizioni)',
      },
      keyNotes: [
        {
          en: "Corner landings (2nd pass): central 14 · near post 8 · far post 3 (C17, C19, C24). Arrows use these spots.",
          it: "Atterraggi angoli (2ª passata): centrale 14 · primo palo 8 · secondo palo 3 (C17, C19, C24). Le frecce usano questi punti.",
        },
        {
          en: "Yellow first header — do not treat as certain: confirmed in both passes 3/25 (C07, C17, C22); possible in one pass only 13/25. Free kicks (single CSV pass): 7/12 yellow first headers marked possible (CSV only — not dual-pass confirmed), mostly lofted to the far post.",
          it: "Primo colpo di testa giallo — non dare per certo: confermato in entrambe le passate 3/25 (C07, C17, C22); possibile in una sola passata 13/25. Punizioni (unica passata CSV): 7/12 primi colpi di testa gialli segnati come possibili (solo CSV — non confermati su due passate), soprattutto alte sul secondo palo.",
        },
        {
          en: "Goals from corners: C08 headed GOAL; C10 header saved on the line then GOAL from the rebound. (Pass 2 did not tag yellow first-header on either — shown as possible where pass 1 said yes.)",
          it: "Gol da calcio d’angolo: C08 gol di testa; C10 colpo di testa parato sulla linea poi GOL sul rimbalzo. (La 2ª passata non ha taggato il primo colpo giallo su nessuno dei due — mostrati come possibili dove la 1ª diceva sì.)",
        },
        {
          en: "Setup: almost always 5 in the box (cluster of 4 at the penalty spot + 1 screening the GK). Short-corner decoy is offered but never used. Near-post dart from the cluster is a common trigger. Always 1–2 on the edge for second balls.",
          it: "Disposizione: quasi sempre 5 in area (cluster di 4 sul dischetto + 1 a schermo sul portiere). Il corto come esca c’è ma non viene mai giocato. Scatto sul primo palo dal cluster come trigger ricorrente. Sempre 1–2 sul limite per le seconde palle.",
        },
        {
          en: "Inswingers dominate: #3 Colafrancesco (left foot) from the right; #4 Esposito (right foot) from the left. Exceptions: C01 and C04–C06 are outswingers from a right-footer on the right (likely Esposito).",
          it: "Dominano le rientranti: #3 Colafrancesco (sinistro) da destra; #4 Esposito (destro) da sinistra. Eccezioni: C01 e C04–C06 uscenti di destro da destra (likely Esposito).",
        },
        {
          en: "Free kicks: wide horizontal line vs a high line, or a tight stack; lofted to the far post for a headed knock-down / head-back-across (F01/F02 created saved shots).",
          it: "Punizioni: linea orizzontale larga contro linea alta, oppure stack stretto; palla alta sul secondo palo per sponda / rinvio di testa indietro (F01/F02 hanno creato tiri parati).",
        },
        {
          en: "Takers often marked 'likely' when the shirt was not fully readable — those are labelled in the ordered notes.",
          it: "I battitori spesso segnati come ‘likely’ quando il numero non era ben leggibile — indicati nelle note in ordine.",
        },
      ],
      corners: {
        left: {
          zones: [
            { x: 125, y: 10, width: 70, height: 28, opacity: 0.55 },
            { x: 100, y: 10, width: 30, height: 22, opacity: 0.4 },
          ],
          arrows: [
            { x1: 12, y1: 8, x2: 160.4, y2: 16, n: 1, nAt: 'end', swing: 'out', outcome: 'cleared', headerWon: 'possible' },
            { x1: 12, y1: 8, x2: 145.6, y2: 22.8, n: 2, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'confirmed' },
            { x1: 12, y1: 8, x2: 148.8, y2: 24.4, n: 3, nAt: 'end', swing: 'in', outcome: 'goal', headerWon: 'possible' },
            { x1: 12, y1: 8, x2: 112.0, y2: 14.0, n: 4, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 155.2, y2: 27.6, n: 5, nAt: 'end', swing: 'in', outcome: 'cleared', headerWon: 'possible' },
            { x1: 12, y1: 8, x2: 118.4, y2: 17.2, n: 6, nAt: 'end', swing: 'in', outcome: 'save', headerWon: 'possible' },
            { x1: 12, y1: 8, x2: 161.6, y2: 30.8, n: 7, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 12, y1: 8, x2: 164.8, y2: 32.4, n: 8, nAt: 'end', swing: 'in', outcome: 'goal', headerWon: 'possible' },
            { x1: 12, y1: 8, x2: 168.0, y2: 22.0, n: 9, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'confirmed' },
            { x1: 12, y1: 8, x2: 131.2, y2: 23.6, n: 10, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 216.4, y2: 37.2, n: 11, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 177.6, y2: 26.8, n: 12, nAt: 'end', swing: 'in', outcome: 'cleared' },
          ],
          note: { en: "Esposito #4 (right foot) ×11 (5 marked likely); Colafrancesco #3 (left foot) ×1 (1 marked likely).", it: "Esposito #4 (right foot) ×11 (5 segnati come likely); Colafrancesco #3 (left foot) ×1 (1 segnati come likely)." },
          noteTitle: { en: "Takers (left):", it: "Battitori (sinistra):" },
          orderedNotesTitle: { en: "In order (yellow numbers on the pitch):", it: "In ordine (numeri gialli sul campo):" },
          orderedNotes: [
            { en: "C03 — likely Colafrancesco #3 (taker marked likely), left foot, outswinger driven → central, inside the 6-yard box, close to the far post; cleared; FRO regains 2nd ball · YELLOW HEADER possible (one pass only)", it: "C03 — likely Colafrancesco #3 (taker marked likely), piede sinistro, traiettoria uscente tesa → centrale, dentro i 6 metri, vicino al secondo palo; cleared; FRO regains 2nd ball · TESTA GIALLO possibile (una sola passata)" },
            { en: "C07 — likely Esposito #4 (taker marked likely), right foot, inswinger lofted → central, on the 6-yard line / towards the spot; near-post flick over bar · YELLOW HEADER confirmed (both passes)", it: "C07 — likely Esposito #4 (taker marked likely), piede destro, traiettoria rientrante alta → centrale, sulla linea dei 6 m / verso il dischetto; near-post flick over bar · TESTA GIALLO confermata (entrambe le passate)" },
            { en: "C08 — likely Esposito #4 (taker marked likely), right foot, inswinger lofted → central, on the 6-yard line / towards the spot; GOAL header · YELLOW HEADER possible (one pass only)", it: "C08 — likely Esposito #4 (taker marked likely), piede destro, traiettoria rientrante alta → centrale, sulla linea dei 6 m / verso il dischetto; GOAL header · TESTA GIALLO possibile (una sola passata)" },
            { en: "C11 — Esposito #4, right foot, inswinger → near post, inside the 6-yard box; cleared", it: "C11 — Esposito #4, piede destro, traiettoria rientrante → primo palo, dentro i 6 metri; cleared" },
            { en: "C12 — Esposito #4, right foot, inswinger → central, on the 6-yard line / towards the spot; cleared · YELLOW HEADER possible (one pass only)", it: "C12 — Esposito #4, piede destro, traiettoria rientrante → centrale, sulla linea dei 6 m / verso il dischetto; cleared · TESTA GIALLO possibile (una sola passata)" },
            { en: "C16 — Esposito #4, right foot, inswinger → near post, inside the 6-yard box; punched to edge; FRO shot on target · YELLOW HEADER possible (one pass only)", it: "C16 — Esposito #4, piede destro, traiettoria rientrante → primo palo, dentro i 6 metri; punched to edge; FRO shot on target · TESTA GIALLO possibile (una sola passata)" },
            { en: "C18 — Esposito #4, right foot, inswinger high → central, on the 6-yard line / towards the spot; header off target · YELLOW HEADER possible (one pass only)", it: "C18 — Esposito #4, piede destro, traiettoria rientrante alta → centrale, sulla linea dei 6 m / verso il dischetto; header off target · TESTA GIALLO possibile (una sola passata)" },
            { en: "C20 — Esposito #4, right foot, inswinger → central, on the 6-yard line / towards the spot; near-post flick across goal out · YELLOW HEADER possible (one pass only)", it: "C20 — Esposito #4, piede destro, traiettoria rientrante → centrale, sulla linea dei 6 m / verso il dischetto; near-post flick across goal out · TESTA GIALLO possibile (una sola passata)" },
            { en: "C22 — Esposito #4, right foot, inswinger lofted → central, inside the 6-yard box; header over · YELLOW HEADER confirmed (both passes)", it: "C22 — Esposito #4, piede destro, traiettoria rientrante alta → centrale, dentro i 6 metri; header over · TESTA GIALLO confermata (entrambe le passate)" },
            { en: "C23 — likely Esposito #4 (taker marked likely), right foot, inswinger driven → near post, inside the 6-yard box; cleared", it: "C23 — likely Esposito #4 (taker marked likely), piede destro, traiettoria rientrante tesa → primo palo, dentro i 6 metri; cleared" },
            { en: "C24 — likely Esposito #4 (taker marked likely), right foot, inswinger lofted → far post, on the 6-yard line / towards the spot; cleared; edge player intercepts", it: "C24 — likely Esposito #4 (taker marked likely), piede destro, traiettoria rientrante alta → secondo palo, sulla linea dei 6 m / verso il dischetto; cleared; edge player intercepts" },
            { en: "C25 — likely Esposito #4 (taker marked likely), right foot, inswinger driven → central, inside the 6-yard box; cleared", it: "C25 — likely Esposito #4 (taker marked likely), piede destro, traiettoria rientrante tesa → centrale, dentro i 6 metri; cleared" },
          ],
        },
        right: {
          zones: [
            { x: 125, y: 10, width: 70, height: 28, opacity: 0.55 },
            { x: 190, y: 10, width: 30, height: 22, opacity: 0.4 },
          ],
          arrows: [
            { x1: 308, y1: 8, x2: 140.8, y2: 20.4, n: 1, nAt: 'end', swing: 'out', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 144.0, y2: 22.0, n: 2, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 187.2, y2: 11.6, n: 3, nAt: 'end', swing: 'out', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 308, y1: 8, x2: 150.4, y2: 25.2, n: 4, nAt: 'end', swing: 'out', outcome: 'save', headerWon: 'possible' },
            { x1: 308, y1: 8, x2: 153.6, y2: 26.8, n: 5, nAt: 'end', swing: 'out', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 308, y1: 8, x2: 196.8, y2: 16.4, n: 6, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 200.0, y2: 18.0, n: 7, nAt: 'end', swing: 'in', outcome: 'goal', headerWon: 'possible' },
            { x1: 308, y1: 8, x2: 203.2, y2: 19.6, n: 8, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 308, y1: 8, x2: 206.4, y2: 21.2, n: 9, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 169.6, y2: 34.8, n: 10, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 308, y1: 8, x2: 130.8, y2: 24.4, n: 11, nAt: 'end', swing: 'in', outcome: 'save', headerWon: 'confirmed' },
            { x1: 308, y1: 8, x2: 134.0, y2: 26.0, n: 12, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 179.2, y2: 39.6, n: 13, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'possible' },
          ],
          note: { en: "Colafrancesco #3 (left foot) ×9 (1 marked likely); Esposito #4 (right foot) ×4 (4 marked likely).", it: "Colafrancesco #3 (left foot) ×9 (1 segnati come likely); Esposito #4 (right foot) ×4 (4 segnati come likely)." },
          noteTitle: { en: "Takers (right):", it: "Battitori (destra):" },
          orderedNotesTitle: { en: "In order (yellow numbers on the pitch):", it: "In ordine (numeri gialli sul campo):" },
          orderedNotes: [
            { en: "C01 — likely Esposito #4 (taker marked likely), right foot, outswinger lofted → central, on the 6-yard line / towards the spot; cleared; 2nd ball shot off from edge", it: "C01 — likely Esposito #4 (taker marked likely), piede destro, traiettoria uscente alta → centrale, sulla linea dei 6 m / verso il dischetto; cleared; 2nd ball shot off from edge" },
            { en: "C02 — likely Colafrancesco #3 (taker marked likely), left foot, inswinger lofted → central, on the 6-yard line / towards the spot; cleared", it: "C02 — likely Colafrancesco #3 (taker marked likely), piede sinistro, traiettoria rientrante alta → centrale, sulla linea dei 6 m / verso il dischetto; cleared" },
            { en: "C04 — likely Esposito #4 (taker marked likely), right foot, outswinger lofted → near post, inside the 6-yard box; free header over bar · YELLOW HEADER possible (one pass only)", it: "C04 — likely Esposito #4 (taker marked likely), piede destro, traiettoria uscente alta → primo palo, dentro i 6 metri; free header over bar · TESTA GIALLO possibile (una sola passata)" },
            { en: "C05 — likely Esposito #4 (taker marked likely), right foot, outswinger lofted → central, on the 6-yard line / towards the spot; header on target saved · YELLOW HEADER possible (one pass only)", it: "C05 — likely Esposito #4 (taker marked likely), piede destro, traiettoria uscente alta → centrale, sulla linea dei 6 m / verso il dischetto; header on target saved · TESTA GIALLO possibile (una sola passata)" },
            { en: "C06 — likely Esposito #4 (taker marked likely), right foot, outswinger lofted → central, on the 6-yard line / towards the spot; header wide · YELLOW HEADER possible (one pass only)", it: "C06 — likely Esposito #4 (taker marked likely), piede destro, traiettoria uscente alta → centrale, sulla linea dei 6 m / verso il dischetto; header wide · TESTA GIALLO possibile (una sola passata)" },
            { en: "C09 — Colafrancesco #3, left foot, inswinger → near post, inside the 6-yard box; cleared", it: "C09 — Colafrancesco #3, piede sinistro, traiettoria rientrante → primo palo, dentro i 6 metri; cleared" },
            { en: "C10 — Colafrancesco #3, left foot, inswinger → near post, inside the 6-yard box; header saved on line; GOAL from rebound · YELLOW HEADER possible (one pass only)", it: "C10 — Colafrancesco #3, piede sinistro, traiettoria rientrante → primo palo, dentro i 6 metri; header saved on line; GOAL from rebound · TESTA GIALLO possibile (una sola passata)" },
            { en: "C13 — Colafrancesco #3, left foot, inswinger → near post, inside the 6-yard box; near-post flick wide · YELLOW HEADER possible (one pass only)", it: "C13 — Colafrancesco #3, piede sinistro, traiettoria rientrante → primo palo, dentro i 6 metri; near-post flick wide · TESTA GIALLO possibile (una sola passata)" },
            { en: "C14 — Colafrancesco #3, left foot, inswinger → near post, inside the 6-yard box; cleared", it: "C14 — Colafrancesco #3, piede sinistro, traiettoria rientrante → primo palo, dentro i 6 metri; cleared" },
            { en: "C15 — Colafrancesco #3, left foot, inswinger driven → central, on the 6-yard line / towards the spot; header over · YELLOW HEADER possible (one pass only)", it: "C15 — Colafrancesco #3, piede sinistro, traiettoria rientrante tesa → centrale, sulla linea dei 6 m / verso il dischetto; header over · TESTA GIALLO possibile (una sola passata)" },
            { en: "C17 — Colafrancesco #3, left foot, inswinger driven → far post, inside the 6-yard box; header on target saved; scramble · YELLOW HEADER confirmed (both passes)", it: "C17 — Colafrancesco #3, piede sinistro, traiettoria rientrante tesa → secondo palo, dentro i 6 metri; header on target saved; scramble · TESTA GIALLO confermata (entrambe le passate)" },
            { en: "C19 — Colafrancesco #3, left foot, inswinger driven → far post, inside the 6-yard box; cleared near post", it: "C19 — Colafrancesco #3, piede sinistro, traiettoria rientrante tesa → secondo palo, dentro i 6 metri; cleared near post" },
            { en: "C21 — Colafrancesco #3, left foot, inswinger driven → central, on the 6-yard line / towards the spot; cleared; 2nd ball shot wide · YELLOW HEADER possible (one pass only)", it: "C21 — Colafrancesco #3, piede sinistro, traiettoria rientrante tesa → centrale, sulla linea dei 6 m / verso il dischetto; cleared; 2nd ball shot wide · TESTA GIALLO possibile (una sola passata)" },
          ],
        },
        takers: [
          { player: 'Esposito #4', foot: { en: 'Right', it: 'Destro' }, total: 15, fromLeft: 11, fromRight: 4 },
          { player: 'Colafrancesco #3', foot: { en: 'Left', it: 'Sinistro' }, total: 10, fromLeft: 1, fromRight: 9 },
        ],
      },
      freeKicks: {
        left: {
          arrows: [
            { x1: 85, y1: 150, x2: 200, y2: 16, n: 1, nAt: 'end', swing: 'in', outcome: 'save', headerWon: 'possible' },
            { x1: 85, y1: 130, x2: 160, y2: 36, n: 2, nAt: 'end', swing: 'in', outcome: 'offTarget' },
            { x1: 50, y1: 130, x2: 160, y2: 36, n: 3, nAt: 'end', swing: 'in', outcome: 'cleared', headerWon: 'possible' },
          ],
          note: { en: "Esposito #4 (right foot) ×2; right-footer (likely Esposito #4) ×1.", it: "Esposito #4 (piede destro) ×2; destro (likely Esposito #4) ×1." },
          noteTitle: { en: "Takers (left):", it: "Battitori (sinistra):" },
          orderedNotesTitle: { en: "In order (yellow numbers on the pitch):", it: "In ordine (numeri gialli sul campo):" },
          orderedNotes: [
            { en: "F02 — Esposito #4, left half-space ~35m, lofted cross → far post; knock-down -> shot saved · YELLOW HEADER (CSV)", it: "F02 — Esposito #4, left half-space ~35m, lofted cross → far post; knock-down -> shot saved · TESTA GIALLO (CSV)" },
            { en: "F04 — right-footer (left-footer dummies) (taker marked likely), left half-space ~30m, driven cross → central; cleared; 2nd ball long shot over", it: "F04 — right-footer (left-footer dummies) (taker marked likely), left half-space ~30m, driven cross → central; cleared; 2nd ball long shot over" },
            { en: "F12 — Esposito #4, left wide ~30m, inswinger → central; header on target caught · YELLOW HEADER (CSV)", it: "F12 — Esposito #4, left wide ~30m, inswinger → central; header on target caught · TESTA GIALLO (CSV)" },
          ],
        },
        right: {
          arrows: [
            { x1: 240, y1: 150, x2: 120, y2: 16, n: 1, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 240, y1: 150, x2: 120, y2: 16, n: 2, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 275, y1: 128, x2: 160, y2: 20, n: 3, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 275, y1: 128, x2: 120, y2: 16, n: 4, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 275, y1: 150, x2: 120, y2: 16, n: 5, nAt: 'end', swing: 'in', outcome: 'goal', headerWon: 'possible' },
          ],
          note: { en: "Colafrancesco #3 (left foot) ×4; Esposito #4 (right foot, likely) ×1.", it: "Colafrancesco #3 (piede sinistro) ×4; Esposito #4 (piede destro, likely) ×1." },
          noteTitle: { en: "Takers (right):", it: "Battitori (destra):" },
          orderedNotesTitle: { en: "In order (yellow numbers on the pitch):", it: "In ordine (numeri gialli sul campo):" },
          orderedNotes: [
            { en: "F03 — likely Esposito #4 (taker marked likely), right half-space ~40m, lofted cross → far post; cleared for throw-in", it: "F03 — likely Esposito #4 (taker marked likely), right half-space ~40m, lofted cross → far post; cleared for throw-in" },
            { en: "F05 — Colafrancesco #3 (R-footer dummies), right half-space ~35m, lofted cross → central/far post; cleared", it: "F05 — Colafrancesco #3 (R-footer dummies), right half-space ~35m, lofted cross → central/far post; cleared" },
            { en: "F06 — Colafrancesco #3, right wide ~30m, inswinger → central near 6-yard; header over · YELLOW HEADER (CSV)", it: "F06 — Colafrancesco #3, right wide ~30m, inswinger → central near 6-yard; header over · TESTA GIALLO (CSV)" },
            { en: "F07 — Colafrancesco #3, right central-wide ~30m, inswinger → far post/deep central; header wide · YELLOW HEADER (CSV)", it: "F07 — Colafrancesco #3, right central-wide ~30m, inswinger → far post/deep central; header wide · TESTA GIALLO (CSV)" },
            { en: "F08 — Colafrancesco #3, right wide ~35m, inswinger → far post; header across goal; far-post slide misses · YELLOW HEADER (CSV)", it: "F08 — Colafrancesco #3, right wide ~35m, inswinger → far post; header across goal; far-post slide misses · TESTA GIALLO (CSV)" },
          ],
        },
        centre: {
          arrows: [
            { x1: 160, y1: 140, x2: 200, y2: 16, n: 1, nAt: 'end', swing: 'in', outcome: 'save', headerWon: 'possible' },
            { x1: 130, y1: 155, x2: 160, y2: 54, n: 2, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 190, y1: 120, x2: 120, y2: 16, n: 3, nAt: 'end', swing: 'in', outcome: 'offTarget', headerWon: 'possible' },
            { x1: 130, y1: 155, x2: 160, y2: 54, n: 4, nAt: 'end', swing: 'in', outcome: 'cleared' },
          ],
          note: { en: "Esposito #4 (right foot) ×2; Colafrancesco #3 (left foot) ×2.", it: "Esposito #4 (piede destro) ×2; Colafrancesco #3 (piede sinistro) ×2." },
          noteTitle: { en: "Takers (central):", it: "Battitori (centrale):" },
          orderedNotesTitle: { en: "In order (yellow numbers on the pitch):", it: "In ordine (numeri gialli sul campo):" },
          orderedNotes: [
            { en: "F01 — Esposito #4, central ~35m, lofted cross → far post right side; knock-down -> shot saved (offside) · YELLOW HEADER (CSV)", it: "F01 — Esposito #4, central ~35m, lofted cross → far post right side; knock-down -> shot saved (offside) · TESTA GIALLO (CSV)" },
            { en: "F09 — Esposito #4, central-left ~40m, driven/lofted → penalty spot; headed clear", it: "F09 — Esposito #4, central-left ~40m, driven/lofted → penalty spot; headed clear" },
            { en: "F10 — Colafrancesco #3 (Esposito decoy), central-right ~25m, inswinger floated → far post; header wide · YELLOW HEADER (CSV)", it: "F10 — Colafrancesco #3 (Esposito decoy), central-right ~25m, inswinger floated → far post; header wide · TESTA GIALLO (CSV)" },
            { en: "F11 — Esposito #4 (Colafrancesco over ball), central-left ~35m, lofted → penalty spot; headed clear", it: "F11 — Esposito #4 (Colafrancesco over ball), central-left ~35m, lofted → penalty spot; headed clear" },
          ],
        },
        takers: [
          { player: 'Esposito #4', foot: { en: 'Right', it: 'Destro' }, total: 5, fromLeft: 2, fromRight: 1, fromCentre: 2 },
          { player: 'Colafrancesco #3', foot: { en: 'Left', it: 'Sinistro' }, total: 6, fromLeft: 0, fromRight: 4, fromCentre: 2 },
          { player: { en: 'Right-footer (likely Esposito #4)', it: 'Destro (likely Esposito #4)' }, foot: { en: 'Right', it: 'Destro' }, total: 1, fromLeft: 1, fromRight: 0, fromCentre: 0 },
        ],
      },
    };
  }
}

/** Porto set-piece clips (Vimeo folders Piazzati Offensivi / clips piazzati offensivi / piazzati difensivi / clips piazzati difensivi, synced 1 Nov 2026). */
{
  const portoSp = OPPONENTS.find((o) => o.id === "porto");
  if (portoSp) {
    portoSp.clips = [
      ...portoSp.clips,
      {
        id: "porto-sp-corner-1242096921",
        title: { en: "Corner 1", it: "Angolo 1" },
        comments: { en: "Porto set pieces · Vimeo Piazzati Offensivi · 44:25", it: "Palle inattive Porto · Vimeo Piazzati Offensivi · 44:25" },
        videoFile: "https://vimeo.com/1242096921/1a3c94be14",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-corner-1242096919",
        title: { en: "Corner 2", it: "Angolo 2" },
        comments: { en: "Porto set pieces · Vimeo Piazzati Offensivi · 50:05", it: "Palle inattive Porto · Vimeo Piazzati Offensivi · 50:05" },
        videoFile: "https://vimeo.com/1242096919/52473eeeb4",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-corner-1242096916",
        title: { en: "Corner 3", it: "Angolo 3" },
        comments: { en: "Porto set pieces · Vimeo Piazzati Offensivi · 52:26", it: "Palle inattive Porto · Vimeo Piazzati Offensivi · 52:26" },
        videoFile: "https://vimeo.com/1242096916/893f8b22ad",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-corner-1242096918",
        title: { en: "Corner 4", it: "Angolo 4" },
        comments: { en: "Porto set pieces · Vimeo Piazzati Offensivi · 65:26", it: "Palle inattive Porto · Vimeo Piazzati Offensivi · 65:26" },
        videoFile: "https://vimeo.com/1242096918/df66c51073",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-corner-1242096974",
        title: { en: "Corner 5", it: "Angolo 5" },
        comments: { en: "Porto set pieces · Vimeo Piazzati Offensivi · 71:30", it: "Palle inattive Porto · Vimeo Piazzati Offensivi · 71:30" },
        videoFile: "https://vimeo.com/1242096974/1a6b3b2950",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-corner-1242096978",
        title: { en: "Corner 6", it: "Angolo 6" },
        comments: { en: "Porto set pieces · Vimeo Piazzati Offensivi · 86:53", it: "Palle inattive Porto · Vimeo Piazzati Offensivi · 86:53" },
        videoFile: "https://vimeo.com/1242096978/4fa70b4559",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-corner-1242096981",
        title: { en: "Corner 7", it: "Angolo 7" },
        comments: { en: "Porto set pieces · Vimeo Piazzati Offensivi · 102:09", it: "Palle inattive Porto · Vimeo Piazzati Offensivi · 102:09" },
        videoFile: "https://vimeo.com/1242096981/12c4c3a57e",
        section: "attacking-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097224",
        title: { en: "Defending corner 2", it: "Angolo subito 2" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 21:59", it: "Palle inattive Porto · Vimeo piazzati difensivi · 21:59" },
        videoFile: "https://vimeo.com/1242097224/e26886c3d7",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097220",
        title: { en: "Defending corner 3", it: "Angolo subito 3" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 27:57", it: "Palle inattive Porto · Vimeo piazzati difensivi · 27:57" },
        videoFile: "https://vimeo.com/1242097220/be8e3cd3a3",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097215",
        title: { en: "Defending corner 4", it: "Angolo subito 4" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 28:31", it: "Palle inattive Porto · Vimeo piazzati difensivi · 28:31" },
        videoFile: "https://vimeo.com/1242097215/f66f48e25d",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097207",
        title: { en: "Defending corner 5", it: "Angolo subito 5" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 29:00", it: "Palle inattive Porto · Vimeo piazzati difensivi · 29:00" },
        videoFile: "https://vimeo.com/1242097207/dbc0e2444d",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097163",
        title: { en: "Defending corner 6", it: "Angolo subito 6" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 30:22", it: "Palle inattive Porto · Vimeo piazzati difensivi · 30:22" },
        videoFile: "https://vimeo.com/1242097163/84fc8e1d8c",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097161",
        title: { en: "Defending corner 7", it: "Angolo subito 7" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 38:06", it: "Palle inattive Porto · Vimeo piazzati difensivi · 38:06" },
        videoFile: "https://vimeo.com/1242097161/9e9b39dac9",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097151",
        title: { en: "Defending corner 8", it: "Angolo subito 8" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 46:42", it: "Palle inattive Porto · Vimeo piazzati difensivi · 46:42" },
        videoFile: "https://vimeo.com/1242097151/08a56087fb",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097150",
        title: { en: "Defending corner 9", it: "Angolo subito 9" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 52:30", it: "Palle inattive Porto · Vimeo piazzati difensivi · 52:30" },
        videoFile: "https://vimeo.com/1242097150/19d7b3d979",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097139",
        title: { en: "Defending corner 10", it: "Angolo subito 10" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 54:59", it: "Palle inattive Porto · Vimeo piazzati difensivi · 54:59" },
        videoFile: "https://vimeo.com/1242097139/03e7b3cd05",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097130",
        title: { en: "Defending corner 13", it: "Angolo subito 13" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 69:44", it: "Palle inattive Porto · Vimeo piazzati difensivi · 69:44" },
        videoFile: "https://vimeo.com/1242097130/c64586e9a7",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097101",
        title: { en: "Defending corner 14", it: "Angolo subito 14" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 79:36", it: "Palle inattive Porto · Vimeo piazzati difensivi · 79:36" },
        videoFile: "https://vimeo.com/1242097101/87c6992b78",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097104",
        title: { en: "Defending corner 15", it: "Angolo subito 15" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 100:47", it: "Palle inattive Porto · Vimeo piazzati difensivi · 100:47" },
        videoFile: "https://vimeo.com/1242097104/a67e872a8a",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097102",
        title: { en: "Defending corner 16", it: "Angolo subito 16" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 111:38", it: "Palle inattive Porto · Vimeo piazzati difensivi · 111:38" },
        videoFile: "https://vimeo.com/1242097102/169394f799",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
      {
        id: "porto-sp-dcorner-1242097103",
        title: { en: "Defending corner 17", it: "Angolo subito 17" },
        comments: { en: "Porto set pieces · Vimeo piazzati difensivi · 112:52", it: "Palle inattive Porto · Vimeo piazzati difensivi · 112:52" },
        videoFile: "https://vimeo.com/1242097103/f01b023592",
        section: "defending-corners",
        tags: ["vimeo", "opposition", "set-piece"],
      },
    ];
  }
}

{
  /**
   * Porto OFFENSIVE set pieces — Francesco's analysis of 13 clips from three matches (PSV, Man City, Betis), 1 Nov 2026.
   * Source: /workspace/porto_setpieces.md. Sides are as seen attacking the goal at the top (same as Spezia/Monopoli).
   * The 14:41 "free kick" vs Betis is a corner (per Francesco): shown under right corners as #6 with a note.
   * Takers: only #10 is readable; everyone else by foot. Target dots are zones, not exact landing points.
   * Free-kick origins are drawn at the stated distance (35 m = 160, 30 m = 138), capped at the bottom edge for 40–45 m.
   */
  const portoSp = OPPONENTS.find((o) => o.id === "porto");
  if (portoSp) {
    portoSp.setPieces = {
      keyNotesTitle: {
        en: 'Key notes — Porto attacking: 13 set pieces (8 corners, 5 free kicks)',
        it: 'Note chiave — Porto in attacco: 13 palle inattive (8 calci d’angolo, 5 punizioni)',
      },
      keyNotes: [
        {
          en: 'Porto mostly deliver inswingers (10 of 13). Corners go to the near post, and wide free kicks go to the far post or the central area.',
          it: 'Il Porto batte soprattutto con traiettoria rientrante (10 su 13). I calci d’angolo vanno sul primo palo, le punizioni da fuori sul secondo palo o in zona centrale.',
        },
        {
          en: 'The free kicks were their most dangerous delivery here: a goal (60:45 vs PSV), a post (51:43 vs PSV) and a save (40:32 vs PSV).',
          it: 'Le punizioni sono state la loro battuta più pericolosa: un gol (60:45 contro il PSV), un palo (51:43 contro il PSV) e una parata (40:32 contro il PSV).',
        },
        {
          en: 'Sample: 13 clips from three matches — vs PSV (red/white), vs Man City (black) and vs Betis. The match is only given for the free kicks.',
          it: 'Campione: 13 clip da tre partite — contro il PSV (maglia rossa/bianca), contro il Man City (maglia nera) e contro il Betis. La partita è indicata solo per le punizioni.',
        },
        {
          en: 'Corners: 6 from the right, 2 from the left. Near post 5 · penalty area 2 · short 1. Delivery: 6 inswingers, 1 outswinger (44:25, hit the top of the bar), 1 short pass (71:30).',
          it: 'Calci d’angolo: 6 da destra, 2 da sinistra. Primo palo 5 · area di rigore 2 · corto 1. Battuta: 6 rientranti, 1 uscente (44:25, colpita la parte alta della traversa), 1 passaggio corto (71:30).',
        },
        {
          en: 'The 14:41 clip vs Betis was logged as a free kick but is actually a corner (right side, near post, inswinger, headed clear): it is shown under right corners as #6.',
          it: 'La clip 14:41 contro il Betis era stata registrata come punizione ma è in realtà un calcio d’angolo (da destra, primo palo, traiettoria rientrante, respinto di testa): è mostrata tra i calci d’angolo da destra come n. 6.',
        },
        {
          en: 'Free kicks: 5 (4 wide, 1 central). Wide ones: far post 2 · penalty area 1 · edge of the box 1. Central: penalty area 1 (inswinger, low confidence). Only #10 could be identified as a taker; the others are listed by foot.',
          it: 'Punizioni: 5 (4 laterali, 1 centrale). Quelle laterali: secondo palo 2 · area di rigore 1 · limite dell’area 1. Centrale: area di rigore 1 (traiettoria rientrante, poco sicuro). Solo il #10 è stato identificato come battitore; gli altri sono indicati per piede.',
        },
      ],
      corners: {
        left: {
          arrows: [
            { x1: 12, y1: 8, x2: 148, y2: 44, n: 1, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 134, y2: 18, n: 2, nAt: 'end', swing: 'in', outcome: 'cleared' },
          ],
          note: {
            en: 'Right foot ×2 (taker not identified).',
            it: 'Piede destro ×2 (battitore non identificato).',
          },
          noteTitle: { en: 'Takers (left):', it: 'Battitori (sinistra):' },
          orderedNotesTitle: { en: 'In order (yellow numbers on the pitch):', it: 'In ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Angolo 2 (clip 50:05, match clock 41:01) — right foot, inswinger into the penalty area, defender headed clear', it: 'Angolo 2 (clip 50:05, minuto 41:01) — piede destro, traiettoria rientrante in area di rigore, il difensore respinge di testa' },
            { en: 'Angolo 4 (clip 65:26, match clock 53:13) — right foot, inswinger to the near post, defender cleared', it: 'Angolo 4 (clip 65:26, minuto 53:13) — piede destro, traiettoria rientrante sul primo palo, respinto dal difensore' },
          ],
        },
        right: {
          arrows: [
            { x1: 308, y1: 8, x2: 166, y2: 14, n: 1, nAt: 'end', swing: 'out', outcome: 'woodwork' },
            { x1: 308, y1: 8, x2: 206, y2: 26, n: 2, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 284, y2: 32, n: 3, nAt: 'end', swing: 'short' },
            { x1: 308, y1: 8, x2: 172, y2: 52, n: 4, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 186, y2: 34, n: 5, nAt: 'end', swing: 'in', outcome: 'save' },
            { x1: 308, y1: 8, x2: 196, y2: 12, n: 6, nAt: 'end', swing: 'in', outcome: 'cleared' },
          ],
          note: {
            en: '#10 (left foot) ×1 (52:26). Left foot ×2 (86:53, 102:09) and right foot ×3 (44:25, 71:30, 14:41) — taker not identified.',
            it: '#10 (piede sinistro) ×1 (52:26). Piede sinistro ×2 (86:53, 102:09) e piede destro ×3 (44:25, 71:30, 14:41) — battitore non identificato.',
          },
          noteTitle: { en: 'Takers (right):', it: 'Battitori (destra):' },
          orderedNotesTitle: { en: 'In order (yellow numbers on the pitch):', it: 'In ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Angolo 1 (clip 44:25, match clock 35:34) — right foot, OUTswinger to the near post, attacker’s header hit the top of the bar', it: 'Angolo 1 (clip 44:25, minuto 35:34) — piede destro, traiettoria USCENTE sul primo palo, colpo di testa dell’attaccante sulla parte alta della traversa' },
            { en: 'Angolo 3 (clip 52:26, match clock 45+2) — #10, left foot, inswinger to the near post, defender headed clear', it: 'Angolo 3 (clip 52:26, minuto 45+2) — #10, piede sinistro, traiettoria rientrante sul primo palo, il difensore respinge di testa' },
            { en: 'Angolo 5 (clip 71:30, match clock 59:16) — right foot, short corner, played short to a teammate (dashed arrow)', it: 'Angolo 5 (clip 71:30, minuto 59:16) — piede destro, calcio d’angolo corto, palla corta a un compagno (freccia tratteggiata)' },
            { en: 'Angolo 6 (clip 86:53, match clock 74:49) — left foot, inswinger into the penalty area, defender headed clear', it: 'Angolo 6 (clip 86:53, minuto 74:49) — piede sinistro, traiettoria rientrante in area di rigore, il difensore respinge di testa' },
            { en: 'Angolo 7 (clip 102:09, match clock 74:34) — left foot, inswinger to the near post, goalkeeper punched clear', it: 'Angolo 7 (clip 102:09, minuto 74:34) — piede sinistro, traiettoria rientrante sul primo palo, il portiere respinge di pugno' },
            { en: 'Clip 14:41 vs Betis — logged as a free kick, actually a corner: right foot, inswinger to the near post, defender headed clear', it: 'Clip 14:41 contro il Betis — registrata come punizione, in realtà un calcio d’angolo: piede destro, traiettoria rientrante sul primo palo, il difensore respinge di testa' },
          ],
        },
        takers: [
          { player: '#10', foot: { en: 'Left', it: 'Sinistro' }, total: 1, fromLeft: 0, fromRight: 1 },
          { player: { en: 'Not identified', it: 'Non identificato' }, foot: { en: 'Right', it: 'Destro' }, total: 5, fromLeft: 2, fromRight: 3 },
          { player: { en: 'Not identified', it: 'Non identificato' }, foot: { en: 'Left', it: 'Sinistro' }, total: 2, fromLeft: 0, fromRight: 2 },
        ],
      },
      freeKicks: {
        left: {
          arrows: [
            { x1: 50, y1: 160, x2: 178, y2: 18, n: 1, nAt: 'end', swing: 'in', outcome: 'save' },
            { x1: 44, y1: 172, x2: 152, y2: 48, n: 2, nAt: 'end', swing: 'in', outcome: 'goal' },
          ],
          note: {
            en: 'Right foot ×2 (taker not identified).',
            it: 'Piede destro ×2 (battitore non identificato).',
          },
          noteTitle: { en: 'Takers (left):', it: 'Battitori (sinistra):' },
          orderedNotesTitle: { en: 'Left side, in order (yellow numbers on the pitch):', it: 'Lato sinistro, in ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Clip 40:32 vs PSV — wide left, about 35 m out, right foot, inswinger to the far post, attacker’s header saved', it: 'Clip 40:32 contro il PSV — da sinistra, circa 35 m, piede destro, traiettoria rientrante sul secondo palo, colpo di testa dell’attaccante parato' },
            { en: 'Clip 60:45 vs PSV — wide left, about 40 m out, right foot, inswinger into the penalty area, attacker’s header: GOAL', it: 'Clip 60:45 contro il PSV — da sinistra, circa 40 m, piede destro, traiettoria rientrante in area di rigore, colpo di testa dell’attaccante: GOL' },
          ],
        },
        right: {
          arrows: [
            { x1: 270, y1: 160, x2: 142, y2: 18, n: 1, nAt: 'end', swing: 'in', outcome: 'woodwork' },
            { x1: 274, y1: 172, x2: 192, y2: 70, n: 2, nAt: 'end', swing: 'out', outcome: 'cleared' },
          ],
          note: {
            en: 'Left foot ×1 (51:43), right foot ×1 (84:25) — takers not identified.',
            it: 'Piede sinistro ×1 (51:43), piede destro ×1 (84:25) — battitori non identificati.',
          },
          noteTitle: { en: 'Takers (right):', it: 'Battitori (destra):' },
          orderedNotesTitle: { en: 'Right side, in order (yellow numbers on the pitch):', it: 'Lato destro, in ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Clip 51:43 vs PSV — wide right, about 35 m out, left foot, inswinger to the far post, attacker’s header hit the far post', it: 'Clip 51:43 contro il PSV — da destra, circa 35 m, piede sinistro, traiettoria rientrante sul secondo palo, colpo di testa dell’attaccante sul palo lontano' },
            { en: 'Clip 84:25 vs Man City — wide right, about 45 m out, right foot, OUTswinger to the edge of the box, defender headed clear', it: 'Clip 84:25 contro il Man City — da destra, circa 45 m, piede destro, traiettoria USCENTE al limite dell’area, il difensore respinge di testa' },
          ],
        },
        centre: {
          arrows: [
            { x1: 160, y1: 138, x2: 160, y2: 46, n: 1, nAt: 'end', swing: 'in', outcome: 'offTarget' },
          ],
          note: {
            en: 'Right foot ×1 (taker not identified).',
            it: 'Piede destro ×1 (battitore non identificato).',
          },
          noteTitle: { en: 'Taker (central):', it: 'Battitore (centrale):' },
          orderedNotesTitle: { en: 'In order (yellow number on the pitch):', it: 'In ordine (numero giallo sul campo):' },
          orderedNotes: [
            { en: 'Clip 7:50 vs Betis — central, about 30 m out, right foot, inswinger into the penalty area (low confidence), attacker’s header off target', it: 'Clip 7:50 contro il Betis — centrale, circa 30 m, piede destro, traiettoria rientrante in area di rigore (poco sicuro), colpo di testa dell’attaccante fuori bersaglio' },
          ],
        },
        takers: [
          { player: { en: 'Not identified', it: 'Non identificato' }, foot: { en: 'Right', it: 'Destro' }, total: 4, fromLeft: 2, fromRight: 1, fromCentre: 1 },
          { player: { en: 'Not identified', it: 'Non identificato' }, foot: { en: 'Left', it: 'Sinistro' }, total: 1, fromLeft: 0, fromRight: 1, fromCentre: 0 },
        ],
      },
    };
  }
}

{
  const bruggeSet = OPPONENTS.find((o) => o.id === 'club-brugge');
  if (bruggeSet) {
    bruggeSet.setPieces = {
      source: {
        en: 'Four UEFA Youth League matches (vs Liverpool 25 November 2026, vs PSV, vs Inter and vs RC Lens). 20 corner takes from 19 clips (the 49:24 clip has two) and 15 free kicks. Times are the scoreboard clock when it was readable; some clips only have the tag time.',
        it: 'Quattro partite di UEFA Youth League (contro il Liverpool il 25 novembre 2026, contro il PSV, contro l’Inter e contro il RC Lens). 20 calci d’angolo da 19 clip (la clip 49:24 ne contiene due) e 15 punizioni. I minuti indicati sono quelli del tabellone quando erano leggibili; alcune clip hanno solo il tempo del tag.',
      },
      keyNotesTitle: {
        en: 'Key notes — Club Brugge attacking: 36 set pieces (20 corner takes, 15 free kicks, 1 penalty)',
        it: 'Note chiave — Club Brugge in attacco: 36 palle inattive (20 calci d’angolo, 15 punizioni, 1 calcio di rigore)',
      },
      keyNotes: [
        {
          en: 'The main delivery is a right-footed taker: outswingers from the right and inswingers from the left. The ball most often goes to the penalty spot, the central six-yard box, or the near post.',
          it: 'La battuta principale è di un calciatore destro: traiettorie uscenti da destra e rientranti da sinistra. La palla va più spesso sul dischetto del rigore, al centro dei 6 metri o sul primo palo.',
        },
        {
          en: '#85 Koren (right foot) is confirmed only on the direct free kicks vs Liverpool at 05:11 (saved, low to the taker’s bottom left) and 54:02 (saved, near-post top corner), and on the long ball vs PSV at 40:27. Other shirt readings such as #8 or #10 were misreads of two-digit shirts and are not published. A left-footed corner taker appears vs Inter and PSV. A second right-footed corner taker, with curly/afro hair, takes late corners vs Lens and Liverpool. The direct shots vs Lens (21:26) and Inter (89:48) look like the same profile as Koren, but the shirt was not confirmed, so they are listed by foot only.',
          it: 'Il #85 Koren (piede destro) è confermato solo sulle punizioni dirette contro il Liverpool al 05:11 (parata, bassa in basso a sinistra dal punto di vista del battitore) e al 54:02 (parata, angolo alto del primo palo), e sul lancio lungo contro il PSV al 40:27. Altre letture di maglia come #8 o #10 erano errori su numeri a due cifre e non vengono pubblicate. Un battitore mancino di calcio d’angolo compare contro l’Inter e il PSV. Un secondo battitore destro, con capelli ricci/afro, batte i calci d’angolo finali contro il Lens e il Liverpool. I tiri diretti contro il Lens (21:26) e l’Inter (89:48) hanno lo stesso profilo di Koren, ma la maglia non è stata confermata: sono indicati solo per piede.',
        },
        {
          en: 'Corners: 10 from the left, 10 from the right (20 takes). Targets: penalty spot 5 · central six-yard box 5 · near post 6 · far post 2 · edge of the box 1 · short 1 (takes that sit on the line between two zones are counted in the main target). The main pattern is right-foot outswingers from the right and right-foot inswingers from the left; there are also left-foot inswingers from the right, one left-foot outswinger from the left, and one short corner.',
          it: 'Calci d’angolo: 10 da sinistra, 10 da destra (20 battute). Destinazioni: dischetto del rigore 5 · centro dei 6 metri 5 · primo palo 6 · secondo palo 2 · limite dell’area 1 · corto 1 (le battute sul confine tra due zone sono contate nella destinazione principale). Il modulo principale è uscente di destro da destra e rientrante di destro da sinistra; ci sono anche rientranti di sinistro da destra, una uscente di sinistro da sinistra e un calcio d’angolo corto.',
        },
        {
          en: 'Free kicks: 15 (7 from the left, 1 from the right, 7 central). Wide or deeper free kicks are almost all right-footed crosses or long balls into the central box. Four were hit as direct shots: #85 Koren vs Liverpool at 05:11 (saved, 5-man wall) and 54:02 (saved, 3-man wall); an unidentified right foot vs Lens at 21:26 (woodwork, 4-man wall); and an unidentified right foot vs Inter at 89:48 (high and wide).',
          it: 'Punizioni: 15 (7 da sinistra, 1 da destra, 7 centrali). Quelle laterali o più lontane sono quasi tutte cross o lanci lunghi di destro verso il centro dell’area. Quattro sono state calciate in porta: il #85 Koren contro il Liverpool al 05:11 (parata, barriera da 5) e al 54:02 (parata, barriera da 3); un piede destro non identificato contro il Lens al 21:26 (palo/traversa, barriera da 4); e un piede destro non identificato contro l’Inter al 89:48 (alta e a lato).',
        },
        {
          en: 'Opposition goalkeepers almost always stay on their line at corners. The one clear exception is Inter at 49:03: the goalkeeper came off his line and punched a left-sided inswinger aimed at the central six-yard box. Other shot-stopping moments: PSV 44:29, diving save from a header; Liverpool 05:11 and 54:02, saves from #85 Koren’s direct free kicks; Liverpool 34:56–34:59, penalty save (low to the taker’s left; the keeper dived to his right, with no early movement); Lens 21:26, beaten, the ball hit the woodwork; Lens 76:30, collected a bouncing ball after a contested header.',
          it: 'I portieri avversari restano quasi sempre sulla linea di porta sui calci d’angolo. L’unica eccezione chiara è l’Inter al 49:03: il portiere esce e respinge di pugno una rientrante da sinistra diretta al centro dei 6 metri. Altri interventi: parata in tuffo del PSV al 44:29 su un colpo di testa; parate del Liverpool al 05:11 e al 54:02 sulle punizioni dirette del #85 Koren; parata del Liverpool sul calcio di rigore al 34:56–34:59 (basso alla sinistra del battitore; il portiere si tuffa alla sua destra, senza anticipare); il Lens al 21:26 viene battuto e la palla colpisce la struttura della porta; il Lens al 76:30 afferra la palla in rimbalzo dopo un contrasto di testa.',
        },
        {
          en: 'There is no penalty panel on this tab. The one penalty, vs Liverpool at 34:56–34:59 (right foot, low to the taker’s left, saved; the taker’s number was not readable), is in the Goalkeeper area. Clock notes: clip 48:27 is the Liverpool corner at 46:02, not a 48th-minute event; clip 46:04 is vs PSV, not Liverpool; clip 71:57 is the Lens free kick at 67:34 (3-2); clip 62:52 is the Lens corner at 58:17 (3-1).',
          it: 'In questa scheda non c’è un riquadro per i calci di rigore. L’unico calcio di rigore, contro il Liverpool al 34:56–34:59 (piede destro, basso alla sinistra del battitore, parato; il numero del tiratore non era leggibile), è nell’Area portieri. Note sui minuti: la clip 48:27 è il calcio d’angolo del Liverpool al 46:02, non un’azione del 48°; la clip 46:04 è contro il PSV, non contro il Liverpool; la clip 71:57 è la punizione del Lens al 67:34 (3-2); la clip 62:52 è il calcio d’angolo del Lens al 58:17 (3-1).',
        },
      ],
      corners: {
        left: {
          arrows: [
            { x1: 12, y1: 8, x2: 134, y2: 18, n: 1, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 196, y2: 16, n: 2, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 160, y2: 18, n: 3, nAt: 'end', swing: 'in', outcome: 'offTarget' },
            { x1: 12, y1: 8, x2: 154, y2: 22, n: 4, nAt: 'end', swing: 'in', outcome: 'save' },
            { x1: 12, y1: 8, x2: 140, y2: 26, n: 5, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 160, y2: 54, n: 6, nAt: 'end', swing: 'out', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 148, y2: 20, n: 7, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 128, y2: 16, n: 8, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 12, y1: 8, x2: 40, y2: 30, n: 9, nAt: 'end', swing: 'short' },
            { x1: 12, y1: 8, x2: 200, y2: 20, n: 10, nAt: 'end', swing: 'in', outcome: 'cleared' },
          ],
          note: {
            en: 'Right foot ×9 (taker not identified; one with curly/afro hair, 75:46 vs Liverpool). Left foot ×1 (64:05 vs Inter).',
            it: 'Piede destro ×9 (battitore non identificato; uno con capelli ricci/afro, 75:46 contro il Liverpool). Piede sinistro ×1 (64:05 contro l’Inter).',
          },
          noteTitle: { en: 'Takers (left):', it: 'Battitori (sinistra):' },
          orderedNotesTitle: { en: 'In order (yellow numbers on the pitch):', it: 'In ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Angolo 2 (clip 28:49, match clock 28:37) — vs Liverpool — right foot, inswinger to the near post, defender headed clear', it: 'Angolo 2 (clip 28:49, minuto 28:37) — contro il Liverpool — piede destro, traiettoria rientrante sul primo palo, il difensore respinge di testa' },
            { en: 'Angolo 4 (clip 41:23, match clock about 41:10) — vs Liverpool — right foot, inswinger to the far post, attacker headed across goal, then cleared', it: 'Angolo 4 (clip 41:23, minuto circa 41:10) — contro il Liverpool — piede destro, traiettoria rientrante sul secondo palo, l’attaccante devia di testa a traversare la porta, poi palla respinta' },
            { en: 'Angolo 6 (clip 46:04) — vs PSV — right foot, inswinger to the central six-yard box, attacker headed wide', it: 'Angolo 6 (clip 46:04) — contro il PSV — piede destro, traiettoria rientrante al centro dei 6 metri, colpo di testa dell’attaccante a lato' },
            { en: 'Angolo 8A (clip 49:24, match clock 49:03) — vs Inter (1-0) — right foot, inswinger to the central six-yard box, goalkeeper came off his line and punched clear', it: 'Angolo 8A (clip 49:24, minuto 49:03) — contro l’Inter (1-0) — piede destro, traiettoria rientrante al centro dei 6 metri, il portiere esce e respinge di pugno' },
            { en: 'Angolo 8B (clip 49:24, match clock 49:30) — vs Inter — right foot, inswinger to the near post / edge of the six-yard box, defender headed clear', it: 'Angolo 8B (clip 49:24, minuto 49:30) — contro l’Inter — piede destro, traiettoria rientrante sul primo palo / limite dei 6 metri, il difensore respinge di testa' },
            { en: 'Angolo 11 (clip 64:51, match clock 64:05) — vs Inter — left foot, outswinger to the penalty spot, defender headed clear', it: 'Angolo 11 (clip 64:51, minuto 64:05) — contro l’Inter — piede sinistro, traiettoria uscente sul dischetto del rigore, il difensore respinge di testa' },
            { en: 'Angolo 14 (clip 78:14, match clock 75:46) — vs Liverpool (4-2) — right foot (curly/afro hair), inswinger to the near post / central six-yard box, defender flicked on, then cleared', it: 'Angolo 14 (clip 78:14, minuto 75:46) — contro il Liverpool (4-2) — piede destro (capelli ricci/afro), traiettoria rientrante sul primo palo / centro dei 6 metri, il difensore anticipa di testa, poi palla respinta' },
            { en: 'Angolo 17 (clip 86:32, match clock 81:57) — vs Lens (4-2) — right foot, inswinger to the near post, defender headed clear', it: 'Angolo 17 (clip 86:32, minuto 81:57) — contro il Lens (4-2) — piede destro, traiettoria rientrante sul primo palo, il difensore respinge di testa' },
            { en: 'Angolo 18 (clip 88:08, match clock 86:48) — vs PSV (2-2) — right foot, short corner, teammate received and dribbled in (dashed arrow)', it: 'Angolo 18 (clip 88:08, minuto 86:48) — contro il PSV (2-2) — piede destro, calcio d’angolo corto, il compagno riceve e guida palla verso l’area (freccia tratteggiata)' },
            { en: 'Angolo 19 (clip 89:02) — vs Inter — right foot, driven inswinger to the far post, defender headed clear', it: 'Angolo 19 (clip 89:02) — contro l’Inter — piede destro, traiettoria rientrante tesa sul secondo palo, il difensore respinge di testa' },
          ],
        },
        right: {
          arrows: [
            { x1: 308, y1: 8, x2: 160, y2: 54, n: 1, nAt: 'end', swing: 'out', outcome: 'offTarget' },
            { x1: 308, y1: 8, x2: 186, y2: 16, n: 2, nAt: 'end', swing: 'out', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 160, y2: 18, n: 3, nAt: 'end', swing: 'in', outcome: 'save' },
            { x1: 308, y1: 8, x2: 168, y2: 50, n: 4, nAt: 'end', swing: 'out', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 152, y2: 58, n: 5, nAt: 'end', swing: 'out', outcome: 'offTarget' },
            { x1: 308, y1: 8, x2: 196, y2: 14, n: 6, nAt: 'end', swing: 'out', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 166, y2: 22, n: 7, nAt: 'end', swing: 'out', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 154, y2: 20, n: 8, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 192, y2: 76, n: 9, nAt: 'end', outcome: 'cleared' },
            { x1: 308, y1: 8, x2: 160, y2: 46, n: 10, nAt: 'end', swing: 'out', outcome: 'offTarget' },
          ],
          note: {
            en: 'Right foot ×8 (taker not identified; two with curly/afro hair, 62:36 vs Lens and tag 78:57 vs Liverpool). Left foot ×2 (44:29 vs PSV and 70:50 vs Inter).',
            it: 'Piede destro ×8 (battitore non identificato; due con capelli ricci/afro, 62:36 contro il Lens e tempo sul tag 78:57 contro il Liverpool). Piede sinistro ×2 (44:29 contro il PSV e 70:50 contro l’Inter).',
          },
          noteTitle: { en: 'Takers (right):', it: 'Battitori (destra):' },
          orderedNotesTitle: { en: 'In order (yellow numbers on the pitch):', it: 'In ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Angolo 1 (clip 6:02, match clock 05:52) — vs Liverpool, 25 November 2026 — right foot, outswinger to the penalty spot, attacker headed over', it: 'Angolo 1 (clip 6:02, minuto 05:52) — contro il Liverpool, 25 novembre 2026 — piede destro, traiettoria uscente sul dischetto del rigore, colpo di testa dell’attaccante alto sopra la traversa' },
            { en: 'Angolo 3 (clip 40:47, match clock 40:34) — vs Liverpool — right foot, outswinger to the near post, defender headed clear', it: 'Angolo 3 (clip 40:47, minuto 40:34) — contro il Liverpool — piede destro, traiettoria uscente sul primo palo, il difensore respinge di testa' },
            { en: 'Angolo 5 (clip 44:29) — vs PSV — left foot, inswinger to the central six-yard box, attacker header on target, goalkeeper diving save', it: 'Angolo 5 (clip 44:29) — contro il PSV — piede sinistro, traiettoria rientrante al centro dei 6 metri, colpo di testa dell’attaccante in porta, parata in tuffo del portiere' },
            { en: 'Angolo 7 (clip 48:27, match clock 46:02) — vs Liverpool (2-2) — right foot, outswinger to the penalty spot, defender headed clear', it: 'Angolo 7 (clip 48:27, minuto 46:02) — contro il Liverpool (2-2) — piede destro, traiettoria uscente sul dischetto del rigore, il difensore respinge di testa' },
            { en: 'Angolo 9 (clip 58:59) — vs PSV — right foot, outswinger to the penalty spot, attacker headed over the bar', it: 'Angolo 9 (clip 58:59) — contro il PSV — piede destro, traiettoria uscente sul dischetto del rigore, colpo di testa dell’attaccante sopra la traversa' },
            { en: 'Angolo 10 (clip 62:52, match clock 58:17) — vs Lens (3-1) — right foot, outswinger to the near post, defender headed clear', it: 'Angolo 10 (clip 62:52, minuto 58:17) — contro il Lens (3-1) — piede destro, traiettoria uscente sul primo palo, il difensore respinge di testa' },
            { en: 'Angolo 12 (clip 67:11, match clock 62:36) — vs Lens (3-1) — right foot (curly/afro hair), driven outswinger to the central six-yard box, defender headed clear', it: 'Angolo 12 (clip 67:11, minuto 62:36) — contro il Lens (3-1) — piede destro (capelli ricci/afro), traiettoria uscente tesa al centro dei 6 metri, il difensore respinge di testa' },
            { en: 'Angolo 13 (clip 70:50) — vs Inter — left foot, inswinger to the central six-yard box, defender headed clear', it: 'Angolo 13 (clip 70:50) — contro l’Inter — piede sinistro, traiettoria rientrante al centro dei 6 metri, il difensore respinge di testa' },
            { en: 'Angolo 15 (clip 78:57) — vs Liverpool — right foot (curly/afro hair), low and flat to the edge of the box, first-time shot blocked', it: 'Angolo 15 (clip 78:57) — contro il Liverpool — piede destro (capelli ricci/afro), bassa e tesa verso il limite dell’area, tiro di prima bloccato' },
            { en: 'Angolo 16 (clip 82:36, match clock 81:49) — vs Inter (1-0) — right foot, outswinger to the centre / penalty spot, attacker headed over', it: 'Angolo 16 (clip 82:36, minuto 81:49) — contro l’Inter (1-0) — piede destro, traiettoria uscente al centro / dischetto del rigore, colpo di testa dell’attaccante alto sopra la traversa' },
          ],
        },
        takers: [
          { player: { en: 'Not identified', it: 'Non identificato' }, foot: { en: 'Right', it: 'Destro' }, total: 14, fromLeft: 8, fromRight: 6 },
          { player: { en: 'Left-footed taker (vs Inter and PSV)', it: 'Battitore mancino (contro Inter e PSV)' }, foot: { en: 'Left', it: 'Sinistro' }, total: 3, fromLeft: 1, fromRight: 2 },
          { player: { en: 'Right foot, curly/afro hair (vs Lens and late vs Liverpool)', it: 'Piede destro, capelli ricci/afro (contro il Lens e a fine gara contro il Liverpool)' }, foot: { en: 'Right', it: 'Destro' }, total: 3, fromLeft: 1, fromRight: 2 },
        ],
      },
      freeKicks: {
        left: {
          arrows: [
            { x1: 50, y1: 160, x2: 134, y2: 26, n: 1, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 44, y1: 166, x2: 160, y2: 50, n: 2, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 50, y1: 172, x2: 196, y2: 30, n: 3, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 48, y1: 155, x2: 168, y2: 54, n: 4, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 70, y1: 80, x2: 130, y2: 8, n: 5, nAt: 'end', outcome: 'save' },
            { x1: 40, y1: 180, x2: 160, y2: 76, n: 6, nAt: 'end', outcome: 'cleared' },
            { x1: 46, y1: 176, x2: 154, y2: 48, n: 7, nAt: 'end', swing: 'in', outcome: 'cleared' },
          ],
          note: {
            en: '#85 Koren (right foot) ×1 (54:02 vs Liverpool, direct shot). Right foot ×6 (taker not identified).',
            it: '#85 Koren (piede destro) ×1 (54:02 contro il Liverpool, tiro diretto). Piede destro ×6 (battitore non identificato).',
          },
          noteTitle: { en: 'Takers (left):', it: 'Battitori (sinistra):' },
          orderedNotesTitle: { en: 'Left side, in order (yellow numbers on the pitch):', it: 'Lato sinistro, in ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Punizione 2 (clip 8:39, match clock 08:34) — vs Inter (1-0) — left flank, attacking third, about 32–37 m out, right foot, cross to the near post / edge of the six-yard box, defender headed clear (2-man wall)', it: 'Punizione 2 (clip 8:39, minuto 08:34) — contro l’Inter (1-0) — fascia sinistra, terzo offensivo, da circa 32–37 m, piede destro, cross sul primo palo / limite dei 6 metri, il difensore respinge di testa (barriera da 2)' },
            { en: 'Punizione 3 (clip 21:18) — vs Inter — left flank, attacking third, about 32–37 m out, right foot, cross to the central box / penalty spot, defender headed clear (1-man wall)', it: 'Punizione 3 (clip 21:18) — contro l’Inter — fascia sinistra, terzo offensivo, da circa 32–37 m, piede destro, cross al centro dell’area / dischetto del rigore, il difensore respinge di testa (barriera da 1)' },
            { en: 'Punizione 5 (clip 22:40) — vs Inter — left flank, attacking third, about 32–37 m out, right foot, cross to the far post, just outside the six-yard box, defender headed clear (2-man wall)', it: 'Punizione 5 (clip 22:40) — contro l’Inter — fascia sinistra, terzo offensivo, da circa 32–37 m, piede destro, cross sul secondo palo, appena fuori i 6 metri, il difensore respinge di testa (barriera da 2)' },
            { en: 'Punizione 8 (clip 54:42) — vs Lens — left flank, attacking third, right foot, cross to the central box / penalty spot, defender headed clear (1-man wall, goalkeeper on his line)', it: 'Punizione 8 (clip 54:42) — contro il Lens — fascia sinistra, terzo offensivo, piede destro, cross al centro dell’area / dischetto del rigore, il difensore respinge di testa (barriera da 1, portiere sulla linea di porta)' },
            { en: 'Punizione 9 (clip 56:05, match clock 54:02) — vs Liverpool (2-2) — #85 Koren, right foot, left flank on the edge of the box, direct shot to the near-post top corner, goalkeeper (3-man wall) dived high to his left and punched/parried', it: 'Punizione 9 (clip 56:05, minuto 54:02) — contro il Liverpool (2-2) — #85 Koren, piede destro, fascia sinistra sul limite dell’area, tiro diretto all’angolo alto del primo palo, il portiere (barriera da 3) si tuffa alto alla sua sinistra e respinge di pugno/para' },
            { en: 'Punizione 11 (clip 68:48, match clock 68:03) — vs Inter — left flank, middle third, about 41–46 m out, right foot, long ball to the central edge of the box, defender headed clear', it: 'Punizione 11 (clip 68:48, minuto 68:03) — contro l’Inter — fascia sinistra, terzo mediano, da circa 41–46 m, piede destro, lancio lungo al limite centrale dell’area, il difensore respinge di testa' },
            { en: 'Punizione 14 (clip 85:05, match clock 84:32) — vs Inter — left flank, about 37 m out, right foot, long cross to the central box / penalty spot, defender headed clear', it: 'Punizione 14 (clip 85:05, minuto 84:32) — contro l’Inter — fascia sinistra, da circa 37 m, piede destro, cross lungo al centro dell’area / dischetto del rigore, il difensore respinge di testa' },
          ],
        },
        right: {
          arrows: [
            { x1: 270, y1: 160, x2: 160, y2: 54, n: 1, nAt: 'end', swing: 'in', outcome: 'cleared' },
          ],
          note: {
            en: 'Right foot ×1 (taker not identified).',
            it: 'Piede destro ×1 (battitore non identificato).',
          },
          noteTitle: { en: 'Taker (right):', it: 'Battitore (destra):' },
          orderedNotesTitle: { en: 'Right side, in order (yellow number on the pitch):', it: 'Lato destro, in ordine (numero giallo sul campo):' },
          orderedNotes: [
            { en: 'Punizione 10 (clip 67:25) — vs PSV — right flank, attacking third, right foot, cross to the central box / penalty spot, defender headed clear (2-man wall)', it: 'Punizione 10 (clip 67:25) — contro il PSV — fascia destra, terzo offensivo, piede destro, cross al centro dell’area / dischetto del rigore, il difensore respinge di testa (barriera da 2)' },
          ],
        },
        centre: {
          arrows: [
            { x1: 160, y1: 120, x2: 148, y2: 10, n: 1, nAt: 'end', outcome: 'save' },
            { x1: 164, y1: 124, x2: 176, y2: 8, n: 2, nAt: 'end', outcome: 'woodwork' },
            { x1: 160, y1: 184, x2: 160, y2: 76, n: 3, nAt: 'end', outcome: 'cleared' },
            { x1: 140, y1: 176, x2: 160, y2: 70, n: 4, nAt: 'end', outcome: 'cleared' },
            { x1: 140, y1: 140, x2: 160, y2: 54, n: 5, nAt: 'end', swing: 'in', outcome: 'cleared' },
            { x1: 180, y1: 160, x2: 160, y2: 30, n: 6, nAt: 'end', swing: 'in', outcome: 'save' },
            { x1: 180, y1: 120, x2: 190, y2: 2, n: 7, nAt: 'end', outcome: 'offTarget' },
          ],
          note: {
            en: '#85 Koren (right foot) ×2 (05:11 vs Liverpool, direct shot; 40:27 vs PSV, long ball). Right foot ×5 (taker not identified).',
            it: '#85 Koren (piede destro) ×2 (05:11 contro il Liverpool, tiro diretto; 40:27 contro il PSV, lancio lungo). Piede destro ×5 (battitore non identificato).',
          },
          noteTitle: { en: 'Takers (central):', it: 'Battitori (centrali):' },
          orderedNotesTitle: { en: 'Central, in order (yellow numbers on the pitch):', it: 'Centrali, in ordine (numeri gialli sul campo):' },
          orderedNotes: [
            { en: 'Punizione 1 (clip 5:21, match clock 05:11) — vs Liverpool (0-0) — #85 Koren, right foot, central, about 23 m out, just outside the D, direct shot low to the taker’s bottom left, goalkeeper (5-man wall) dived to his right and parried; rebound cleared', it: 'Punizione 1 (clip 5:21, minuto 05:11) — contro il Liverpool (0-0) — #85 Koren, piede destro, centrale, da circa 23 m, appena fuori la lunetta, tiro diretto basso in basso a sinistra dal punto di vista del battitore, il portiere (barriera da 5) si tuffa alla sua destra e respinge; la ribattuta viene allontanata' },
            { en: 'Punizione 4 (clip 21:28, match clock 21:26) — vs Lens (0-1) — right foot, central, about 23 m out, just outside the D, direct shot high to the taker’s top right, hit the bar/post junction; goal kick. Goalkeeper (4-man wall) dived left and was beaten', it: 'Punizione 4 (clip 21:28, minuto 21:26) — contro il Lens (0-1) — piede destro, centrale, da circa 23 m, appena fuori la lunetta, tiro diretto alto in alto a destra dal punto di vista del battitore, colpisce l’incrocio dei pali; rinvio dal fondo. Il portiere (barriera da 4) si tuffa a sinistra e viene battuto' },
            { en: 'Punizione 6 (clip 31:15) — vs Lens — right foot, central, deep (just past halfway), long ball to the central edge of the box, defender headed away (no wall)', it: 'Punizione 6 (clip 31:15) — contro il Lens — piede destro, centrale, profonda (appena oltre la metà campo), lancio lungo al limite centrale dell’area, il difensore allontana di testa (senza barriera)' },
            { en: 'Punizione 7 (clip 40:27) — vs PSV — #85 Koren, right foot, central-left, about 37 m out, long ball to the central box / edge of the area, defender headed clear (1-man wall)', it: 'Punizione 7 (clip 40:27) — contro il PSV — #85 Koren, piede destro, centro-sinistra, da circa 37 m, lancio lungo al centro dell’area / limite dell’area, il difensore respinge di testa (barriera da 1)' },
            { en: 'Punizione 12 (clip 71:57, match clock 67:34) — vs Lens (3-2) — right foot, central-left, about 27 m out, cross to the penalty spot, defender headed clear', it: 'Punizione 12 (clip 71:57, minuto 67:34) — contro il Lens (3-2) — piede destro, centro-sinistra, da circa 27 m, cross sul dischetto del rigore, il difensore respinge di testa' },
            { en: 'Punizione 13 (clip 80:56, match clock 76:30) — vs Lens — right foot, central-right, about 32 m out, cross to the penalty spot / edge of the six-yard box, contested header, ball bounced, goalkeeper collected', it: 'Punizione 13 (clip 80:56, minuto 76:30) — contro il Lens — piede destro, centro-destra, da circa 32 m, cross sul dischetto del rigore / limite dei 6 metri, contrasto di testa, palla in rimbalzo, il portiere afferra' },
            { en: 'Punizione 15 (clip 90:34, match clock 89:48) — vs Inter (1-1) — right foot, central-right, just outside the D, about 23 m out, direct shot high to the taker’s top right, high and wide; goal kick', it: 'Punizione 15 (clip 90:34, minuto 89:48) — contro l’Inter (1-1) — piede destro, centro-destra, appena fuori la lunetta, da circa 23 m, tiro diretto alto in alto a destra dal punto di vista del battitore, alta e a lato; rinvio dal fondo' },
          ],
        },
        takers: [
          { player: '#85 Koren', foot: { en: 'Right', it: 'Destro' }, total: 3, fromLeft: 1, fromRight: 0, fromCentre: 2 },
          { player: { en: 'Not identified', it: 'Non identificato' }, foot: { en: 'Right', it: 'Destro' }, total: 12, fromLeft: 6, fromRight: 1, fromCentre: 5 },
        ],
      },
    };
    bruggeSet.gkStrikers = [
      {
        id: 'brugge-gk-koren',
        name: 'Koren',
        number: 85,
        clips: [],
        shots: [
          {
            id: 'brugge-koren-liv-05-11',
            title: {
              en: 'Liverpool 05:11 — direct free kick, central, just outside the D (~23 m), outside the box · right foot, inside · low to the taker’s bottom left · Saved (5-man wall, keeper dived to his right and parried)',
              it: 'Liverpool 05:11 — punizione diretta, centrale, appena fuori la lunetta (circa 23 m), fuori area · piede destro, interno · bassa in basso a sinistra dal punto di vista del battitore · Parata (barriera da 5, il portiere si tuffa alla sua destra e respinge)',
            },
            videoFile: 'https://vimeo.com/1253105181/6df783903c',
            type: 'free-kick',
            pitchX: 50,
            pitchY: 47,
            goalX: 18,
            goalY: 88,
            outcome: 'saved',
            foot: 'right',
            footZone: 'inside',
          },
          {
            id: 'brugge-koren-liv-54-02',
            title: {
              en: 'Liverpool 54:02 — direct free kick, left side, at the edge of the box, still outside · right foot, inside · near-post top corner · Saved (3-man wall, keeper dived high to his left and punched/parried)',
              it: 'Liverpool 54:02 — punizione diretta, fascia sinistra, sul limite dell’area, ancora fuori area · piede destro, interno · angolo alto del primo palo · Parata (barriera da 3, il portiere si tuffa alto alla sua sinistra e respinge di pugno/para)',
            },
            videoFile: 'https://vimeo.com/1253105481/f5841ce5fc',
            type: 'free-kick',
            pitchX: 17,
            pitchY: 58,
            goalX: 10,
            goalY: 8,
            outcome: 'saved',
            foot: 'right',
            footZone: 'inside',
          },
        ],
      },
      {
        id: 'brugge-gk-van-britsom',
        name: 'Jakke Van Britsom',
        number: 89,
        clips: [],
        shots: [
          {
            id: 'brugge-vanbritsom-liv-pen-34-56',
            title: {
              en: 'Liverpool 34:56–34:59 — penalty, from the penalty spot · right foot, inside · low to the taker’s left · Saved (keeper did not move early, dived to his right and parried)',
              it: 'Liverpool 34:56–34:59 — calcio di rigore, dal dischetto · piede destro, interno · basso alla sinistra del battitore · Parata (il portiere non anticipa, si tuffa alla sua destra e respinge)',
            },
            type: 'penalty',
            pitchX: 50,
            pitchY: 78,
            goalX: 18,
            goalY: 90,
            outcome: 'saved',
            foot: 'right',
            footZone: 'inside',
          },
        ],
      },
    ];
  }
}
