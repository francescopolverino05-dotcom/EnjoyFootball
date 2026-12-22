import { Link } from 'react-router-dom';
import {
  getPlayerTechStats,
  getTechStatsCoverage,
  TECH_STATS_COMPETITIONS,
  type MatchLogReasonKind,
  type MatchLogStatus,
  type PlayerMatchLogEntry,
  type TechStatLine,
} from '../data/playerMatchStats';
import { MATCH_COMPETITION_TAB_KEYS } from '../data/matchCompetitions';
import { useLanguage } from '../i18n/LanguageContext';
import { localizePdfPosition } from '../i18n/positions';
import type { UiKey } from '../i18n/translations';

function minutesCell(line: TechStatLine): string {
  if (line.appearances === 0) return '0';
  if (line.minutesUnknown === line.appearances) return '–';
  return line.minutesUnknown > 0 ? `${line.minutes}*` : String(line.minutes);
}

const STATUS_KEYS: Record<MatchLogStatus, UiKey> = {
  started: 'techStatsLogStarted',
  startedOff: 'techStatsLogStartedOff',
  subOn: 'techStatsLogSubOn',
  subOnOff: 'techStatsLogSubOnOff',
  bench: 'techStatsLogBench',
  notCalledUp: 'techStatsLogNotCalledUp',
  noLineup: 'techStatsLogNoLineup',
  upcoming: 'techStatsLogUpcoming',
};

const REASON_KEYS: Record<Exclude<MatchLogReasonKind, 'subNote' | 'none'>, UiKey> = {
  notCalledUp: 'techStatsReasonNotCalledUp',
  noLineup: 'techStatsReasonNoLineup',
  upcoming: 'techStatsReasonUpcoming',
};

function formatStatus(
  entry: PlayerMatchLogEntry,
  t: (key: UiKey) => string
): string {
  const template = t(STATUS_KEYS[entry.status]);
  return template
    .replace('{on}', entry.onMinute != null ? String(entry.onMinute) : '–')
    .replace('{off}', entry.offMinute != null ? String(entry.offMinute) : '–');
}

function formatReason(
  entry: PlayerMatchLogEntry,
  t: (key: UiKey) => string,
  L: (value: { en: string; it: string } | string) => string
): string {
  if (entry.notes) return L(entry.notes);
  if (entry.reasonKind === 'notCalledUp') return t(REASON_KEYS.notCalledUp);
  if (entry.reasonKind === 'noLineup') return t(REASON_KEYS.noLineup);
  if (entry.reasonKind === 'upcoming') return t(REASON_KEYS.upcoming);
  return '–';
}

function rowClass(entry: PlayerMatchLogEntry): string | undefined {
  if (entry.status === 'notCalledUp') return 'player-tech-log-absent';
  if (entry.status === 'bench') return 'player-tech-log-bench';
  if (entry.status === 'upcoming') return 'player-tech-log-upcoming';
  if (entry.status === 'noLineup') return 'player-tech-log-nolineup';
  return undefined;
}

export default function PlayerTechStats({ playerSlug }: { playerSlug: string }) {
  const { t, L, locale } = useLanguage();
  const stats = getPlayerTechStats(playerSlug);
  const coverage = getTechStatsCoverage();

  const rows: Array<{ key: string; label: string; line: TechStatLine; total?: boolean }> = [
    ...TECH_STATS_COMPETITIONS.map((c) => ({
      key: c,
      label: t(MATCH_COMPETITION_TAB_KEYS[c]),
      line: stats.byCompetition[c],
    })),
    { key: 'total', label: t('techStatsTotal'), line: stats.total, total: true },
  ];

  const unknownList = stats.minutesUnknownIn
    .map((m) => `${m.label} (${t(MATCH_COMPETITION_TAB_KEYS[m.competitionId])})`)
    .join(', ');
  const missingList = coverage.missing
    .map((m) => `${m.label} (${t(MATCH_COMPETITION_TAB_KEYS[m.competitionId])})`)
    .join(', ');
  const coverageText = t('techStatsCoverage')
    .replace(
      '{with}',
      String(TECH_STATS_COMPETITIONS.reduce((n, c) => n + coverage.withLineups[c], 0))
    )
    .replace(
      '{played}',
      String(TECH_STATS_COMPETITIONS.reduce((n, c) => n + coverage.played[c], 0))
    );
  const absentCount = stats.matchLog.filter((e) => e.status === 'notCalledUp').length;

  return (
    <div className="player-tech-stats">
      <div className="section-title">{t('techStatsTitle')}</div>

      <dl className="player-stats-grid player-tech-summary">
        {TECH_STATS_COMPETITIONS.map((c) => (
          <div className="player-stat" key={c}>
            <dt>
              {t('techStatsAppsIn')} {t(MATCH_COMPETITION_TAB_KEYS[c])}
            </dt>
            <dd>{stats.byCompetition[c].appearances}</dd>
          </div>
        ))}
        <div className="player-stat">
          <dt>{t('techStatsStarts')}</dt>
          <dd>{stats.total.starts}</dd>
        </div>
        <div className="player-stat">
          <dt>{t('techStatsSubOns')}</dt>
          <dd>{stats.total.subOns}</dd>
        </div>
        <div className="player-stat">
          <dt>{t('techStatsMinutes')}</dt>
          <dd>{minutesCell(stats.total)}</dd>
        </div>
        <div className="player-stat">
          <dt>{t('techStatsGoals')}</dt>
          <dd>{stats.total.goals}</dd>
        </div>
        <div className="player-stat">
          <dt>{t('techStatsAssists')}</dt>
          <dd>{stats.total.assists}</dd>
        </div>
        <div className="player-stat">
          <dt>{t('techStatsYellow')}</dt>
          <dd>{stats.total.yellowCards}</dd>
        </div>
        <div className="player-stat">
          <dt>{t('techStatsRed')}</dt>
          <dd>{stats.total.redCards}</dd>
        </div>
      </dl>

      <div className="gps-table-wrap">
        <table className="gps-table player-tech-table">
          <thead>
            <tr>
              <th scope="col">{t('techStatsCompetition')}</th>
              <th scope="col">{t('techStatsApps')}</th>
              <th scope="col">{t('techStatsStarts')}</th>
              <th scope="col">{t('techStatsSubOns')}</th>
              <th scope="col">{t('techStatsMinutes')}</th>
              <th scope="col">{t('techStatsGoals')}</th>
              <th scope="col">{t('techStatsAssists')}</th>
              <th scope="col">{t('techStatsYellow')}</th>
              <th scope="col">{t('techStatsRed')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ key, label, line, total }) => (
              <tr key={key} className={total ? 'player-tech-total' : undefined}>
                <th scope="row">{label}</th>
                <td>{line.appearances}</td>
                <td>{line.starts}</td>
                <td>{line.subOns}</td>
                <td>{minutesCell(line)}</td>
                <td>{line.goals}</td>
                <td>{line.assists}</td>
                <td>{line.yellowCards}</td>
                <td>{line.redCards}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {stats.positions.length > 0 ? (
        <p className="player-tech-positions">
          <strong>{t('techStatsPositions')}:</strong>{' '}
          {stats.positions
            .map((role) => localizePdfPosition(role, locale))
            .join(' · ')}
        </p>
      ) : null}

      {stats.gps ? (
        <dl className="player-stats-grid player-tech-gps">
          <div className="player-stat">
            <dt>{t('techStatsGpsDistance')}</dt>
            <dd>{stats.gps.avgDistanceM} m</dd>
          </div>
          <div className="player-stat">
            <dt>{t('techStatsGpsHighSpeed')}</dt>
            <dd>{stats.gps.avgHighSpeedM} m</dd>
          </div>
          <div className="player-stat">
            <dt>{t('techStatsGpsSprint')}</dt>
            <dd>{stats.gps.avgSprintM} m</dd>
          </div>
          <div className="player-stat">
            <dt>{t('techStatsGpsMaxSpeed')}</dt>
            <dd>{stats.gps.maxSpeedKmh} km/h</dd>
          </div>
        </dl>
      ) : (
        <p className="video-hint">{t('techStatsGpsEmpty')}</p>
      )}
      {stats.gps ? (
        <p className="video-hint">
          {t('techStatsGpsCoverage').replace('{n}', String(stats.gps.matches))}
        </p>
      ) : null}

      {stats.matchLog.length > 0 ? (
        <>
          <div className="section-title player-tech-log-title">{t('techStatsLogTitle')}</div>
          {absentCount > 0 ? (
            <p className="player-tech-log-legend">
              <span className="player-tech-log-swatch player-tech-log-swatch--absent" />
              {t('techStatsLogAbsentLegend').replace('{n}', String(absentCount))}
            </p>
          ) : null}
          <div className="gps-table-wrap">
            <table className="gps-table player-tech-table player-tech-log-table">
              <thead>
                <tr>
                  <th scope="col">{t('techStatsLogDate')}</th>
                  <th scope="col">{t('techStatsLogMatch')}</th>
                  <th scope="col">{t('techStatsCompetition')}</th>
                  <th scope="col">{t('techStatsLogStatus')}</th>
                  <th scope="col">{t('techStatsMinutes')}</th>
                  <th scope="col">{t('techStatsLogReason')}</th>
                </tr>
              </thead>
              <tbody>
                {stats.matchLog.map((entry) => (
                  <tr key={entry.id} className={rowClass(entry)}>
                    <td>{entry.date.slice(5).replace('-', '/')}</td>
                    <th scope="row">
                      {entry.slug ? (
                        <Link to={`/match/${entry.slug}`} className="player-tech-log-link">
                          {entry.label}
                        </Link>
                      ) : (
                        entry.label
                      )}
                    </th>
                    <td>{t(MATCH_COMPETITION_TAB_KEYS[entry.competitionId])}</td>
                    <td>{formatStatus(entry, t)}</td>
                    <td>
                      {entry.status === 'bench' ||
                      entry.status === 'notCalledUp' ||
                      entry.status === 'upcoming' ||
                      entry.status === 'noLineup'
                        ? '–'
                        : entry.minutes == null
                          ? '–'
                          : entry.minutes}
                    </td>
                    <td className="player-tech-log-reason">{formatReason(entry, t, L)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      <p className="video-hint player-tech-note">
        {unknownList && (
          <>
            {t('techStatsMinutesUnknown').replace('{matches}', unknownList)}
            <br />
          </>
        )}
        {t('techStatsMinutesCover')
          .replace(
            '{with}',
            String(TECH_STATS_COMPETITIONS.reduce((n, c) => n + coverage.withLineups[c], 0))
          )
          .replace(
            '{played}',
            String(TECH_STATS_COMPETITIONS.reduce((n, c) => n + coverage.played[c], 0))
          )}
        <br />
        {coverageText}
        {missingList && ` ${t('techStatsMissing').replace('{matches}', missingList)}`}
        <br />
        {t('techStatsMethod')}
        <br />
        {t('techStatsLogHint')}
      </p>
    </div>
  );
}
