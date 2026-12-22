import { Link } from 'react-router-dom';
import { getAllPlayers } from '../data/players';
import PlayersGroupedList from '../components/PlayersGroupedList';
import ReportHeader from '../components/ReportHeader';
import { useLanguage } from '../i18n/LanguageContext';

export default function PlayersPage() {
  const players = getAllPlayers();
  const { t } = useLanguage();
  const squadCounts = {
    primavera: players.filter((p) => p.squad === 'Primavera').length,
    u18: players.filter((p) => p.squad === 'U18').length,
    firstTeam: players.filter((p) => p.squad === 'Prima Squadra').length,
  };

  return (
    <div className="app-shell">
      <Link to="/" className="back-link">
        {t('backToHome')}
      </Link>

      <div className="report-page">
        <ReportHeader
          pageTitle={t('playersPageTitle')}
          matchTitle={t('playersRoster')}
          matchDate={new Date().toISOString().slice(0, 10)}
          competition={t('season')}
        />
      </div>

      <section className="home-section" aria-labelledby="players-list-heading">
        <div className="section-title" id="players-list-heading">
          {t('players')} ({players.length})
        </div>
        <p className="players-squad-legend">
          <span className="squad-badge primavera">
            {t('squadPrimavera')} · {squadCounts.primavera}
          </span>
          <span className="squad-badge u18">
            {t('squadU18')} · {squadCounts.u18}
          </span>
          <span className="squad-badge prima-squadra">
            {t('squadPrimaSquadra')} · {squadCounts.firstTeam}
          </span>
        </p>
        <PlayersGroupedList players={players} />
      </section>
    </div>
  );
}
