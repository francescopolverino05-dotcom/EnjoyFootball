import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  getAllPlayers,
  PLAYER_POSITION_GROUP_ORDER,
  playerMatchesGroup,
  playerMatchesRole,
  type PlayerPositionGroup,
} from '../data/players';
import PlayersGroupedList from '../components/PlayersGroupedList';
import ReportHeader from '../components/ReportHeader';
import { localizePdfPosition } from '../i18n/positions';
import { useLanguage } from '../i18n/LanguageContext';
import type { UiKey } from '../i18n/translations';

const GROUP_TITLE_KEYS: Record<PlayerPositionGroup, UiKey> = {
  gk: 'playersGroupGk',
  defenders: 'playersGroupDefenders',
  midfielders: 'playersGroupMidfielders',
  wingers: 'playersGroupWingers',
  forwards: 'playersGroupForwards',
  tbd: 'playersGroupTbd',
};

const ROLE_FILTERS = ['CB', 'LB', 'RB', 'RWB', 'CDM', 'CM', 'CAM', 'LW', 'RW', 'ST'] as const;

function isGroup(value: string | null): value is PlayerPositionGroup {
  return Boolean(value && (PLAYER_POSITION_GROUP_ORDER as string[]).includes(value));
}

export default function PlayersPage() {
  const players = getAllPlayers();
  const { t, locale } = useLanguage();
  const [params, setParams] = useSearchParams();
  const groupParam = params.get('group');
  const roleParam = (params.get('role') ?? '').toUpperCase();
  const group = isGroup(groupParam) ? groupParam : null;
  const squadCounts = {
    primavera: players.filter((p) => p.squad === 'Primavera').length,
    u18: players.filter((p) => p.squad === 'U18').length,
    firstTeam: players.filter((p) => p.squad === 'Prima Squadra').length,
  };

  const visible = useMemo(() => {
    return players.filter((player) => {
      if (roleParam === 'ST') {
        return playerMatchesRole(player, 'ST') || playerMatchesRole(player, 'CF');
      }
      if (roleParam) return playerMatchesRole(player, roleParam);
      if (group && !playerMatchesGroup(player, group)) return false;
      return true;
    });
  }, [players, group, roleParam]);

  function setFilter(next: { group?: string; role?: string }) {
    const merged = new URLSearchParams();
    if (next.group) merged.set('group', next.group);
    if (next.role) merged.set('role', next.role);
    setParams(merged, { replace: true });
  }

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
          {t('players')} ({visible.length})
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
        <div className="players-role-filters" role="toolbar" aria-label={t('playersFilterAria')}>
          <button
            type="button"
            className={`players-role-filter ${!group && !roleParam ? 'active' : ''}`}
            onClick={() => setFilter({})}
          >
            {t('playersFilterAll')}
          </button>
          {PLAYER_POSITION_GROUP_ORDER.filter((id) => id !== 'tbd').map((id) => (
            <button
              key={id}
              type="button"
              className={`players-role-filter ${group === id && !roleParam ? 'active' : ''}`}
              onClick={() => setFilter({ group: id })}
            >
              {t(GROUP_TITLE_KEYS[id])}
            </button>
          ))}
          {ROLE_FILTERS.map((role) => (
            <button
              key={role}
              type="button"
              className={`players-role-filter ${roleParam === role ? 'active' : ''}`}
              onClick={() => setFilter({ role })}
            >
              {localizePdfPosition(role, locale)}
            </button>
          ))}
        </div>
        <PlayersGroupedList
          players={visible}
          includeSecondary={Boolean(group || roleParam)}
        />
      </section>
    </div>
  );
}
