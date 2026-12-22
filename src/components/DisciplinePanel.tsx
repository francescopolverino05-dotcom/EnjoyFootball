import { Link } from 'react-router-dom';
import { getNapoliSeasonDiscipline } from '../data/playerMatchStats';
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
  const napoli = getNapoliSeasonDiscipline();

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
          <h3 className="discipline-col-title">{t('disciplineNapoliCards')}</h3>
          {napoli.length === 0 ? (
            <p className="home-empty">{t('disciplineNapoliEmpty')}</p>
          ) : (
            <table className="standings-table discipline-table">
              <thead>
                <tr>
                  <th scope="col">{t('statsColPlayer')}</th>
                  <th scope="col">{t('disciplineYellows')}</th>
                  <th scope="col">{t('disciplineReds')}</th>
                </tr>
              </thead>
              <tbody>
                {napoli.map(
                  (row) => (
                    <tr
                      key={row.slug}
                      className={
                        row.yellowCards >= 4 || row.redCards > 0
                          ? 'discipline-at-risk'
                          : undefined
                      }
                    >
                      <td className="standings-team">
                        <Link to={`/players/${row.slug}`}>{row.name}</Link>
                      </td>
                      <td className="stats-value-cell">{row.yellowCards}</td>
                      <td className="stats-value-cell">{row.redCards}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
