import type { PitchPlayer } from '../types/match';

/**
 * Francesco's Primavera 2 pitch map: shirt number by position, not by
 * a player's personal/match-day shirt. Positions not in this map stay blank.
 */
export const PRIMAVERA2_POSITION_SHIRT: Record<string, number> = {
  GK: 1,
  RB: 2,
  LB: 3,
  CDM: 4,
  RCB: 5,
  LCB: 6,
  LW: 7,
  LCM: 8,
  ST: 9,
  RCM: 10,
  RW: 11,
};

/** Names that are themselves position codes (empty placeholder XIs). */
const POSITION_CODE = new Set([
  ...Object.keys(PRIMAVERA2_POSITION_SHIRT),
  'CAM',
  'CB',
  'CCB',
  'CM',
  'RWB',
  'LWB',
  'RS',
  'LS',
  'RST',
  'LST',
  'RM',
  'LM',
  'LDM',
  'RDM',
  'CF',
  'SS',
  'AM',
  'DM',
  'WB',
  'RWB',
]);

function asRole(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const code = value.trim().toUpperCase();
  return code || undefined;
}

/** Role used to look up a P2 pitch number. */
export function roleForPrimavera2Shirt(
  player: Pick<PitchPlayer, 'role' | 'isGk' | 'name'>
): string | undefined {
  if (player.isGk) return 'GK';
  const fromRole = asRole(player.role);
  if (fromRole) return fromRole;
  const fromName = asRole(player.name);
  if (fromName && POSITION_CODE.has(fromName)) return fromName;
  return undefined;
}

/**
 * Bari 4-3-1-2 (rombo) pitch numbers. Only this system uses this map;
 * the default P2 map stays 4-3-3 (LCM 8, RCM 10, no CAM/LST/RST).
 */
export const PRIMAVERA2_4312_POSITION_SHIRT: Record<string, number> = {
  GK: 1,
  RB: 2,
  LB: 3,
  CDM: 4,
  RCB: 5,
  LCB: 6,
  RCM: 7,
  CAM: 8,
  RST: 9,
  LCM: 10,
  LST: 11,
};

export function isPrimavera24312System(system?: string | null): boolean {
  if (!system) return false;
  const key = system.trim().replace(/–/g, '-');
  return key === '1-4-3-1-2' || key === '4-3-1-2';
}

/**
 * Per-opponent overrides of the default P2 4-3-3 map (team id → map).
 * Pescara (confirmed by Francesco): CDM 8, RCM 4, RW 7, LW 10, LCM 11; everything else as default.
 * Palermo (confirmed by Francesco, 7 Dec 2026): RCM 7, LCM 8, LW 10, RW 11; everything else as default.
 * Latina (1-5-3-2, per Francesco): 1 GK, 2 LWB, 3 RCB, 4 CDM, 5 LCB, 6 CCB, 7 RWB, 8 LCM, 9 LST, 10 RCM, 11 RST (own map, not the 4-3-3 default).
 */
export const PRIMAVERA2_TEAM_POSITION_SHIRT: Record<string, Record<string, number>> = {
  pescara: {
    ...PRIMAVERA2_POSITION_SHIRT,
    CDM: 8,
    RCM: 4,
    RW: 7,
    LW: 10,
    LCM: 11,
  },
  palermo: {
    ...PRIMAVERA2_POSITION_SHIRT,
    RCM: 7,
    LCM: 8,
    LW: 10,
    RW: 11,
  },
  latina: {
    GK: 1,
    LWB: 2,
    RCB: 3,
    CDM: 4,
    LCB: 5,
    CCB: 6,
    RWB: 7,
    LCM: 8,
    LST: 9,
    RCM: 10,
    RST: 11,
  },
  cosenza: {
    GK: 1,
    LWB: 7,
    LCB: 2,
    CCB: 6,
    RCB: 5,
    RWB: 3,
    LCM: 8,
    CDM: 4,
    RCM: 11,
    LST: 10,
    RST: 9,
  },
};

/**
 * Shirt for a P2 pitch/depth slot. `null` when the role is not in the map
 * (shown as a blank token; PitchPlayer.number uses 0 for the same).
 * Pass the formation system so 4-3-1-2 (Bari, currently the only user)
 * gets screenshot numbers instead of the default 4-3-3 map. Pass the team id
 * so a per-opponent override (PRIMAVERA2_TEAM_POSITION_SHIRT) is used.
 */
export function shirtNumberForPrimavera2Role(
  role: string | undefined | null,
  system?: string | null,
  teamId?: string | null
): number | null {
  if (!role) return null;
  const systemKey = system?.trim().replace(/–/g, '-');
  const teamMap =
    teamId === 'cosenza' && (systemKey === '3-4-3' || systemKey === '1-3-4-3')
      ? COSENZA_343_POSITION_SHIRT
      : teamId
        ? PRIMAVERA2_TEAM_POSITION_SHIRT[teamId]
        : undefined;
  const map = isPrimavera24312System(system)
    ? PRIMAVERA2_4312_POSITION_SHIRT
    : teamMap ?? PRIMAVERA2_POSITION_SHIRT;
  return map[role.trim().toUpperCase()] ?? null;
}

/**
 * Cosenza's 3-4-3 (vs Palermo, 19 Dec 2026) uses different positions for some
 * shirt numbers than its usual 5-3-2. Other Cosenza formations keep the default map.
 */
export const COSENZA_343_POSITION_SHIRT: Record<string, number> = {
  GK: 1,
  RCB: 5,
  CB: 6,
  LCB: 2,
  RWB: 3,
  LWB: 7,
  RCM: 4,
  LCM: 8,
  RW: 10,
  LW: 11,
  ST: 9,
};

/** Replace XI/starter numbers with the P2 position map (0 = unmapped / blank). */
export function applyPrimavera2PitchNumbers(
  players: PitchPlayer[],
  system?: string | null,
  teamId?: string | null
): PitchPlayer[] {
  return players.map((player) => {
    const role = roleForPrimavera2Shirt(player);
    const number = shirtNumberForPrimavera2Role(role, system, teamId ?? player.teamId) ?? 0;
    return { ...player, number };
  });
}
