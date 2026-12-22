import { Link } from 'react-router-dom';
import {
  getUpcomingPrimavera2Targets,
  isNapoliHomeVsOpponent,
  todayIsoDate,
} from '../data/opposition';
import { opponentReadiness, type ReadinessKey } from '../data/oppositionReadiness';
import { teamCrestUrl } from '../data/teamLogos';
import { useLanguage } from '../i18n/LanguageContext';
import type { UiKey } from '../i18n/translations';

const READINESS_LABEL: Record<ReadinessKey, UiKey> = {
  report: 'readinessReport',
  squad: 'readinessSquad',
  tapes: 'readinessTapes',
  formations: 'readinessFormations',
  setPieces: 'readinessSetPieces',
  discipline: 'readinessDiscipline',
};

export default function NextOpponentReadiness() {
  const { t, L, formatDate } = useLanguage();
  const today = todayIsoDate();
  const upcoming = getUpcomingPrimavera2Targets(today);
  const next = upcoming[0] ?? null;

  if (!next) {
    return (
      <section className="readiness-panel" aria-labelledby="readiness-heading">
        <div className="section-title" id="readiness-heading">
          {t('readinessTitle')}
        </div>
        <p className="home-empty">{t('readinessEmpty')}</p>
      </section>
    );
  }

  const items = opponentReadiness(next.opponent, next.match);
  const readyCount = items.filter((item) => item.ready).length;
  const weHome = isNapoliHomeVsOpponent(next.match, next.opponent);

  return (
    <section className="readiness-panel" aria-labelledby="readiness-heading">
      <div className="section-title" id="readiness-heading">
        {t('readinessTitle')}
      </div>
      <div className="readiness-next">
        <img
          src={teamCrestUrl({ logo: next.opponent.logo }, 'onLight')}
          alt=""
          className="readiness-crest"
        />
        <div className="readiness-next-copy">
          <p className="readiness-kicker">{t('readinessNextKicker')}</p>
          <h3 className="readiness-opponent notranslate" translate="no">
            <Link to={`/opposition/${next.opponent.slug}`}>{L(next.opponent.name)}</Link>
          </h3>
          <p className="readiness-meta">
            {formatDate(next.match.date)}
            {' · '}
            {weHome ? t('oppositionHomeFull') : t('oppositionAwayFull')}
            {' · '}
            {readyCount}/{items.length} {t('readinessReadyCount')}
          </p>
        </div>
      </div>
      <ul className="readiness-grid">
        {items.map((item) => (
          <li
            key={item.key}
            className={`readiness-item ${item.ready ? 'is-ready' : 'is-missing'}`}
          >
            <span className="readiness-dot" aria-hidden="true" />
            <span>{t(READINESS_LABEL[item.key])}</span>
            <strong>{item.ready ? t('readinessReady') : t('readinessMissing')}</strong>
          </li>
        ))}
      </ul>

      {upcoming.length > 1 ? (
        <div className="readiness-upcoming">
          <div className="readiness-upcoming-title">{t('readinessUpcomingP2')}</div>
          <ul className="readiness-upcoming-list">
            {upcoming.map(({ opponent, match }) => {
              const row = opponentReadiness(opponent, match);
              const ready = row.filter((item) => item.ready).length;
              return (
                <li key={match.slug}>
                  <Link to={`/opposition/${opponent.slug}`} className="readiness-upcoming-link">
                    <span className="readiness-upcoming-date">{formatDate(match.date)}</span>
                    <span className="notranslate" translate="no">
                      {opponent.shortName}
                    </span>
                    <span className="readiness-mini" aria-label={`${ready}/${row.length}`}>
                      {row.map((item) => (
                        <span
                          key={item.key}
                          className={`readiness-mini-dot ${item.ready ? 'is-ready' : 'is-missing'}`}
                          title={`${t(READINESS_LABEL[item.key])}: ${
                            item.ready ? t('readinessReady') : t('readinessMissing')
                          }`}
                        />
                      ))}
                    </span>
                    <span className="readiness-upcoming-count">
                      {ready}/{row.length}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
