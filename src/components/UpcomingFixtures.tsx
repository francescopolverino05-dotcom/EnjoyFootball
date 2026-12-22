import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatMatchScore, getPreviousMeeting } from '../data/matches';
import { teamCrestUrl } from '../data/teamLogos';
import { useLanguage } from '../i18n/LanguageContext';
import type { MatchSummary } from '../types/match';

interface UpcomingFixturesProps {
  matches: MatchSummary[];
}

export default function UpcomingFixtures({ matches }: UpcomingFixturesProps) {
  const { t, L, formatDate } = useLanguage();
  const [open, setOpen] = useState(true);

  if (matches.length === 0) return null;

  const ordered = [...matches].sort(
    (a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug)
  );

  return (
    <section className="upcoming-fixtures" aria-labelledby="upcoming-fixtures-heading">
      <button
        type="button"
        className="upcoming-fixtures-toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span id="upcoming-fixtures-heading">
          {t('upcomingFixturesTitle')} ({ordered.length})
        </span>
        <span>{open ? t('upcomingFixturesHide') : t('upcomingFixturesShow')}</span>
      </button>
      {open ? (
        <ul className="upcoming-fixtures-list">
          {ordered.map((match) => {
            const previous = getPreviousMeeting(match);
            return (
              <li key={match.slug} className="upcoming-fixture-card">
                <Link to={`/match/${match.slug}`} className="upcoming-fixture-main">
                  <span className="upcoming-fixture-date">
                    {formatDate(match.date)} · {L(match.competition)}
                  </span>
                  <span className="upcoming-fixture-teams">
                    <img
                      src={teamCrestUrl({ logo: match.homeLogo }, 'onLight')}
                      alt=""
                      className="upcoming-fixture-crest"
                    />
                    <span>
                      {match.homeTeam} vs {match.awayTeam}
                    </span>
                    <img
                      src={teamCrestUrl({ logo: match.awayLogo }, 'onLight')}
                      alt=""
                      className="upcoming-fixture-crest"
                    />
                  </span>
                </Link>
                {previous ? (
                  <Link
                    to={`/match/${previous.slug}`}
                    className="upcoming-fixture-last"
                  >
                    {t('lastTimeWePlayed')}
                    {' · '}
                    {previous.homeTeam.shortName} {formatMatchScore(previous.score)}{' '}
                    {previous.awayTeam.shortName}
                  </Link>
                ) : (
                  <span className="upcoming-fixture-last is-empty">
                    {t('lastTimeWePlayedNone')}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
    </section>
  );
}
