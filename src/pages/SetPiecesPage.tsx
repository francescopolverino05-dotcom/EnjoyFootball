import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import MatchMedia from '../components/MatchMedia';
import ReportHeader from '../components/ReportHeader';
import SetPiecesPanel from '../components/SetPiecesPanel';
import {
  listNapoliSetPieceClips,
  listOpponentSetPiecePacks,
  setPieceClipLabel,
  type OpponentSetPiecePack,
  type SetPieceKind,
  type SetPieceSide,
} from '../data/setPieceLibrary';
import type { OppositionSetPieces } from '../data/setPieces';
import { useLanguage } from '../i18n/LanguageContext';

type TeamFilter = 'all' | 'napoli' | 'opponents';
type KindFilter = 'all' | SetPieceKind;
type SideFilter = 'all' | SetPieceSide;

export default function SetPiecesPage() {
  const { t, L, locale } = useLanguage();
  const [params, setParams] = useSearchParams();
  const team = (params.get('team') as TeamFilter) || 'all';
  const kind = (params.get('kind') as KindFilter) || 'all';
  const side = (params.get('side') as SideFilter) || 'all';
  const match = params.get('match') || '';
  const opponent = params.get('opponent') || '';

  const clips = useMemo(() => listNapoliSetPieceClips(), []);
  const packs = useMemo(() => listOpponentSetPiecePacks(), []);

  const matchOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const item of clips) {
      if (!seen.has(item.matchSlug)) seen.set(item.matchSlug, `${item.date} · ${item.matchLabel}`);
    }
    return [...seen.entries()];
  }, [clips]);

  const opponentOptions = useMemo(() => {
    const names = new Set<string>();
    for (const item of clips) names.add(item.opponent);
    for (const pack of packs) names.add(pack.name);
    return [...names].sort((a, b) => a.localeCompare(b, 'it'));
  }, [clips, packs]);

  const visibleClips = clips.filter((item) => {
    if (team === 'opponents') return false;
    if (kind !== 'all' && item.kind !== kind) return false;
    if (side !== 'all' && item.side !== side) return false;
    if (match && item.matchSlug !== match) return false;
    if (opponent && item.opponent !== opponent) return false;
    return true;
  });

  const visiblePacks = packs.filter((pack) => {
    if (team === 'napoli') return false;
    if (side === 'defensive') return false;
    if (kind === 'corner' && !pack.data.corners) return false;
    if (kind === 'freeKick' && !pack.data.freeKicks) return false;
    if (opponent && pack.name !== opponent) return false;
    if (match) {
      const matchItem = clips.find((item) => item.matchSlug === match);
      if (matchItem && pack.name !== matchItem.opponent) return false;
    }
    return true;
  });

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params);
    for (const [key, value] of Object.entries(next)) {
      if (!value || value === 'all') merged.delete(key);
      else merged.set(key, value);
    }
    setParams(merged, { replace: true });
  }

  function opponentPackData(
    pack: OpponentSetPiecePack,
    kind: KindFilter
  ): OppositionSetPieces {
    if (kind === 'corner') return { ...pack.data, freeKicks: undefined };
    if (kind === 'freeKick') return { ...pack.data, corners: undefined };
    return pack.data;
  }

  return (
    <div className="app-shell">
      <Link to="/" className="back-link">
        {t('backToHome')}
      </Link>

      <div className="report-page">
        <ReportHeader
          pageTitle={t('setPiecesPageTitle')}
          matchTitle={t('setPiecesLibrary')}
          matchDate={new Date().toISOString().slice(0, 10)}
          competition={t('season')}
        />
      </div>

      <section className="home-section set-piece-filters" aria-label={t('setPiecesFilters')}>
        <label>
          {t('setPiecesFilterTeam')}
          <select value={team} onChange={(e) => update({ team: e.target.value })}>
            <option value="all">{t('setPiecesFilterAll')}</option>
            <option value="napoli">Napoli</option>
            <option value="opponents">{t('setPiecesFilterOpponents')}</option>
          </select>
        </label>
        <label>
          {t('setPiecesFilterType')}
          <select value={kind} onChange={(e) => update({ kind: e.target.value })}>
            <option value="all">{t('setPiecesFilterAll')}</option>
            <option value="corner">{locale === 'it' ? 'Angolo' : 'Corner'}</option>
            <option value="freeKick">{locale === 'it' ? 'Punizione' : 'Free kick'}</option>
          </select>
        </label>
        <label>
          {t('setPiecesFilterSide')}
          <select value={side} onChange={(e) => update({ side: e.target.value })}>
            <option value="all">{t('setPiecesFilterAll')}</option>
            <option value="offensive">{t('setPiecesOffensive')}</option>
            <option value="defensive">{t('setPiecesDefensive')}</option>
          </select>
        </label>
        <label>
          {t('setPiecesFilterMatch')}
          <select value={match} onChange={(e) => update({ match: e.target.value })}>
            <option value="">{t('setPiecesFilterAll')}</option>
            {matchOptions.map(([slug, label]) => (
              <option key={slug} value={slug}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('setPiecesFilterOpponent')}
          <select value={opponent} onChange={(e) => update({ opponent: e.target.value })}>
            <option value="">{t('setPiecesFilterAll')}</option>
            {opponentOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </section>

      {team !== 'opponents' ? (
        <section className="home-section">
          <div className="section-title">
            {t('setPiecesNapoliClips')} ({visibleClips.length})
          </div>
          {visibleClips.length === 0 ? (
            <p className="home-empty">{t('setPiecesEmpty')}</p>
          ) : (
            <div className="analysis-grid">
              {visibleClips.map((item) => {
                const original = L(item.clip.title);
                const label = setPieceClipLabel(item, locale, original);
                return (
                  <article className="analysis-card" key={item.id}>
                    <MatchMedia
                      library="matches"
                      slug={item.matchSlug}
                      src={item.clip.videoFile}
                      kind="clips"
                      unsupportedLabel={t('videoUnsupported')}
                      playLabel={t('playVideo')}
                      title={label}
                    />
                    <div className="clip-card-body">
                      <div className="clip-card-title">{label}</div>
                      <div className="clip-card-desc">
                        {item.matchLabel}
                        {item.side === 'offensive'
                          ? ` · ${t('setPiecesOffensive')}`
                          : item.side === 'defensive'
                            ? ` · ${t('setPiecesDefensive')}`
                            : ''}
                        {original !== label ? ` · ${original}` : ''}
                      </div>
                      <Link to={`/match/${item.matchSlug}`} className="player-tech-log-link">
                        {t('setPiecesOpenMatch')}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : null}

      {team !== 'napoli' ? (
        <section className="home-section">
          <div className="section-title">{t('setPiecesOpponentDiagrams')}</div>
          {side === 'defensive' || visiblePacks.length === 0 ? (
            <p className="home-empty">{t('setPiecesEmpty')}</p>
          ) : (
            visiblePacks.map((pack) => (
              <article className="set-piece-opponent-pack" key={pack.slug}>
                <div className="section-title">
                  <Link to={`/opposition/${pack.slug}`}>{pack.name}</Link>
                </div>
                <SetPiecesPanel
                  data={opponentPackData(pack, kind)}
                  hideMissingSections={kind !== 'all'}
                />
              </article>
            ))
          )}
        </section>
      ) : null}
    </div>
  );
}
