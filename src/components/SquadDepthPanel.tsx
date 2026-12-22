import { useLanguage } from '../i18n/LanguageContext';
import {
  squadDepthMatchCount,
  type OppositionSquadDepth,
  type OppositionSquadPlayer,
} from '../types/opposition';
import { withGoalkeeperInSystem } from '../utils/formationSystem';
import { shirtNumberForPrimavera2Role } from '../utils/primavera2Shirts';
import { birthYearForDepthName, squadPlayerForDepthName } from '../utils/squadBirthYear';
import { activeSuspension } from '../utils/availability';
import { todayIsoDate } from '../data/opposition';
import { DiffidaTag, SuspensionTag } from './AvailabilityTags';
import { kitColorsFor, pitchKitStyle, type KitSide } from '../data/teamKits';

interface SquadDepthPanelProps {
  depth: OppositionSquadDepth;
  teamId: string;
  /** Shown as “{team} Squad” on the pitch card. */
  teamName: string;
  /** Used to look up each depth name’s birth year. */
  squad?: OppositionSquadPlayer[];
  /** Primavera 2: show Francesco's position-map number on the slot token. */
  showPositionShirts?: boolean;
  /** Depth charts use the club Home kit as the iconic identity. */
  kitSide?: KitSide;
}

export default function SquadDepthPanel({
  depth,
  teamId,
  teamName,
  squad = [],
  showPositionShirts = false,
  kitSide = 'home',
}: SquadDepthPanelProps) {
  const { t, L, locale } = useLanguage();
  const today = todayIsoDate();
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
          {depth.slots.map((slot) => {
            const primaryRow = slot.players[0]
              ? squadPlayerForDepthName(slot.players[0].name, squad)
              : undefined;
            const primaryOut = Boolean(activeSuspension(primaryRow, today));
            return (
            <div
              key={slot.role}
              className={`squad-depth-slot ${slot.role === 'GK' ? 'is-gk' : ''}`}
              style={{ top: slot.top, left: slot.left }}
            >
              <div
                className={`pitch-player ${slot.role === 'GK' ? 'gk' : teamId}${primaryOut ? ' is-suspended' : ''}`}
                title={slot.role}
                style={pitchKitStyle(kitColorsFor(teamId, kitSide, slot.role === 'GK'))}
              >
                {showPositionShirts
                  ? (slot.shirt ?? shirtNumberForPrimavera2Role(slot.role, depth.system, teamId) ?? '')
                  : ''}
              </div>
              <div className="squad-depth-stack">
                {slot.players.map((p, index) => {
                  const birthYear = birthYearForDepthName(p.name, squad);
                  const row = squadPlayerForDepthName(p.name, squad);
                  const suspension = activeSuspension(row, today);
                  return (
                    <div
                      key={`${slot.role}-${p.name}`}
                      className={`squad-depth-stack-item${suspension ? ' is-suspended' : ''}`}
                    >
                      <div
                        className={`squad-depth-stack-name ${index === 0 ? 'primary' : ''}`}
                      >
                        <span className="squad-depth-stack-label">{p.name}</span>
                        {birthYear != null ? (
                          <span className="squad-depth-birth-year">{birthYear}</span>
                        ) : null}
                        <span className="squad-depth-starts">{p.starts}</span>
                      </div>
                      {suspension ? <SuspensionTag suspension={suspension} /> : null}
                      {!suspension && row?.diffida ? <DiffidaTag /> : null}
                    </div>
                  );
                })}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
