import type { OppositionSquadPlayer, OppositionSuspension } from '../types/opposition';
import type { Locale } from '../i18n/translations';
import { ui } from '../i18n/translations';

/**
 * A suspension counts until the end of the match day it runs to (through, ISO date of the
 * last game missed). Without through it is always shown, so set it for every real ban.
 */
export function activeSuspension(
  player: Pick<OppositionSquadPlayer, 'suspension'> | undefined,
  today: string,
): OppositionSuspension | undefined {
  const s = player?.suspension;
  if (!s) return undefined;
  if (s.through && today > s.through) return undefined;
  return s;
}

/** "3 giornate" / "1 match", with the right singular. */
export function suspensionMatchesLabel(matches: number, locale: Locale): string {
  const key = matches === 1 ? 'oppositionSuspensionMatchOne' : 'oppositionSuspensionMatchMany';
  return matches + ' ' + ui(locale, key);
}

/** Tooltip text: reason (if any) and the source document. */
export function suspensionTooltip(s: OppositionSuspension, locale: Locale): string {
  const reason = s.reason ? (typeof s.reason === 'string' ? s.reason : s.reason[locale]) : '';
  return [reason, s.source].filter(Boolean).join(' — ');
}
