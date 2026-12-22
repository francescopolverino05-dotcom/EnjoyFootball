import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { localizePdfPosition } from '../i18n/positions';
import { getPlayerTechStats } from '../data/playerMatchStats';
import {
  playerInitials,
  playerPhotoUrl,
  playerSquadClass,
} from '../data/players';
import type { Player } from '../types/player';
import type { UiKey } from '../i18n/translations';

function squadLabel(
  squad: Player['squad'],
  t: (key: UiKey) => string
): string {
  if (squad == null) return t('playerValueTbd');
  if (squad === 'U18') return t('squadU18');
  if (squad === 'Primavera') return t('squadPrimavera');
  if (squad === 'Prima Squadra') return t('squadPrimaSquadra');
  if (squad === 'Trialist') return t('squadTrialist');
  return squad;
}

function minutesLabel(minutes: number, unknown: number, appearances: number): string {
  if (appearances === 0) return '0';
  if (unknown === appearances) return '–';
  return unknown > 0 ? `${minutes}*` : String(minutes);
}

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
  const { t, locale } = useLanguage();
  const photo = playerPhotoUrl(player.photoPath);
  const squadClass = playerSquadClass(player.squad);
  const label = squadLabel(player.squad, t);
  const positionLabel = localizePdfPosition(player.positionShort, locale);
  const secondary = (player.secondaryPositions ?? []).map((code) =>
    localizePdfPosition(code, locale)
  );
  const stats = getPlayerTechStats(player.slug);
  const cards = stats.total.yellowCards + stats.total.redCards;
  const gps = stats.gps;

  return (
    <Link to={`/players/${player.slug}`} className="match-card player-card">
      <div className="player-card-top">
        {photo ? (
          <img
            src={photo}
            alt={player.displayName}
            className="player-avatar"
            loading="lazy"
          />
        ) : (
          <div className="player-avatar player-avatar-initials" aria-hidden>
            {playerInitials(player.displayName)}
          </div>
        )}
        <div className="player-card-info">
          <div className="match-card-title notranslate" translate="no">
            {player.displayName}
          </div>
          <div className="player-role-pills">
            <span className="player-role-pill is-primary notranslate" translate="no">
              {positionLabel}
            </span>
            {secondary.map((role) => (
              <span
                key={role}
                className="player-role-pill is-secondary notranslate"
                translate="no"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
      <dl className="player-card-kpis">
        <div>
          <dt>{t('playerCardApps')}</dt>
          <dd>{stats.total.appearances}</dd>
        </div>
        <div>
          <dt>{t('playerCardMinutes')}</dt>
          <dd>
            {minutesLabel(
              stats.total.minutes,
              stats.total.minutesUnknown,
              stats.total.appearances
            )}
          </dd>
        </div>
        <div>
          <dt>{t('playerCardGoals')}</dt>
          <dd>{stats.total.goals}</dd>
        </div>
        <div>
          <dt>{t('playerCardCards')}</dt>
          <dd>{cards}</dd>
        </div>
        <div>
          <dt>{t('playerCardGps')}</dt>
          <dd>{gps ? `${gps.avgDistanceM} m` : '–'}</dd>
        </div>
      </dl>
      <div className="match-card-meta">
        <span className={`squad-badge ${squadClass}`}>{label}</span>
      </div>
    </Link>
  );
}
