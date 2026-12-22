import type { Localized } from '../i18n/translations';

export type PlayerSquad = 'Primavera' | 'Prima Squadra' | 'U18' | 'Trialist';

export type PlayerFoot = 'Left' | 'Right' | 'Both';

export interface Player {
  slug: string;
  displayName: string;
  positionShort: string;
  /** Extra roles the player can cover, using the same English codes as `positionShort`. */
  secondaryPositions?: string[];
  /** Derived from birthDate at runtime when birthDate is set; otherwise null / JSON fallback */
  age: number | null;
  /** Display birth date as DD/MM/YYYY from source data; null when TBD */
  birthDate: string | null;
  foot: PlayerFoot | string | null;
  heightCm: number | null;
  weightKg: number | null;
  bmi: number | null;
  squad: PlayerSquad | string | null;
  photoPath: string | null;
  /** Optional freeform note (e.g. positional versatility), same Localized pattern as match/opposition. */
  notes?: Localized;
}

export interface PlayersRoster {
  players: Player[];
}
