import { getAllMatchData } from '../data/matches';
import {
  getCoppaItaliaStandings,
  getPrimavera2Standings,
  getUefaYouthLeagueStandings,
} from '../data/standings';
import {
  canonicalTeamId,
  isProbableXiLabel,
  kitColorsFor,
  kitSideFromScoutedText,
  resolveMatchKits,
  type KitColors,
  type KitSide,
} from '../data/teamKits';
import type { Formation, PitchPlayer } from '../types/match';

function namesMatch(a: string, b: string): boolean {
  const left = a.trim().toLowerCase();
  const right = b.trim().toLowerCase();
  if (!left || !right) return false;
  return left === right || left.includes(right) || right.includes(left);
}

function isNapoliName(name: string): boolean {
  return /napoli|u19|u18|u17/i.test(name);
}

/** Home/Away stance for `teamId` in a fixture against `opponentName`. */
export function lookupTeamSideVsOpponent(
  teamId: string,
  opponentName: string
): KitSide | null {
  const team = canonicalTeamId(teamId);
  const opponentNeedle = opponentName.trim();
  if (!opponentNeedle) return null;

  for (const match of getAllMatchData()) {
    const homeName = match.homeTeam.shortName;
    const awayName = match.awayTeam.shortName;
    const homeId = canonicalTeamId(match.homeTeam.id);
    const awayId = canonicalTeamId(match.awayTeam.id);
    const teamIsHome = homeId === team || namesMatch(homeName, team);
    const teamIsAway = awayId === team || namesMatch(awayName, team);
    if (teamIsHome && (namesMatch(awayName, opponentNeedle) || (isNapoliName(opponentNeedle) && awayId === 'napoli'))) {
      return 'home';
    }
    if (teamIsAway && (namesMatch(homeName, opponentNeedle) || (isNapoliName(opponentNeedle) && homeId === 'napoli'))) {
      return 'away';
    }
  }

  const primavera = getPrimavera2Standings();
  for (const md of primavera.matchdays) {
    for (const fx of md.fixtures) {
      if (fx.homeId === team && namesMatch(fx.awayId, opponentNeedle)) return 'home';
      if (fx.awayId === team && namesMatch(fx.homeId, opponentNeedle)) return 'away';
      if (fx.homeId === team && canonicalTeamId(fx.awayId) === canonicalTeamId(opponentNeedle)) {
        return 'home';
      }
      if (fx.awayId === team && canonicalTeamId(fx.homeId) === canonicalTeamId(opponentNeedle)) {
        return 'away';
      }
    }
  }

  const uyl = getUefaYouthLeagueStandings().groupTable;
  if (uyl) {
    for (const md of uyl.matchdays) {
      for (const fx of md.fixtures) {
        if (fx.homeId === team && (fx.awayId === canonicalTeamId(opponentNeedle) || namesMatch(fx.awayId, opponentNeedle))) {
          return 'home';
        }
        if (fx.awayId === team && (fx.homeId === canonicalTeamId(opponentNeedle) || namesMatch(fx.homeId, opponentNeedle))) {
          return 'away';
        }
      }
    }
  }

  const coppa = getCoppaItaliaStandings();
  const teamName = teamKitName(team);
  for (const round of coppa.rounds) {
    for (const fx of round.fixtures) {
      if (namesMatch(fx.home, teamName) && namesMatch(fx.away, opponentNeedle)) return 'home';
      if (namesMatch(fx.away, teamName) && namesMatch(fx.home, opponentNeedle)) return 'away';
    }
  }

  return null;
}

function teamKitName(teamId: string): string {
  return canonicalTeamId(teamId).replace(/-/g, ' ');
}

export function kitSideForScoutedFormation(
  teamId: string,
  label: string,
  notes?: string
): KitSide {
  const text = `${label} ${notes ?? ''}`.trim();
  if (isProbableXiLabel(label) || isProbableXiLabel(text)) return 'home';
  const detected = kitSideFromScoutedText(text, (opponent) =>
    lookupTeamSideVsOpponent(teamId, opponent)
  );
  return detected ?? 'home';
}

export function opponentKitSideForFixture(
  napoliIsHome: boolean | null
): KitSide {
  if (napoliIsHome == null) return 'home';
  return napoliIsHome ? 'away' : 'home';
}

export function colorsForMatchPlayer(
  player: PitchPlayer,
  homeTeamId: string,
  awayTeamId: string
): KitColors {
  const resolved = resolveMatchKits(homeTeamId, awayTeamId);
  const playerTeam = canonicalTeamId(player.teamId);
  const side =
    playerTeam === resolved.awayTeamId ? resolved.awaySide : resolved.homeSide;
  const teamId =
    playerTeam === resolved.awayTeamId ? resolved.awayTeamId : resolved.homeTeamId;
  return kitColorsFor(teamId, side, Boolean(player.isGk));
}

export function colorsForTeamPlayer(
  player: Pick<PitchPlayer, 'teamId' | 'isGk'>,
  fallbackTeamId: string,
  side: KitSide
): KitColors {
  const teamId = canonicalTeamId(player.teamId || fallbackTeamId);
  return kitColorsFor(teamId, side, Boolean(player.isGk));
}

export function formationKitSide(
  formation: Formation,
  options: {
    homeTeamId?: string;
    awayTeamId?: string;
    kitSideByFormationId?: Record<string, KitSide>;
    defaultKitSide?: KitSide;
  }
): KitSide | 'match' {
  if (options.homeTeamId && options.awayTeamId) return 'match';
  return (
    options.kitSideByFormationId?.[formation.teamId] ??
    options.defaultKitSide ??
    'home'
  );
}
