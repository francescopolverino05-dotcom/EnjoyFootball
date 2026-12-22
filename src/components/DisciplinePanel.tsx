import { Link } from 'react-router-dom';
import { getNapoliPrimavera2AtRisk } from '../data/playerMatchStats';
import {
  opponentDiffidati,
  opponentSuspensions,
} from '../data/oppositionReadiness';
import { todayIsoDate } from '../data/opposition';
import { useLanguage } from '../i18n/LanguageContext';
import type { OppositionOpponent } from '../types/opposition';
import { DiffidaTag, SuspensionTag } from './AvailabilityTags';

interface DisciplinePanelProps {
  opponent?: OppositionOpponent | null;
  /** Compact heading when shown on an opponent page. */
  compact?: boolean;
}

export default function DisciplinePanel({
  opponent,
  compact = false,
}: DisciplinePanelProps) {
  const { t, L } = useLanguage();
  const today = todayIsoDate();
  const suspensions = opponent ? opponentSuspensions(opponent, today) : [];
  const diffidati = opponent ? opponentDiffidati(opponent) : [];
  const napoliAtRisk = getNapoliPrimavera2AtRisk();

  return (
    <section
      className={`discipline-panel ${compact ? 'discipline-panel--compact' : ''}`}
      aria-labelledby="discipline-heading"
    >
      <div className="section-title" id="discipline-heading">
        {t('disciplineTitle')}
      </div>
      <p className="home-section-hint">{t('disciplineHint')}</p>

      <div className="discipline-grid">
        <div className="discipline-col">
          <h3 className="discipline-col-title">
            {opponent
              ? `${L(opponent.name)} · ${t('disciplineOpponentBans')}`
              : t('disciplineOpponentBans')}
          </h3>
          {!opponent ? (
            <p className="home-empty">{t('disciplineNoOpponent')}</p>
          ) : suspensions.length === 0 && diffidati.length === 0 ? (
            <p className="home-empty">{t('disciplineOpponentClear')}</p>
          ) : (
            <ul className="discipline-list">
              {suspensions.map(({ player, suspension }) => (
                <li key={`ban-${player.name}`}>
                  <span className="discipline-name">{player.name}</span>
                  <SuspensionTag suspension={suspension} />
                </li>
              ))}
              {diffidati.map((player) => (
                <li key={`diffida-${player.name}`}>
                  <span className="discipline-name">{player.name}</span>
                  <DiffidaTag />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="discipline-col">
          <h3 className="discipline-col-title">{t('disciplineNapoliAtRisk')}</h3>
          {napoliAtRisk.length === 0 ? (
            <p className="home-empty">{t('disciplineNapoliClear')}</p>
          ) : (
            <ul className="discipline-list">
              {napoliAtRisk.map((row) => (
                <li key={row.slug} className="discipline-at-risk-row">
                  <Link to={`/players/${row.slug}`} className="discipline-name">
                    {row.name}
                  </Link>
                  <span className="discipline-risk-label">
                    {t('disciplineDiffidaYellows').replace(
                      '{n}',
                      String(row.yellowCards)
                    )}
                    {' · '}
                    {t('disciplineOneYellowFromBan')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
