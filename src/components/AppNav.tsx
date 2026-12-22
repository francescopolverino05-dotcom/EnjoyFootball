import { NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Top nav: Home first, then alphabetical (Stats after Table per product layout) —
 * Home | Calendar | Matches | Opposition | Players | Table | Stats | Training | Physical Load.
 * Detail pages light up their parent section.
 */
export default function AppNav() {
  const { t } = useLanguage();
  const location = useLocation();
  const path = location.pathname;

  const homeActive = path === '/' || path === '';
  const calendarActive = path === '/calendar' || path.startsWith('/calendar/');
  const matchesActive = path === '/matches' || path.startsWith('/match/');
  const oppositionActive =
    path === '/opposition' || path.startsWith('/opposition/');
  const setPiecesActive = path === '/set-pieces' || path.startsWith('/set-pieces/');
  const playersActive = path === '/players' || path.startsWith('/players/');
  const statsActive = path === '/stats' || path.startsWith('/stats/');
  const tableActive = path === '/table' || path.startsWith('/table/');
  const trainingActive =
    path === '/trainings' || path.startsWith('/training/');
  const physicalLoadActive =
    path === '/physical-load' || path.startsWith('/physical-load/');

  return (
    <nav className="app-nav" aria-label={t('navAria')}>
      <NavLink
        to="/"
        end
        className={() =>
          homeActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('navHome')}
      </NavLink>
      <NavLink
        to="/calendar"
        className={() =>
          calendarActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('calendar')}
      </NavLink>
      <NavLink
        to="/matches"
        className={() =>
          matchesActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('matches')}
      </NavLink>
      <NavLink
        to="/opposition"
        className={() =>
          oppositionActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('navOpposition')}
      </NavLink>
      <NavLink
        to="/set-pieces"
        className={() =>
          setPiecesActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('navSetPieces')}
      </NavLink>
      <NavLink
        to="/players"
        className={() =>
          playersActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('players')}
      </NavLink>
      <NavLink
        to="/table"
        className={() => (tableActive ? 'app-nav-link active' : 'app-nav-link')}
      >
        {t('navTable')}
      </NavLink>
      <NavLink
        to="/stats"
        className={() => (statsActive ? 'app-nav-link active' : 'app-nav-link')}
      >
        {t('navStats')}
      </NavLink>
      <NavLink
        to="/trainings"
        className={() =>
          trainingActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('navTraining')}
      </NavLink>
      <NavLink
        to="/physical-load"
        className={() =>
          physicalLoadActive ? 'app-nav-link active' : 'app-nav-link'
        }
      >
        {t('navPhysicalLoad')}
      </NavLink>
    </nav>
  );
}
