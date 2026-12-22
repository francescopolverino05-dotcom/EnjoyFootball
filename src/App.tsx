import { Routes, Route } from 'react-router-dom';
import TablesPage from './pages/TablesPage';
import StatsPage from './pages/StatsPage';
import LeagueMatchStatsPage from './pages/LeagueMatchStatsPage';
import AppNav from './components/AppNav';
import GlobalSearch from './components/GlobalSearch';
import LanguageToggle from './components/LanguageToggle';
import ClipViewer from './components/ClipViewer';
import PasswordGate from './components/PasswordGate';
import CalendarPage from './pages/CalendarPage';
import HomePage from './pages/HomePage';
import MatchPage from './pages/MatchPage';
import MatchesPage from './pages/MatchesPage';
import PlayerPage from './pages/PlayerPage';
import PlayersPage from './pages/PlayersPage';
import OppositionPage from './pages/OppositionPage';
import OpponentPage from './pages/OpponentPage';
import TrainingPage from './pages/TrainingPage';
import TrainingsPage from './pages/TrainingsPage';
import PhysicalLoadPage from './pages/PhysicalLoadPage';
import SetPiecesPage from './pages/SetPiecesPage';

export default function App() {
  return (
    <PasswordGate>
      <div className="app-topbar">
        <AppNav />
        <div className="app-topbar-actions">
          <a
            className="app-external-link app-external-link--logo"
            href="https://fpan-desk-production.up.railway.app/"
            target="_blank"
            rel="noreferrer"
            aria-label="Prinsep Scout"
            title="Prinsep Scout"
          >
            <img
              className="app-external-link-logo"
              src={`${import.meta.env.BASE_URL}prinsep-scout-logo.png`}
              alt=""
              width={24}
              height={24}
              decoding="async"
            />
          </a>
          <GlobalSearch />
          <LanguageToggle />
        </div>
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/matches" element={<MatchesPage />} />
        <Route path="/match/:slug" element={<MatchPage />} />
        <Route path="/opposition" element={<OppositionPage />} />
        <Route path="/opposition/:slug" element={<OpponentPage />} />
        <Route path="/set-pieces" element={<SetPiecesPage />} />
        <Route path="/trainings" element={<TrainingsPage />} />
        <Route path="/training/:slug" element={<TrainingPage />} />
        <Route path="/physical-load" element={<PhysicalLoadPage />} />
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/players/:slug" element={<PlayerPage />} />
        <Route path="/table" element={<TablesPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route
          path="/stats/:competitionId/:slug"
          element={<LeagueMatchStatsPage />}
        />
      </Routes>
      <ClipViewer />
    </PasswordGate>
  );
}
