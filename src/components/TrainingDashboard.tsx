import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type {
  TrainingGoalkeepersBlock,
  TrainingMediaBlock,
  TrainingSession,
} from '../types/training';
import { EMPTY_TRAINING_GOALKEEPERS } from '../types/training';
import type { AnalysisVideo, VideoClip } from '../types/match';
import { useLanguage } from '../i18n/LanguageContext';
import { getGaconSessionByTrainingSlug } from '../data/gaconLoad';
import { getRpeSessionByTrainingSlug } from '../data/rpeLoad';
import { getTqrSessionByTrainingSlug } from '../data/tqrLoad';
import { getAllMatches } from '../data/matches';
import MatchMedia from './MatchMedia';
import PhaseClipsPanel from './PhaseClipsPanel';
import PhysicalLoadPanel from './PhysicalLoadPanel';

type RoleView = 'team' | 'gk' | 'sp';

/** Rifinitura = labelled "Rifinitura" or the day before a scheduled match. */
function isRifinitura(session: TrainingSession): boolean {
  if (/rifinitura/i.test(JSON.stringify([session.title, session.focus]))) return true;
  const d = new Date(`${session.date}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return false;
  d.setUTCDate(d.getUTCDate() + 1);
  const next = d.toISOString().slice(0, 10);
  return getAllMatches().some((m) => m.date === next);
}

type TabId =
  | 'fullsession'
  | 'clips'
  | 'trainingdesign'
  | 'videoanalysis'
  | 'physicalload';

type TabLabelKey =
  | 'tabFullSession'
  | 'tabClips'
  | 'tabTrainingDesign'
  | 'tabVideoAnalysis'
  | 'tabPhysicalLoad';

/** Resolved media for the active Team / Goalkeepers mode */
type ContentSource = {
  video?: TrainingMediaBlock;
  clips: VideoClip[];
  analysisVideos: AnalysisVideo[];
  trainingDesign?: AnalysisVideo[] | null;
};

function resolveGkBlock(
  block: TrainingGoalkeepersBlock | undefined
): TrainingGoalkeepersBlock {
  return block ?? EMPTY_TRAINING_GOALKEEPERS;
}

function contentForRole(
  session: TrainingSession,
  role: RoleView
): ContentSource {
  if (role === 'gk') {
    const gk = resolveGkBlock(session.goalkeepers);
    return {
      video: gk.video,
      clips: gk.clips ?? [],
      analysisVideos: gk.analysisVideos ?? [],
      trainingDesign: gk.trainingDesign,
    };
  }
  return {
    video: session.video,
    clips: session.clips ?? [],
    analysisVideos: session.analysisVideos ?? [],
    trainingDesign: session.trainingDesign,
  };
}

export default function TrainingDashboard({
  session,
}: {
  session: TrainingSession;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rifinitura = isRifinitura(session);
  const viewParam = searchParams.get('view');
  const role: RoleView =
    viewParam === 'gk' ? 'gk' : viewParam === 'sp' && rifinitura ? 'sp' : 'team';
  const [activeTab, setActiveTab] = useState<TabId>('fullsession');
  const { t } = useLanguage();
  const rpeSession = getRpeSessionByTrainingSlug(session.slug);
  const tqrSession = getTqrSessionByTrainingSlug(session.slug);
  const gaconSession = getGaconSessionByTrainingSlug(session.slug);
  const hasPhysicalLoad =
    role === 'team' && Boolean(rpeSession || tqrSession || gaconSession);

  const content = contentForRole(session, role);
  const emptyKey = role === 'gk' ? 'noGkContent' : undefined;
  const hasSessionVideo = Boolean(
    (content.video?.parts ?? []).some((part) => part.videoFile?.trim()) ||
      content.video?.fullSession?.trim()
  );

  const setRole = (next: RoleView) => {
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev);
        if (next !== 'team') params.set('view', next);
        else params.delete('view');
        return params;
      },
      { replace: true }
    );
  };

  useEffect(() => {
    if (role !== 'team' && activeTab === 'physicalload') {
      setActiveTab('fullsession');
    }
  }, [role, activeTab]);

  const tabs: [TabId, TabLabelKey][] = [
    ...(hasSessionVideo
      ? ([['fullsession', 'tabFullSession']] as [TabId, TabLabelKey][])
      : []),
    ['clips', 'tabClips'],
    ['trainingdesign', 'tabTrainingDesign'],
    ['videoanalysis', 'tabVideoAnalysis'],
    ...(hasPhysicalLoad
      ? ([['physicalload', 'tabPhysicalLoad']] as [TabId, TabLabelKey][])
      : []),
  ];
  const visibleActive: TabId = tabs.some(([id]) => id === activeTab)
    ? activeTab
    : (tabs[0]?.[0] ?? 'clips');

  return (
    <>
      <div
        className="tabs-header training-role-tabs"
        role="tablist"
        aria-label={t('trainingViewAria')}
      >
        <button
          type="button"
          role="tab"
          aria-selected={role === 'team'}
          className={`tab-button ${role === 'team' ? 'active' : ''}`}
          onClick={() => setRole('team')}
        >
          {t('trainingViewTeam')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={role === 'gk'}
          className={`tab-button ${role === 'gk' ? 'active' : ''}`}
          onClick={() => setRole('gk')}
        >
          {t('trainingViewGoalkeepers')}
        </button>
        {rifinitura ? (
          <button
            type="button"
            role="tab"
            aria-selected={role === 'sp'}
            className={`tab-button ${role === 'sp' ? 'active' : ''}`}
            onClick={() => setRole('sp')}
          >
            {t('trainingViewSetPieces')}
          </button>
        ) : null}
      </div>

      {role === 'sp' ? (
        <SetPiecesPanel slug={session.slug} parts={session.setPieces?.parts ?? []} />
      ) : (
      <>

      <div
        className="tabs-header"
        role="tablist"
        aria-label={t('trainingContentAria')}
      >
        {tabs.map(([id, labelKey]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={visibleActive === id}
            className={`tab-button ${visibleActive === id ? 'active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            {t(labelKey)}
          </button>
        ))}
      </div>

      {hasSessionVideo ? (
      <div className={`tab-content ${visibleActive === 'fullsession' ? 'active' : ''}`}>
        <FullSessionPanel
          slug={session.slug}
          video={content.video}
        />
      </div>
      ) : null}
      <div className={`tab-content ${visibleActive === 'clips' ? 'active' : ''}`}>
        <PhaseClipsPanel
          slug={session.slug}
          clips={content.clips}
          library="trainings"
          includeOtherSection
          emptyMessage={t(emptyKey ?? 'noTrainingClips').replace(
            /\{slug\}/g,
            session.slug
          )}
        />
      </div>
      <div
        className={`tab-content ${visibleActive === 'trainingdesign' ? 'active' : ''}`}
      >
        <TrainingDesignPanel
          slug={session.slug}
          trainingDesign={content.trainingDesign}
          analysisVideos={content.analysisVideos}
          emptyKey={emptyKey ?? 'noTrainingDesign'}
        />
      </div>
      <div
        className={`tab-content ${visibleActive === 'videoanalysis' ? 'active' : ''}`}
      >
        <TrainingAnalysisPanel
          slug={session.slug}
          analysisVideos={content.analysisVideos}
          emptyKey={emptyKey ?? 'noTrainingAnalysis'}
        />
      </div>
      {hasPhysicalLoad ? (
        <div
          className={`tab-content ${visibleActive === 'physicalload' ? 'active' : ''}`}
        >
          <PhysicalLoadPanel
            session={rpeSession ?? null}
            tqrSession={tqrSession ?? null}
            gaconSession={gaconSession ?? null}
          />
        </div>
      ) : null}
      </>
      )}
    </>
  );
}

function SetPiecesPanel({ slug, parts }: { slug: string; parts: AnalysisVideo[] }) {
  const { t, L } = useLanguage();
  if (parts.length === 0) return null;
  return (
    <div className="video-section">
      <div className="analysis-grid">
        {parts.map((item) => (
          <article className="analysis-card" key={item.id}>
            <MatchMedia
              library="trainings"
              slug={slug}
              src={item.videoFile || ''}
              kind={null}
              unsupportedLabel={t('videoUnsupported')}
              playLabel={t('playVideo')}
              title={L(item.title)}
              autoload
            />
            <div className="clip-card-body">
              <div className="clip-card-title">{L(item.title)}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function FullSessionPanel({
  slug,
  video,
}: {
  slug: string;
  video?: TrainingMediaBlock;
}) {
  const { t, L } = useLanguage();
  const parts = video?.parts ?? [];
  const src = video?.fullSession ?? null;

  const playableParts = parts.filter((item) => item.videoFile?.trim());

  if (playableParts.length > 0) {
    return (
      <div className="video-section">
        <div className="section-title">{t('fullSessionVideo')}</div>
        <div className="analysis-grid">
          {playableParts.map((item) => {
            const src = item.videoFile || '';
            const remote = /^https?:\/\//i.test(src);
            // Local session parts live under analysis/ (paths often omit the prefix).
            const kind =
              remote || /^(analysis|clips|video)\//i.test(src) ? null : 'analysis';
            return (
              <article className="analysis-card" key={item.id}>
                <MatchMedia
                  library="trainings"
                  slug={slug}
                  src={src}
                  kind={kind}
                  unsupportedLabel={t('videoUnsupported')}
                  playLabel={t('playVideo')}
                  title={L(item.title)}
                  autoload
                />
                <div className="clip-card-body">
                  <div className="clip-card-title">{L(item.title)}</div>
                  {item.description ? (
                    <div className="clip-card-desc">{L(item.description)}</div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="video-section">
      <div className="section-title">{t('fullSessionVideo')}</div>
      {src ? (
        <MatchMedia
          library="trainings"
          slug={slug}
          src={src}
          kind={null}
          unsupportedLabel={t('videoUnsupported')}
          playLabel={t('playVideo')}
          fullHeight
          autoload
          title={t('fullSessionVideo')}
        />
      ) : null}
    </div>
  );
}

function DocMediaGrid({
  slug,
  items,
  hintKey: _hintKey,
  emptyKey,
}: {
  slug: string;
  items: AnalysisVideo[];
  hintKey: 'videoAnalysisHint' | 'trainingDesignHint';
  emptyKey: 'noTrainingAnalysis' | 'noTrainingDesign' | 'noGkContent';
}) {
  const { t, L } = useLanguage();

  if (items.length === 0) {
    return (
      <div className="empty-clips">
        {t(emptyKey).replace(/\{slug\}/g, slug)}
      </div>
    );
  }

  return (
    <div className="video-section">
      <div className="analysis-grid">
        {items.map((item: AnalysisVideo) => (
          <article className="analysis-card" key={item.id}>
            <MatchMedia
              library="trainings"
              slug={slug}
              src={item.videoFile}
              kind="analysis"
              unsupportedLabel={t('videoUnsupported')}
              playLabel={t('playVideo')}
              openPdfLabel={t('openPdf')}
              downloadPdfLabel={t('downloadPdf')}
              openReportLabel={t('openReport')}
              openDocLabel={t('openDoc')}
              title={L(item.title)}
              autoload
            />
            <div className="clip-card-body">
              <div className="clip-card-title">{L(item.title)}</div>
              <div className="clip-card-desc">{L(item.description)}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function isSessionPlanDoc(item: AnalysisVideo): boolean {
  if ((item.tags || []).includes('session-plan')) return true;
  const src = item.videoFile || '';
  return /session[_-]?plan/i.test(item.id) || /Session_Plan/i.test(src);
}

function TrainingDesignPanel({
  slug,
  trainingDesign,
  analysisVideos,
  emptyKey,
}: {
  slug: string;
  trainingDesign?: AnalysisVideo[] | null;
  analysisVideos: AnalysisVideo[];
  emptyKey: 'noTrainingDesign' | 'noGkContent';
}) {
  // Prefer explicit trainingDesign; fall back to tagged session plans still in analysisVideos.
  const fromField = trainingDesign ?? [];
  const fromAnalysis = analysisVideos.filter(isSessionPlanDoc);
  const items = fromField.length > 0 ? fromField : fromAnalysis;

  return (
    <DocMediaGrid
      slug={slug}
      items={items}
      hintKey="trainingDesignHint"
      emptyKey={emptyKey}
    />
  );
}

function TrainingAnalysisPanel({
  slug,
  analysisVideos,
  emptyKey,
}: {
  slug: string;
  analysisVideos: AnalysisVideo[];
  emptyKey: 'noTrainingAnalysis' | 'noGkContent';
}) {
  // Analyst videos + remaining docs (Vimeo analysis, md/docx). Session-plan PDFs → Training Design.
  const videos = analysisVideos.filter((item) => !isSessionPlanDoc(item));

  return (
    <DocMediaGrid
      slug={slug}
      items={videos}
      hintKey="videoAnalysisHint"
      emptyKey={emptyKey}
    />
  );
}
