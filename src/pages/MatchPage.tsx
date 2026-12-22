import { Link, useParams } from 'react-router-dom';
import FirstLegReference from '../components/FirstLegReference';
import ClipReferences from '../components/ClipReferences';
import { getMatchBySlug, getPreviousMeeting } from '../data/matches';
import { getLeagueMatchStatsForMatchSlug } from '../data/leagueMatchStats';
import {
  mapLeagueDynamics,
  mapLeagueGoalkeepers,
  mapLeagueTeamStats,
} from '../data/leagueMatchStatsMap';
import { getMicrocycleDay } from '../data/microcycleDays';
import { applyMainStats } from '../data/mainMatchStats';
import ReportHeader from '../components/ReportHeader';
import Scoreboard from '../components/Scoreboard';
import Timeline from '../components/Timeline';
import Formations from '../components/Formations';
import AppearancesPanel from '../components/AppearancesPanel';
import StatsDashboard from '../components/StatsDashboard';
import MicrocycleDayBadge from '../components/MicrocycleDayBadge';
import { useLanguage } from '../i18n/LanguageContext';

export default function MatchPage() {
  const { slug } = useParams<{ slug: string }>();
  const match = slug ? getMatchBySlug(slug) : undefined;
  const { t, L } = useLanguage();

  if (!match) {
    return (
      <div className="app-shell">
        <Link to="/matches" className="back-link">
          {t('backToMatches')}
        </Link>
        <div className="report-page">
          <p>{t('matchNotFound')}</p>
        </div>
      </div>
    );
  }

  const scoreLine =
    match.score == null
      ? `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`
      : `${match.homeTeam.shortName} ${match.score.home} – ${match.score.away} ${match.awayTeam.shortName}`;
  const microcycleDay = getMicrocycleDay(match.slug);
  const leagueSheet = getLeagueMatchStatsForMatchSlug(match.slug);
  const firstLeg = getPreviousMeeting(match);
  const hasAppearances = Boolean(
    match.appearances &&
      ((match.appearances.home?.length ?? 0) > 0 ||
        (match.appearances.away?.length ?? 0) > 0)
  );
  const bareFixture =
    match.score == null &&
    match.timeline.length === 0 &&
    match.formations.length === 0 &&
    match.teamStats.length === 0 &&
    !match.appearances &&
    !leagueSheet;
  const baseStatsMatch =
    leagueSheet && match.teamStats.length === 0
      ? {
          ...match,
          teamStats: mapLeagueTeamStats(leagueSheet.pack),
          dynamics:
            match.dynamics.length > 0
              ? match.dynamics
              : mapLeagueDynamics(leagueSheet.pack),
          goalkeepers:
            match.goalkeepers.length > 0
              ? match.goalkeepers
              : mapLeagueGoalkeepers(leagueSheet.pack),
        }
      : match;
  // Match-page Main Stats (when the match has them) on top of the tagged stats.
  const statsMatch = applyMainStats(baseStatsMatch);

  return (
    <div className="app-shell">
      <Link to="/matches" className="back-link">
        {t('backToMatches')}
      </Link>

      <div className="report-page">
        <ReportHeader
          pageTitle={t('teamSheet')}
          matchTitle={scoreLine}
          matchDate={match.date}
          competition={L(match.subtitle)}
        />
        {microcycleDay ? (
          <div className="match-microcycle-day">
            <MicrocycleDayBadge day={microcycleDay} className="microcycle-day-badge--hero" />
          </div>
        ) : null}
        <Scoreboard match={match} />
        {bareFixture && firstLeg ? <FirstLegReference match={firstLeg} /> : null}
        {match.clipReferences ? (
          <ClipReferences slug={match.slug} data={match.clipReferences} />
        ) : null}
        {bareFixture && match.clipTabs ? (
          <p className="home-section-hint">
            <Link to="/opposition/spezia">Clip piazzati → Avversari · Spezia · Clip</Link>
          </p>
        ) : null}
        {bareFixture ? null : (
          <>
            {match.timeline.length > 0 ? <Timeline events={match.timeline} /> : null}
            {match.formations.length > 0 ? (
              <Formations
                formations={match.formations}
                matchSlug={match.slug}
                homeTeamId={match.homeTeam.id}
                awayTeamId={match.awayTeam.id}
              />
            ) : null}
            {hasAppearances && match.appearances ? (
              <AppearancesPanel
                appearances={match.appearances}
                homeTeam={match.homeTeam}
                awayTeam={match.awayTeam}
              />
            ) : null}
          </>
        )}
      </div>

      {bareFixture ? null : (
      <div className="report-page">
        <ReportHeader
          pageTitle={t('tacticalDashboard')}
          matchTitle={scoreLine}
          matchDate={match.date}
          competition={L(match.subtitle)}
        />
        {leagueSheet ? (
          <p className="home-section-hint">
            <Link to={`/stats/${leagueSheet.competitionId}/${leagueSheet.slug}`}>
              {t('matchOpenLeagueStats')}
            </Link>
          </p>
        ) : null}
        <StatsDashboard
          match={statsMatch}
          hideEmptyTabs
          playerStats={
            leagueSheet
              ? {
                  homeName: leagueSheet.pack.home.name,
                  awayName: leagueSheet.pack.away.name,
                  players: leagueSheet.pack.playerStats,
                }
              : undefined
          }
        />
      </div>
      )}
      {!bareFixture && firstLeg ? (
        <div className="report-page">
          <FirstLegReference match={firstLeg} />
        </div>
      ) : null}
    </div>
  );
}
