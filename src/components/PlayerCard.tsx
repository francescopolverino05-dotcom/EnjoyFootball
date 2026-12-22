import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { localizePdfPosition } from '../i18n/positions';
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

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
  const { t, locale } = useLanguage();
  const photo = playerPhotoUrl(player.photoPath);
  const squadClass = playerSquadClass(player.squad);
  const label = squadLabel(player.squad, t);
  const positionLabel = localizePdfPosition(player.positionShort, locale);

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
          <div className="player-card-position notranslate" translate="no">
            {positionLabel}
          </div>
        </div>
      </div>
      <div className="match-card-meta">
        <span className={`squad-badge ${squadClass}`}>{label}</span>
      </div>
    </Link>
  );
}
