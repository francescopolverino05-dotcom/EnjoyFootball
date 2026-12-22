import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  getAdjacentPlayerSlugs,
  getPlayerBySlug,
  playerInitials,
  playerPhotoUrl,
  playerSquadClass,
} from '../data/players';
import { localizePdfPosition } from '../i18n/positions';
import ReportHeader from '../components/ReportHeader';
import PlayerGaconHistogram from '../components/PlayerGaconHistogram';
import PlayerLoadTimeline from '../components/PlayerLoadTimeline';
import PlayerTqrHistogram from '../components/PlayerTqrHistogram';
import PlayerTechStats from '../components/PlayerTechStats';
import { useLanguage } from '../i18n/LanguageContext';

export default function PlayerPage() {
  const { slug } = useParams<{ slug: string }>();
  const player = slug ? getPlayerBySlug(slug) : undefined;
  const { t, L, locale } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    if (!player) return;
    const currentSlug = player.slug;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const target = e.target;
      if (target instanceof HTMLElement) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      const { prev, next } = getAdjacentPlayerSlugs(currentSlug);
      const dest = e.key === 'ArrowRight' ? next : prev;
      if (!dest || dest === currentSlug) return;
      e.preventDefault();
      navigate(`/players/${dest}`);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [player, navigate]);

  if (!player) {
    return (
      <div className="app-shell">
        <Link to="/players" className="back-link">
          {t('backToPlayers')}
        </Link>
        <div className="report-page">
          <p>{t('playerNotFound')}</p>
        </div>
      </div>
    );
  }

  const photo = playerPhotoUrl(player.photoPath);
  const tbd = t('playerValueTbd');
  const footLabel =
    player.foot == null
      ? tbd
      : player.foot === 'Left'
        ? t('footLeft')
        : player.foot === 'Right'
          ? t('footRight')
          : player.foot === 'Both'
            ? t('footBoth')
            : player.foot;
  const squadLabel =
    player.squad == null
      ? tbd
      : player.squad === 'U18'
        ? t('squadU18')
        : player.squad === 'Primavera'
          ? t('squadPrimavera')
          : player.squad === 'Prima Squadra'
            ? t('squadPrimaSquadra')
            : player.squad === 'Trialist'
              ? t('squadTrialist')
              : player.squad;
  const squadClass = playerSquadClass(player.squad);
  const positionLabel = localizePdfPosition(player.positionShort, locale);
  const secondaryLabels = (player.secondaryPositions ?? []).map((code) =>
    localizePdfPosition(code, locale)
  );

  return (
    <div className="app-shell">
      <Link to="/players" className="back-link">
        {t('backToPlayers')}
      </Link>

      <div className="report-page">
        <ReportHeader
          pageTitle={t('playerProfile')}
          matchTitle={player.displayName}
          matchDate={new Date().toISOString().slice(0, 10)}
          competition={t('season')}
        />

        <div className="player-profile">
          <div className="player-profile-portrait">
            {photo ? (
              <img
                src={photo}
                alt={player.displayName}
                className="player-portrait"
              />
            ) : (
              <div className="player-portrait player-portrait-initials" aria-hidden>
                {playerInitials(player.displayName)}
              </div>
            )}
          </div>

          <div className="player-profile-body">
            <h1 className="player-profile-name notranslate" translate="no">
              {player.displayName}
            </h1>
            <div className="player-profile-meta">
              <span
                className="player-profile-position notranslate"
                translate="no"
              >
                {positionLabel}
              </span>
              {secondaryLabels.map((role) => (
                <span
                  key={role}
                  className="player-role-pill is-secondary notranslate"
                  translate="no"
                >
                  {role}
                </span>
              ))}
              <span className={`squad-badge ${squadClass}`}>{squadLabel}</span>
            </div>
            {player.notes ? (
              <p className="player-profile-notes">{L(player.notes)}</p>
            ) : null}

            <dl className="player-stats-grid">
              <div className="player-stat">
                <dt>{t('playerBirthDate')}</dt>
                <dd>{player.birthDate ?? tbd}</dd>
              </div>
              <div className="player-stat">
                <dt>{t('playerAge')}</dt>
                <dd>{player.age ?? tbd}</dd>
              </div>
              <div className="player-stat">
                <dt>{t('playerFoot')}</dt>
                <dd>{footLabel}</dd>
              </div>
              <div className="player-stat">
                <dt>{t('playerHeight')}</dt>
                <dd>
                  {player.heightCm != null
                    ? `${player.heightCm} ${t('unitCm')}`
                    : tbd}
                </dd>
              </div>
              <div className="player-stat">
                <dt>{t('playerWeight')}</dt>
                <dd>
                  {player.weightKg != null
                    ? `${formatWeight(player.weightKg)} ${t('unitKg')}`
                    : tbd}
                </dd>
              </div>
              <div className="player-stat">
                <dt>{t('playerBmi')}</dt>
                <dd>
                  {player.bmi != null ? player.bmi.toFixed(1) : tbd}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <PlayerTechStats playerSlug={player.slug} />
        <p className="video-hint">
          <Link to={`/physical-load?view=player&player=${player.slug}`}>
            {t('physicalLoadOpenDashboard')}
          </Link>
        </p>
        <PlayerLoadTimeline playerSlug={player.slug} />
        <PlayerTqrHistogram playerSlug={player.slug} />
        <PlayerGaconHistogram playerSlug={player.slug} />
      </div>
    </div>
  );
}

function formatWeight(kg: number): string {
  return Number.isInteger(kg) ? String(kg) : kg.toFixed(1);
}
