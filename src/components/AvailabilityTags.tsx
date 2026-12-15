import { useLanguage } from '../i18n/LanguageContext';
import type { OppositionSuspension } from '../types/opposition';
import { suspensionMatchesLabel, suspensionTooltip } from '../utils/availability';

/** Red "SQUALIFICATO / SUSPENDED" tag with a red-card icon and the number of giornate. */
export function SuspensionTag({ suspension }: { suspension: OppositionSuspension }) {
  const { t, locale } = useLanguage();
  const tip = suspensionTooltip(suspension, locale);
  return (
    <span className="availability-tag availability-suspended" title={tip || undefined}>
      <span className="availability-red-card" aria-hidden="true" />
      <span className="availability-tag-label">{t('oppositionSuspended')}</span>
      <span className="availability-tag-count">{suspensionMatchesLabel(suspension.matches, locale)}</span>
    </span>
  );
}

/** Small yellow "Diffidato / On a warning" tag (still available). */
export function DiffidaTag() {
  const { t } = useLanguage();
  return (
    <span className="availability-tag availability-diffida">
      <span className="availability-yellow-card" aria-hidden="true" />
      <span className="availability-tag-label">{t('oppositionOnWarning')}</span>
    </span>
  );
}
