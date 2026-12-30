import { computeMostSubs, withSquadRoles } from '../utils/mostSubs';
import { localizePdfPosition } from '../i18n/positions';
import { activeSuspension, suspensionTooltip } from '../utils/availability';
import { parseSubs } from '../utils/parseSubs';
import { applyPrimavera2PitchNumbers } from '../utils/primavera2Shirts';
import DisciplinePanel from '../components/DisciplinePanel';
import SetPiecesPanel from '../components/SetPiecesPanel';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PhaseClipsPanel from '../components/PhaseClipsPanel';
import FirstLegReference from '../components/FirstLegReference';
import Formations from '../components/Formations';
import GkStrikerScout from '../components/GkStrikerScout';
import MatchMedia from '../components/MatchMedia';
import ReportHeader from '../components/ReportHeader';
import OppositionSquadTable from '../components/OppositionSquadTable';
import SquadDepthPanel from '../components/SquadDepthPanel';
import { getMatchBySlug, getPreviousMeeting } from '../data/matches';
import { teamCrestUrl } from '../data/teamLogos';
import {
  getFixturePack,
  getOpponentBySlug,
  getOurFixturesVsOpponent,
  isNapoliHomeVsOpponent,
  isPrimavera2TeamId,
  oppositionClipSectionLabel,
  formationSystemsFor,
  placeholderPlayersForSystem,
  referenceMatchSlotLimit,
  todayIsoDate,
} from '../data/opposition';
import { MATCH_COMPETITION_LABELS } from '../data/matchCompetitions';
import { OPPOSITION_MAX_REFERENCE_MATCHES } from '../types/opposition';
import {
  OPPOSITION_CLIP_GROUP_IDS,
  OPPOSITION_CLIP_GROUP_LABEL_KEYS,
  OPPOSITION_CLIP_SECTION_ORDER,
  oppositionClipGroupFor,
  type OppositionClipGroupId,
} from '../i18n/oppositionClipSections';
import { useLanguage } from '../i18n/LanguageContext';
import type { Formation } from '../types/match';
import type { KitSide } from '../data/teamKits';
import { isProbableXiLabel } from '../data/teamKits';
import {
  kitSideForScoutedFormation,
  opponentKitSideForFixture,
} from '../utils/pitchKits';

type OpponentTab =
  | 'formation'
  | 'clips'
  | 'matches'
  | 'report'
  | 'gk'
  | 'setPieces';


/** True when the usual/most-likely XI is the same set of names as the newest scouted match. */
function samePlayerNameSet(
  a: { name: string }[],
  b: { name: string }[],
): boolean {
  const norm = (name: string) =>
    name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();
  const sa = new Set(a.map((p) => norm(p.name)));
  const sb = new Set(b.map((p) => norm(p.name)));
  if (sa.size === 0 || sa.size !== sb.size) return false;
  for (const name of sa) {
    if (!sb.has(name)) return false;
  }
  return true;
}

export default function OpponentPage() {
  const { slug } = useParams<{ slug: string }>();
  const opponent = slug ? getOpponentBySlug(slug) : undefined;
  const { t, L, formatDate, locale } = useLanguage();
  const tabFromQuery = typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('tab')
    : null;
  const [tab, setTab] = useState<OpponentTab>(
    tabFromQuery === 'setPieces' || tabFromQuery === 'gk' ? tabFromQuery : 'formation',
  );
  const [activeGroups, setActiveGroups] = useState<Set<OppositionClipGroupId>>(
    () => {
      // Open on the first group that has clips (many opponents only have set pieces).
      const available = new Set(
        (opponent?.clips ?? []).map((clip) => oppositionClipGroupFor(clip.section))
      );
      const first = OPPOSITION_CLIP_GROUP_IDS.find((id) => available.has(id));
      return new Set<OppositionClipGroupId>([first ?? 'attack']);
    }
  );
  const [gkStrikerId, setGkStrikerId] = useState<string | null>(null);
  const today = todayIsoDate();

  const ourFixtures = opponent ? getOurFixturesVsOpponent(opponent) : [];
  const defaultSlug = useMemo(() => {
    const upcoming = ourFixtures.find((m) => m.date >= today);
    return (upcoming ?? ourFixtures[0])?.slug ?? null;
  }, [ourFixtures, today]);
  const [fixtureSlug, setFixtureSlug] = useState<string | null>(null);
  const selectedSlug = fixtureSlug ?? defaultSlug;
  const selectedMatch = ourFixtures.find((m) => m.slug === selectedSlug) ?? null;

  if (!opponent) {
    return (
      <div className="app-shell">
        <Link to="/opposition" className="back-link">
          {t('backToOpposition')}
        </Link>
        <div className="report-page">
          <p>{t('opponentNotFound')}</p>
        </div>
      </div>
    );
  }

  const fixtureClipTabs = selectedSlug
    ? getMatchBySlug(selectedSlug)?.clipTabs
    : undefined;
  const pack = getFixturePack(opponent, selectedSlug);
  const refSlotLimit = referenceMatchSlotLimit(selectedMatch);
  const systems = formationSystemsFor(opponent);
  const scoutedPitches: Formation[] = (opponent.scoutedFormations ?? []).map((f) => ({
    teamId: `${opponent.id}-${f.id}`,
    label: f.label,
    system: f.system,
    players: isPrimavera2TeamId(opponent.id)
      ? applyPrimavera2PitchNumbers(f.players, f.system, opponent.id)
      : f.players,
    subs: (f.subs?.length
      ? f.subs.map((sub) => ({
          name: sub.playerIn,
          role: sub.role,
          minute: sub.minute,
        }))
      : parseSubs(typeof f.notes === 'string' ? f.notes : f.notes?.en, f.players, opponent.squad)),
  }));
  const unavailable = opponent.squad.flatMap((p) => {
    const s = activeSuspension(p, today);
    return s
      ? [{ name: p.name, matches: s.matches, through: s.through, tooltip: suspensionTooltip(s, locale) || undefined }]
      : [];
  });
  const prependMostLikely =
    scoutedPitches.length > 0 &&
    opponent.starters.length > 0 &&
    !samePlayerNameSet(opponent.starters, scoutedPitches[0].players);
  const formations: Formation[] =
    scoutedPitches.length > 0
      ? prependMostLikely
        ? [
            {
              teamId: `${opponent.id}-most-likely`,
              label: { en: 'Most likely XI', it: 'XI probabile' },
              system: opponent.formationSystem,
              players: isPrimavera2TeamId(opponent.id)
                ? applyPrimavera2PitchNumbers(opponent.starters, opponent.formationSystem, opponent.id)
                : opponent.starters,
              unavailable,
            },
            ...scoutedPitches,
          ]
        : scoutedPitches
      : systems.map((system, index) => {
          const useScoutedStarters =
            index === 0 && opponent.starters.length > 0;
          return {
            teamId: `${opponent.id}-${system}`,
            label: opponent.name,
            system,
            players: (() => {
              const raw = useScoutedStarters
                ? opponent.starters
                : placeholderPlayersForSystem(system, opponent.id);
              return isPrimavera2TeamId(opponent.id)
                ? applyPrimavera2PitchNumbers(raw, system, opponent.id)
                : raw;
            })(),
            ...(useScoutedStarters ? { unavailable } : {}),
          };
        });
  const opponentFixtureSide = opponentKitSideForFixture(
    selectedMatch ? isNapoliHomeVsOpponent(selectedMatch, opponent) : null
  );
  const kitSideByFormationId: Record<string, KitSide> = {};
  if (scoutedPitches.length > 0) {
    if (prependMostLikely) {
      kitSideByFormationId[`${opponent.id}-most-likely`] = opponentFixtureSide;
    }
    for (const scouted of opponent.scoutedFormations ?? []) {
      const formationId = `${opponent.id}-${scouted.id}`;
      const label =
        typeof scouted.label === 'string'
          ? scouted.label
          : `${scouted.label.en} ${scouted.label.it}`;
      const notes =
        typeof scouted.notes === 'string'
          ? scouted.notes
          : `${scouted.notes?.en ?? ''} ${scouted.notes?.it ?? ''}`;
      kitSideByFormationId[formationId] = isProbableXiLabel(label)
        ? opponentFixtureSide
        : kitSideForScoutedFormation(opponent.id, label, notes);
    }
  } else {
    for (const formation of formations) {
      kitSideByFormationId[formation.teamId] = opponentFixtureSide;
    }
  }
  const firstLeg = selectedMatch ? getPreviousMeeting(selectedMatch) : undefined;
  const reserveFourth =
    Boolean(firstLeg) && refSlotLimit >= OPPOSITION_MAX_REFERENCE_MATCHES;
  const refCap = refSlotLimit - (reserveFourth ? 1 : 0);
  // Show every stored reference tape; the slot cap only fills empty placeholders,
  // it must not hide later matches (e.g. City's Leipzig / Port Vale on a 3-slot UYL cap).
  const refs = pack.referenceMatches;
  const emptySlots = Math.max(0, refCap - refs.length);
  const reports = pack.reportItems;
  const writtenReports = pack.writtenReports ?? [];
  const gkStrikers = opponent.gkStrikers ?? [];
  const selectedGkStriker =
    gkStrikers.find((s) => s.id === gkStrikerId) ?? gkStrikers[0] ?? null;
  const activeTab: OpponentTab =
    tab === 'gk' && gkStrikers.length === 0 ? 'formation' : tab;
  const clipsBySection = OPPOSITION_CLIP_SECTION_ORDER.filter((id) =>
    activeGroups.has(oppositionClipGroupFor(id))
  ).map((id) => ({
    id,
    clips: opponent.clips.filter((c) => c.section === id),
  }));

  // Porto: "usual role" is each player's own specific squad position (full Italian terms on IT).
  const usesSpecificPositions = opponent.id === 'porto';
  const mostSubsRaw = opponent.mostSubAppearances ?? computeMostSubs(formations);
  const mostSubs = usesSpecificPositions
    ? withSquadRoles(mostSubsRaw, opponent.squad)
    : mostSubsRaw;

  const tabs: [
    OpponentTab,
    | 'tabOppositionFormation'
    | 'tabOppositionClips'
    | 'tabOppositionMatches'
    | 'tabOppositionReport'
    | 'tabOppositionGk'
    | 'tabOppositionSetPieces',
  ][] = [
    ['formation', 'tabOppositionFormation'],
    ['clips', 'tabOppositionClips'],
    ['matches', 'tabOppositionMatches'],
    ['report', 'tabOppositionReport'],
    ...(gkStrikers.length > 0
      ? ([['gk', 'tabOppositionGk']] as [
          OpponentTab,
          'tabOppositionGk',
        ][])
      : []),
    ['setPieces', 'tabOppositionSetPieces'],
  ];

  function toggleClipGroup(groupId: OppositionClipGroupId) {
    setActiveGroups((current) => {
      const next = new Set(current);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  }

  return (
    <div className="app-shell">
      <Link to="/opposition" className="back-link">
        {t('backToOpposition')}
      </Link>

      <div className="report-page">
        <ReportHeader
          pageTitle={t('oppositionPageTitle')}
          matchTitle={L(opponent.name)}
          matchDate={selectedMatch?.date ?? new Date().toISOString().slice(0, 10)}
          competition={
            selectedMatch
              ? L(MATCH_COMPETITION_LABELS[selectedMatch.competitionId])
              : t('opposition')
          }
        />

        <div className="opponent-hero">
          <img
            src={teamCrestUrl({ logo: opponent.logo }, 'onLight')}
            alt={L(opponent.name)}
            className="opponent-hero-crest"
          />
          <h2 className="opponent-hero-title notranslate" translate="no">
            {L(opponent.name)}
          </h2>
          <p className="opponent-hero-fixtures">{t('oppositionFixtureHint')}</p>
        </div>

        {ourFixtures.length > 0 ? (
          <div className="fixture-chip-row" role="tablist" aria-label={t('oppositionOurFixtures')}>
            {ourFixtures.map((match) => {
              const weHome = isNapoliHomeVsOpponent(match, opponent);
              const active = match.slug === selectedSlug;
              const isNext = match.slug === defaultSlug && match.date >= today;
              return (
                <button
                  key={match.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`fixture-chip ${active ? 'active' : ''}`}
                  onClick={() => setFixtureSlug(match.slug)}
                >
                  <span className="fixture-chip-date">{formatDate(match.date)}</span>
                  <span className="fixture-chip-meta">
                    {weHome ? t('oppositionHomeFull') : t('oppositionAwayFull')}
                    {' · '}
                    {L(MATCH_COMPETITION_LABELS[match.competitionId])}
                  </span>
                  {isNext ? (
                    <span className="fixture-chip-next">{t('oppositionNextBadge')}</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="home-empty">{t('oppositionNoOurFixtures')}</p>
        )}
        <DisciplinePanel opponent={opponent} compact />
      </div>

      <div className="report-page">
        <div className="tabs-header" role="tablist">
          {tabs.map(([id, labelKey]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={`tab-button ${activeTab === id ? 'active' : ''}`}
              onClick={() => setTab(id)}
            >
              {t(labelKey)}
            </button>
          ))}
        </div>

        {activeTab === 'formation' ? (
          <div className="tab-content active" role="tabpanel">
            {opponent.formationPending ? null : (
              <Formations
                formations={formations}
                kitSideByFormationId={kitSideByFormationId}
                defaultKitSide={opponentFixtureSide}
              />
            )}
            {opponent.recentMatches?.length ? (
              <>
                <div className="section-title">{t('oppositionRecentMatches')}</div>
                <table className="standings-table">
                  <tbody>
                    {opponent.recentMatches.map((m) => (
                      <tr key={m.id}>
                        <td>{m.date}</td>
                        <td className="standings-team">{L(m.label)}</td>
                        <td className="stats-value-cell">{m.score}</td>
                        <td>{L(m.notes)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : null}
            {opponent.squadDepth ? (
              <SquadDepthPanel
                depth={opponent.squadDepth}
                teamId={opponent.id}
                teamName={L(opponent.name)}
                squad={opponent.squad}
                showPositionShirts={isPrimavera2TeamId(opponent.id)}
              />
            ) : null}
            <div className="section-title">{t('oppositionMostSubbedOn')}</div>
            {mostSubs.length === 0 ? (
              <p className="home-empty">{t('oppositionSubsEmpty')}</p>
            ) : (
              <table className="standings-table most-subs-table">
                <thead>
                  <tr>
                    <th scope="col">{t('statsColPlayer')}</th>
                    <th scope="col">{t('oppositionUsualRole')}</th>
                    <th scope="col">{t('oppositionSubApps')}</th>
                  </tr>
                </thead>
                <tbody>
                  {mostSubs.map((r) => (
                    <tr key={r.name}>
                      <td className="standings-team">{r.name}</td>
                      <td>
                        {localizePdfPosition(r.role, locale)}
                      </td>
                      <td className="stats-value-cell">{r.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div className="section-title">{t('oppositionSquad')}</div>
            {opponent.squad.length === 0 && !opponent.squadDepth ? (
              <p className="home-empty">{t('oppositionSquadEmpty')}</p>
            ) : (
              <OppositionSquadTable
                players={opponent.squad}
                teamName={L(opponent.name)}
                teamId={opponent.id}
                depth={opponent.squadDepth}
                mostSubs={mostSubs}
                recentFormations={opponent.scoutedFormations}
              />
            )}
          </div>
        ) : null}

        {activeTab === 'clips' ? (
          <div className="tab-content active" role="tabpanel">
            {fixtureClipTabs && selectedSlug ? (
              <div className="match-clip-tabs">
                <PhaseClipsPanel
                  slug={selectedSlug}
                  clips={[]}
                  clipTabs={fixtureClipTabs}
                  library="matches"
                  emptyMessage=""
                />
              </div>
            ) : null}
            {fixtureClipTabs ? null : (<>

            <div
              className="opposition-clip-toggles"
              role="group"
              aria-label={t('oppositionClipFilterAria')}
            >
              {OPPOSITION_CLIP_GROUP_IDS.map((groupId) => {
                const on = activeGroups.has(groupId);
                return (
                  <button
                    key={groupId}
                    type="button"
                    aria-pressed={on}
                    className={`opposition-clip-toggle ${on ? 'active' : ''}`}
                    onClick={() => toggleClipGroup(groupId)}
                  >
                    {t(OPPOSITION_CLIP_GROUP_LABEL_KEYS[groupId])}
                  </button>
                );
              })}
            </div>

            {clipsBySection.every((section) => section.clips.length === 0) ? (
              <p className="home-empty">{t('oppositionClipFilterEmpty')}</p>
            ) : (
              clipsBySection
                .filter((section) => section.clips.length > 0)
                .map((section) => (
                <div className="opposition-clip-section" key={section.id}>
                  <div className="section-title">
                    {L(oppositionClipSectionLabel(section.id))}
                  </div>
                  {section.clips.length === 0 ? (
                    <p className="home-empty">{t('oppositionClipSectionEmpty')}</p>
                  ) : (
                    <div className="analysis-grid">
                      {section.clips.map((clip) => (
                        <article className="analysis-card" key={clip.id}>
                          <MatchMedia
                            slug={opponent.slug}
                            src={clip.videoFile}
                            kind="clips"
                            unsupportedLabel={t('videoUnsupported')}
                            playLabel={t('playVideo')}
                            title={L(clip.title)}
                          />
                          <div className="clip-card-body">
                            <div className="clip-card-title">{L(clip.title)}</div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
            </>)}
          </div>
        ) : null}

        {activeTab === 'gk' && gkStrikers.length > 0 ? (
          <div className="tab-content active gk-analysis-shell" role="tabpanel">
            <div className="section-title">{t('tabOppositionGk')}</div>
            <p className="video-hint">{t('oppositionGkAreaHint')}</p>
            <div
              className="gk-striker-picker"
              role="tablist"
              aria-label={t('oppositionGkStrikers')}
            >
              {gkStrikers.map((striker) => {
                const active = striker.id === selectedGkStriker?.id;
                return (
                  <button
                    key={striker.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`gk-striker-chip ${active ? 'active' : ''}`}
                    onClick={() => setGkStrikerId(striker.id)}
                  >
                    {striker.number != null ? `${striker.number} ` : ''}
                    {striker.name}
                  </button>
                );
              })}
            </div>
            {selectedGkStriker ? (
              <GkStrikerScout
                key={selectedGkStriker.id}
                striker={selectedGkStriker}
                mediaSlug={opponent.slug}
              />
            ) : null}
          </div>
        ) : null}

        {activeTab === 'matches' ? (
          <div className="tab-content active" role="tabpanel">
            <div className="match-grid">
              {refs.map((item) => (
                <article className="match-card" key={item.id}>
                  <div className="match-card-date">
                    {item.date ? formatDate(item.date) : t('oppositionRefMatch')}
                    {item.competition ? ` · ${L(item.competition)}` : ''}
                  </div>
                  <div className="match-card-title">{L(item.title)}</div>
                  {item.score ? (
                    <div className="match-card-score">{item.score}</div>
                  ) : null}
                  {item.videoFile ? (
                    <MatchMedia
                      slug={opponent.slug}
                      src={item.videoFile}
                      unsupportedLabel={t('videoUnsupported')}
                      playLabel={t('playVideo')}
                      title={L(item.title)}
                    />
                  ) : null}
                </article>
              ))}
              {Array.from({ length: emptySlots }, (_, i) => {
                const slot = refs.length + i + 1;
                return (
                  <article
                    className="match-card opponent-slot-card"
                    key={`slot-${i}`}
                  >
                    <div className="match-card-date">
                      {t('oppositionRefSlot').replace('{n}', String(slot))}
                    </div>
                    <div className="match-card-title">{t('oppositionRefEmpty')}</div>
                  </article>
                );
              })}
              {reserveFourth && firstLeg ? (
                <article className="match-card first-leg-slot-card" key={firstLeg.slug}>
                  <FirstLegReference match={firstLeg} variant="slot" />
                </article>
              ) : null}
            </div>
          </div>
        ) : null}

        {activeTab === 'setPieces' ? (
          <div className="tab-content active" role="tabpanel">
            <SetPiecesPanel data={opponent.setPieces} />
          </div>
        ) : null}

        {activeTab === 'report' ? (
          <div className="tab-content active" role="tabpanel">
            <div className="opposition-report-shell">
              <div className="section-title">{t('oppositionReportWritten')}</div>
              {writtenReports.length === 0 || !selectedSlug ? (
                <p className="home-empty">{t('oppositionReportWrittenEmpty')}</p>
              ) : (
                <div className="opposition-written-report">
                  {writtenReports.map((item) => (
                    <article className="analysis-card" key={item.id}>
                      <MatchMedia
                        slug={selectedSlug}
                        src={item.videoFile}
                        kind="analysis"
                        fullHeight
                        unsupportedLabel={t('videoUnsupported')}
                        playLabel={t('playVideo')}
                        openPdfLabel={t('openPdf')}
                        downloadPdfLabel={t('downloadPdf')}
                        title={L(item.title)}
                      />
                      <div className="clip-card-body">
                        <div className="clip-card-title">{L(item.title)}</div>
                        {item.description ? (
                          <div className="clip-card-desc">{L(item.description)}</div>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              )}
              <div className="section-title">{t('oppositionReportVideo')}</div>
              {reports.length === 0 ? (
                <p className="home-empty">{t('oppositionReportVideoEmpty')}</p>
              ) : (
                <div className="analysis-grid">
                  {reports.map((item) => (
                    <article className="analysis-card" key={item.id}>
                      <MatchMedia
                        slug={opponent.slug}
                        src={item.videoFile}
                        kind="analysis"
                        unsupportedLabel={t('videoUnsupported')}
                        playLabel={t('playVideo')}
                        title={L(item.title)}
                      />
                      <div className="clip-card-body">
                        <div className="clip-card-title">{L(item.title)}</div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
