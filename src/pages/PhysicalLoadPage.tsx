import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PlayerGaconHistogram from '../components/PlayerGaconHistogram';
import PlayerLoadTimeline from '../components/PlayerLoadTimeline';
import PlayerTqrHistogram from '../components/PlayerTqrHistogram';
import ReportHeader from '../components/ReportHeader';
import {
  getPhysicalLoadCoverage,
  getPhysicalLoadWeeks,
  getPlayerPhysicalLoad,
  teamAverageRow,
  type DateCoverage,
  type WeekPlayerLoad,
} from '../data/physicalLoad';
import { getAllPlayers } from '../data/players';
import { formatRpe, formatSessionLoad } from '../data/rpeLoad';
import { formatTqr } from '../data/tqrLoad';
import { formatVam } from '../data/gaconLoad';
import { useLanguage } from '../i18n/LanguageContext';
import type { UiKey } from '../i18n/translations';

type ViewId = 'team' | 'player';
type SquadFilter = 'all' | 'Primavera' | 'U18' | 'Prima Squadra';
type SortKey =
  | 'displayName'
  | 'sessionLoad'
  | 'avgTqr'
  | 'distanceM'
  | 'highSpeedM'
  | 'sprintM'
  | 'maxSpeedKmh'
  | 'acc'
  | 'dec'
  | 'metabolicPowerWkg';

const SQUAD_FILTERS: SquadFilter[] = ['all', 'Primavera', 'U18', 'Prima Squadra'];

function coverageText(
  coverage: DateCoverage,
  formatDate: (iso: string) => string,
  empty: string
): string {
  if (!coverage.from || !coverage.to) return empty;
  return `${formatDate(coverage.from)} – ${formatDate(coverage.to)} · ${coverage.count}`;
}

function num(value: number | null | undefined, digits = 0): string {
  if (value == null || Number.isNaN(value)) return '—';
  return digits === 0 ? String(Math.round(value)) : value.toFixed(digits);
}

function compareRows(a: WeekPlayerLoad, b: WeekPlayerLoad, key: SortKey, dir: 1 | -1): number {
  if (key === 'displayName') {
    return a.displayName.localeCompare(b.displayName, 'it') * dir;
  }
  const av = a[key];
  const bv = b[key];
  if (av == null && bv == null) return a.displayName.localeCompare(b.displayName, 'it');
  if (av == null) return 1;
  if (bv == null) return -1;
  return (av - bv) * dir || a.displayName.localeCompare(b.displayName, 'it');
}

export default function PhysicalLoadPage() {
  const { t, L, formatDate } = useLanguage();
  const [params, setParams] = useSearchParams();
  const view: ViewId = params.get('view') === 'player' ? 'player' : 'team';
  const squad = (SQUAD_FILTERS.includes(params.get('squad') as SquadFilter)
    ? params.get('squad')
    : 'all') as SquadFilter;
  const weeks = getPhysicalLoadWeeks();
  const coverage = getPhysicalLoadCoverage();
  const players = getAllPlayers();
  const latestWeek = weeks[weeks.length - 1];
  const requestedWeek = Number(params.get('week'));
  const selectedWeek =
    weeks.find((week) => week.weekNumber === requestedWeek) ?? latestWeek;

  const filteredPlayers = players.filter(
    (player) => squad === 'all' || player.squad === squad
  );
  const requestedPlayer = params.get('player') || '';
  const selectedPlayer =
    filteredPlayers.find((player) => player.slug === requestedPlayer) ??
    filteredPlayers[0];
  const playerLoad = selectedPlayer
    ? getPlayerPhysicalLoad(selectedPlayer.slug)
    : null;

  const [sortKey, setSortKey] = useState<SortKey>('distanceM');
  const [sortDir, setSortDir] = useState<1 | -1>(-1);

  const weekRows = useMemo(() => {
    if (!selectedWeek) return [];
    const rows = selectedWeek.players.filter(
      (row) => squad === 'all' || row.squad === squad
    );
    return [...rows].sort((a, b) => compareRows(a, b, sortKey, sortDir));
  }, [selectedWeek, squad, sortKey, sortDir]);

  const average = weekRows.length ? teamAverageRow(weekRows) : null;

  function update(next: Record<string, string | null>) {
    const merged = new URLSearchParams(params);
    for (const [key, value] of Object.entries(next)) {
      if (!value || value === 'all' || (key === 'view' && value === 'team')) {
        merged.delete(key);
      } else {
        merged.set(key, value);
      }
    }
    setParams(merged, { replace: true });
  }

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((dir) => (dir === 1 ? -1 : 1));
    else {
      setSortKey(key);
      setSortDir(key === 'displayName' ? 1 : -1);
    }
  }

  const sortHeader = (key: SortKey, label: UiKey) => (
    <th scope="col">
      <button
        type="button"
        className="physical-sort"
        onClick={() => toggleSort(key)}
        aria-sort={
          sortKey === key ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'
        }
      >
        {t(label)}
      </button>
    </th>
  );

  return (
    <div className="app-shell">
      <Link to="/" className="back-link">
        {t('backToHome')}
      </Link>

      <div className="report-page">
        <ReportHeader
          pageTitle={t('physicalLoadPageTitle')}
          matchTitle={t('physicalLoadDashboard')}
          matchDate={coverage.gps.to ?? coverage.rpe.to ?? new Date().toISOString().slice(0, 10)}
          competition={t('season')}
        />
      </div>

      <section className="home-section">
        <div className="section-title">{t('physicalLoadCoverage')}</div>
        <ul className="physical-coverage">
          <li>
            {t('physicalLoadGps')}:{' '}
            {coverageText(coverage.gps, formatDate, t('physicalLoadNoRows'))}
          </li>
          <li>
            {t('physicalLoadRpe')}:{' '}
            {coverageText(coverage.rpe, formatDate, t('physicalLoadNoRows'))}
          </li>
          <li>
            {t('physicalLoadTqr')}:{' '}
            {coverageText(coverage.tqr, formatDate, t('physicalLoadNoRows'))}
          </li>
          <li>
            {t('physicalLoadGacon')}:{' '}
            {coverageText(coverage.gacon, formatDate, t('physicalLoadNoRows'))}
          </li>
        </ul>
        <p className="video-hint">{t('physicalLoadCoverageHint')}</p>
      </section>

      <section className="home-section set-piece-filters" aria-label={t('physicalLoadFilters')}>
        <label>
          {t('physicalLoadView')}
          <select
            value={view}
            onChange={(e) => update({ view: e.target.value })}
          >
            <option value="team">{t('physicalLoadTeamView')}</option>
            <option value="player">{t('physicalLoadPlayerView')}</option>
          </select>
        </label>
        <label>
          {t('physicalLoadSquad')}
          <select
            value={squad}
            onChange={(e) => update({ squad: e.target.value, player: null })}
          >
            <option value="all">{t('setPiecesFilterAll')}</option>
            <option value="Primavera">{t('squadPrimavera')}</option>
            <option value="U18">{t('squadU18')}</option>
            <option value="Prima Squadra">{t('squadPrimaSquadra')}</option>
          </select>
        </label>
        {view === 'player' ? (
          <label>
            {t('players')}
            <select
              value={selectedPlayer?.slug ?? ''}
              onChange={(e) => update({ player: e.target.value, view: 'player' })}
            >
              {filteredPlayers.map((player) => (
                <option key={player.slug} value={player.slug}>
                  {player.displayName}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </section>

      {view === 'team' ? (
        <section className="home-section training-weeks">
          <div className="section-title">{t('physicalLoadTeamView')}</div>
          {weeks.length === 0 || !selectedWeek ? (
            <p className="home-empty">{t('physicalLoadNoRows')}</p>
          ) : (
            <>
              <div className="tabs-header" role="tablist">
                {weeks.map((week) => {
                  const active = week.weekNumber === selectedWeek.weekNumber;
                  return (
                    <button
                      key={week.weekStart}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`tab-button ${active ? 'active' : ''}`}
                      onClick={() => update({ week: String(week.weekNumber) })}
                    >
                      {t('trainingWeek').replace('{n}', String(week.weekNumber))}
                    </button>
                  );
                })}
              </div>

              <p className="training-week-range">
                {formatDate(selectedWeek.weekStart)} – {formatDate(selectedWeek.weekEnd)}
              </p>

              <div className="physical-summary">
                <div>
                  <div className="physical-summary-label">{t('physicalLoadWeekRpe')}</div>
                  <div className="physical-summary-value">
                    {formatSessionLoad(selectedWeek.avgSessionLoad)}
                  </div>
                  <div className="physical-summary-note">
                    {selectedWeek.rpeSessions
                      ? `${t('physicalLoadRecordedSessions').replace(
                          '{n}',
                          String(selectedWeek.rpeSessions)
                        )} · ${t('rpeAvgRpe')} ${formatRpe(selectedWeek.avgRpe)}`
                      : t('physicalLoadNoRows')}
                  </div>
                </div>
                <div>
                  <div className="physical-summary-label">{t('physicalLoadWeekTqr')}</div>
                  <div className="physical-summary-value">
                    {formatTqr(selectedWeek.avgTqr)}
                  </div>
                  <div className="physical-summary-note">
                    {selectedWeek.tqrSamples
                      ? t('physicalLoadRecordedSessions').replace(
                          '{n}',
                          String(selectedWeek.tqrSamples)
                        )
                      : t('physicalLoadNoRows')}
                  </div>
                </div>
                <div>
                  <div className="physical-summary-label">{t('physicalLoadWeekGps')}</div>
                  <div className="physical-summary-value">
                    {selectedWeek.gpsMatches.length
                      ? selectedWeek.gpsMatches.map((match) => L(match.title)).join(' · ')
                      : t('physicalLoadNoGpsWeek')}
                  </div>
                  {selectedWeek.gpsMatches.some((match) => match.partial) ? (
                    <div className="physical-summary-note">{t('physicalLoadPartialGps')}</div>
                  ) : null}
                </div>
              </div>

              {weekRows.length === 0 ? (
                <p className="home-empty">{t('physicalLoadNoRows')}</p>
              ) : (
                <div className="standings-table-wrap">
                  <table className="standings-table physical-load-table">
                    <thead>
                      <tr>
                        {sortHeader('displayName', 'statsColPlayer')}
                        {sortHeader('sessionLoad', 'physicalLoadSessionLoad')}
                        {sortHeader('avgTqr', 'physicalLoadTqr')}
                        {sortHeader('distanceM', 'gpsColTotalDist')}
                        {sortHeader('highSpeedM', 'gpsColOver16')}
                        {sortHeader('sprintM', 'gpsColOver24')}
                        {sortHeader('maxSpeedKmh', 'gpsColMaxSpeed')}
                        {sortHeader('acc', 'gpsColAcc')}
                        {sortHeader('dec', 'gpsColDec')}
                        {sortHeader('metabolicPowerWkg', 'gpsColMetPower')}
                      </tr>
                    </thead>
                    <tbody>
                      {weekRows.map((row) => (
                        <tr key={row.playerSlug}>
                          <td className="standings-team">
                            <Link to={`/physical-load?view=player&player=${row.playerSlug}`}>
                              {row.displayName}
                            </Link>
                          </td>
                          <td>{formatSessionLoad(row.sessionLoad)}</td>
                          <td>{formatTqr(row.avgTqr)}</td>
                          <td>{num(row.distanceM)}</td>
                          <td>{num(row.highSpeedM)}</td>
                          <td>{num(row.sprintM)}</td>
                          <td>{num(row.maxSpeedKmh, 1)}</td>
                          <td>{num(row.acc)}</td>
                          <td>{num(row.dec)}</td>
                          <td>{num(row.metabolicPowerWkg, 1)}</td>
                        </tr>
                      ))}
                      {average ? (
                        <tr className="physical-team-average">
                          <td className="standings-team">{t('gpsTeamAverage')}</td>
                          <td>{formatSessionLoad(average.sessionLoad)}</td>
                          <td>{formatTqr(average.avgTqr)}</td>
                          <td>{num(average.distanceM)}</td>
                          <td>{num(average.highSpeedM)}</td>
                          <td>{num(average.sprintM)}</td>
                          <td>{num(average.maxSpeedKmh, 1)}</td>
                          <td>{num(average.acc)}</td>
                          <td>{num(average.dec)}</td>
                          <td>{num(average.metabolicPowerWkg, 1)}</td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </section>
      ) : (
        <section className="home-section">
          <div className="section-title">{t('physicalLoadPlayerView')}</div>
          {!playerLoad ? (
            <p className="home-empty">{t('physicalLoadNoRows')}</p>
          ) : (
            <>
              <p>
                <Link to={`/players/${playerLoad.player.slug}`}>
                  {playerLoad.player.displayName}
                </Link>
                {playerLoad.player.squad ? ` · ${playerLoad.player.squad}` : ''}
              </p>
              <div className="physical-summary">
                <div>
                  <div className="physical-summary-label">{t('physicalLoadGacon')}</div>
                  <div className="physical-summary-value">
                    {playerLoad.gaconVamKmh == null
                      ? '—'
                      : `${formatVam(playerLoad.gaconVamKmh)} km/h`}
                  </div>
                  <div className="physical-summary-note">
                    {playerLoad.gaconDate
                      ? formatDate(playerLoad.gaconDate)
                      : t('physicalLoadNoRows')}
                  </div>
                </div>
                <div>
                  <div className="physical-summary-label">{t('techStatsGpsDistance')}</div>
                  <div className="physical-summary-value">{num(playerLoad.avgDistanceM)}</div>
                  <div className="physical-summary-note">
                    {t('physicalLoadPeak')}: {num(playerLoad.peakDistanceM)}
                  </div>
                </div>
                <div>
                  <div className="physical-summary-label">{t('techStatsGpsMaxSpeed')}</div>
                  <div className="physical-summary-value">
                    {playerLoad.maxSpeedKmh == null ? '—' : `${num(playerLoad.maxSpeedKmh, 1)} km/h`}
                  </div>
                  <div className="physical-summary-note">
                    {playerLoad.gpsMatches.length
                      ? t('techStatsGpsCoverage').replace(
                          '{n}',
                          String(playerLoad.gpsMatches.length)
                        )
                      : t('techStatsGpsEmpty')}
                  </div>
                </div>
              </div>

              {playerLoad.weeks.length === 0 ? (
                <p className="home-empty">{t('physicalLoadNoRows')}</p>
              ) : (
                <div className="standings-table-wrap">
                  <table className="standings-table physical-load-table">
                    <thead>
                      <tr>
                        <th scope="col">{t('physicalLoadWeek')}</th>
                        <th scope="col">{t('physicalLoadSessionLoad')}</th>
                        <th scope="col">{t('rpeAvgRpe')}</th>
                        <th scope="col">{t('physicalLoadTqr')}</th>
                        <th scope="col">{t('gpsColTotalDist')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {playerLoad.weeks.map((week) => (
                        <tr key={week.weekStart}>
                          <td>
                            {t('trainingWeek').replace('{n}', String(week.weekNumber))}
                          </td>
                          <td>{formatSessionLoad(week.sessionLoad)}</td>
                          <td>{formatRpe(week.avgRpe)}</td>
                          <td>{formatTqr(week.avgTqr)}</td>
                          <td>{num(week.distanceM)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <PlayerLoadTimeline playerSlug={playerLoad.player.slug} />
              <PlayerTqrHistogram playerSlug={playerLoad.player.slug} />
              <PlayerGaconHistogram playerSlug={playerLoad.player.slug} />
            </>
          )}
        </section>
      )}
    </div>
  );
}
