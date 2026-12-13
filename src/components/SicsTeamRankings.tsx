import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  formatSicsValue,
  getSicsAtlas,
  sicsGironeTeams,
  sicsRanks,
  SICS_US,
  type SicsGroupId,
} from '../data/sicsAtlas';
import { useLanguage } from '../i18n/LanguageContext';

/** Primavera 2 Girone B team rankings from the SICS Atlas team table (season totals). */
export default function SicsTeamRankings() {
  const { t, L, formatDate } = useLanguage();
  const data = getSicsAtlas();
  const [groupId, setGroupId] = useState<SicsGroupId>('general');

  const girone = useMemo(() => sicsGironeTeams(), []);
  const ranked = useMemo(
    () =>
      data.metrics.map((metric) => ({
        metric,
        girone: sicsRanks(girone, metric),
        all: sicsRanks(data.teams, metric),
      })),
    [data, girone]
  );
  const us = girone.find((team) => team.teamId === SICS_US);

  return (
    <div className="sics-rankings">
      <p className="sics-rankings-note">
        {t('sicsSourceNote')}{' '}
        <a href={data.sourceUrl} target="_blank" rel="noreferrer">
          SICS Atlas
        </a>{' '}
        · {formatDate(data.exportedAt)}
      </p>
      <p className="sics-rankings-note">{t('sicsLimitsNote')}</p>
      <p className="sics-rankings-note">
        {t('sicsGoalsNote')} <Link to="/table">{t('table')}</Link>
      </p>

      {us ? (
        <div className="leaderboard-card sics-us-card">
          <div className="leaderboard-title">{t('sicsUsTitle')}</div>
          <table className="standings-table stats-rankings-table">
            <thead>
              <tr>
                <th scope="col">{t('sicsColMetric')}</th>
                <th scope="col">Napoli</th>
                <th scope="col">{t('sicsColRankGirone')}</th>
                <th scope="col">{t('sicsColRankP2')}</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map(({ metric, girone: rg, all }) => (
                <tr key={metric.id}>
                  <td className="standings-team">{L(metric.label)}</td>
                  <td className="stats-value-cell">{formatSicsValue(us.values[metric.id], metric.unit)}</td>
                  <td>{rg.get(SICS_US)}/{girone.length}</td>
                  <td>{all.get(SICS_US)}/{data.teams.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className="tabs-header stats-category-tabs" role="tablist" aria-label={t('statsCategoryAria')}>
        {data.groups.map((group) => {
          const active = group.id === groupId;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`tab-button ${active ? 'active' : ''}`}
              onClick={() => setGroupId(group.id)}
            >
              {L(group.label)}
            </button>
          );
        })}
      </div>

      <div className="leaderboard-grid">
        {ranked
          .filter(({ metric }) => metric.group === groupId)
          .map(({ metric, girone: rg, all }) => {
            const rows = [...girone].sort(
              (a, b) => (rg.get(a.teamId) ?? 0) - (rg.get(b.teamId) ?? 0) || a.name.localeCompare(b.name)
            );
            return (
              <div className="leaderboard-card" key={metric.id}>
                <div className="leaderboard-title">{L(metric.label)}</div>
                <table className="standings-table stats-rankings-table">
                  <thead>
                    <tr>
                      <th scope="col">{t('statsColRank')}</th>
                      <th scope="col">{t('statsColTeam')}</th>
                      <th scope="col">{t('sicsColRankP2Short')}</th>
                      <th scope="col">{t('statsColValue')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((team) => (
                      <tr className={team.teamId === SICS_US ? 'standings-row--us' : undefined} key={team.teamId}>
                        <td className="standings-pos">{rg.get(team.teamId)}</td>
                        <td className="standings-team">{team.name}</td>
                        <td>{all.get(team.teamId)}</td>
                        <td className="stats-value-cell">{formatSicsValue(team.values[metric.id], metric.unit)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
      </div>
    </div>
  );
}
