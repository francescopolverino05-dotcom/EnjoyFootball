import type { OppositionSquadPlayer } from '../types/opposition';

/** Year only. Prefer sourced birthYear; otherwise the year of a YYYY-MM-DD dateOfBirth. */
export function birthYearOfPlayer(
  player: Pick<OppositionSquadPlayer, 'birthYear' | 'dateOfBirth'>,
): number | undefined {
  if (player.birthYear != null && Number.isFinite(player.birthYear) && player.birthYear >= 1900) {
    return player.birthYear;
  }
  const iso = player.dateOfBirth?.trim();
  if (!iso) return undefined;
  const m = /^(\d{4})-\d{2}-\d{2}$/.exec(iso);
  if (!m) return undefined;
  const year = Number(m[1]);
  return year >= 1900 ? year : undefined;
}

function normalizeName(name: string): string {
  return name
    .replace(/\(.*?\)/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

/** Best squad matches for a depth-chart short name (e.g. "De Lucia"); several rows when ambiguous. */
export function squadMatchesForDepthName(
  depthName: string,
  squad: readonly OppositionSquadPlayer[],
): OppositionSquadPlayer[] {
  const needle = normalizeName(depthName);
  if (!needle || squad.length === 0) return [];

  const scored = squad
    .map((player) => {
      const full = normalizeName(player.name);
      const parts = full.split(/[\s-]+/).filter(Boolean);
      const last = parts[parts.length - 1] ?? '';
      const lastTwo = parts.slice(-2).join(' ');
      let score = 0;
      if (full === needle) score = 5;
      else if (lastTwo === needle && parts.length >= 2) score = 4;
      else if (last === needle) score = 3;
      else if (parts.some((part) => part === needle)) score = 2;
      else if (full.includes(needle)) score = 1;
      return { player, score };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) return [];
  const best = scored[0]!.score;
  return scored.filter((row) => row.score === best).map((row) => row.player);
}

/** The single squad row a depth name points to, or undefined when none/ambiguous. */
export function squadPlayerForDepthName(
  depthName: string,
  squad: readonly OppositionSquadPlayer[],
): OppositionSquadPlayer | undefined {
  const top = squadMatchesForDepthName(depthName, squad);
  return top.length === 1 ? top[0] : undefined;
}

/** Match a depth-chart short name (e.g. "De Lucia") to a squad row and return its birth year. */
export function birthYearForDepthName(
  depthName: string,
  squad: readonly OppositionSquadPlayer[],
): number | undefined {
  const top = squadMatchesForDepthName(depthName, squad);
  if (top.length === 0) return undefined;
  if (top.length === 1) return birthYearOfPlayer(top[0]!);
  // Ambiguous name: only show a year if every best match agrees.
  const years = [
    ...new Set(
      top.map((p) => birthYearOfPlayer(p)).filter((year): year is number => year != null),
    ),
  ];
  return years.length === 1 ? years[0] : undefined;
}
