import { useLanguage } from '../i18n/LanguageContext';
import { squadDepthMatchCount, type OppositionSquadDepth } from '../types/opposition';
import { withGoalkeeperInSystem } from '../utils/formationSystem';
import { shirtNumberForPrimavera2Role } from '../utils/primavera2Shirts';

interface SquadDepthPanelProps {
  depth: OppositionSquadDepth;
  teamId: string;
  /** Shown as “{team} Squad” on the pitch card. */
  teamName: string;
  /** Primavera 2: show Francesco's position-map number on the slot token. */
  showPositionShirts?: boolean;
}

export default function SquadDepthPanel({
  depth,
  teamId,
  teamName,
  showPositionShirts = false,
}: SquadDepthPanelProps) {
  const { t, L, locale } = useLanguage();
  const pitchTitle =
    locale === 'it' ? `Rosa ${teamName}` : `${teamName} Squad`;

  return (
    <div className="squad-depth-panel">
      <div className="section-title">{t('oppositionSquadDepth').replace('{n}', String(squadDepthMatchCount(depth)))}</div>
      <p className="video-hint">
        {depth.note ? L(depth.note) : null}
      </p>

      <div className="tactical-pitch-card squad-depth-pitch-card">
        <div className="pitch-header">
          {pitchTitle} ({withGoalkeeperInSystem(depth.system)})
        </div>
        <div className="pitch-canvas squad-depth-canvas">
          <div className="pitch-center-line" />
          <div className="pitch-center-circle" />
          <div className="pitch-penalty-area bottom" />
          <div className="pitch-penalty-area top" />
          {depth.slots.map((slot) => (
            <div
              key={slot.role}
              className={`squad-depth-slot ${slot.role === 'GK' ? 'is-gk' : ''}`}
              style={{ top: slot.top, left: slot.left }}
            >
              <div
                className={`pitch-player ${slot.role === 'GK' ? 'gk' : teamId}`}
                title={slot.role}
              >
                {showPositionShirts
                  ? (slot.shirt ?? shirtNumberForPrimavera2Role(slot.role, depth.system) ?? '')
                  : ''}
              </div>
              <div className="squad-depth-stack">
                {slot.players.map((p, index) => (
                  <div
                    key={`${slot.role}-${p.name}`}
                    className={`squad-depth-stack-name ${index === 0 ? 'primary' : ''}`}
                  >
                    <span className="squad-depth-stack-label">{p.name}</span>
                    <span className="squad-depth-starts">{p.starts}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
