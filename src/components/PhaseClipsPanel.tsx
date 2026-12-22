import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { MatchClipTabs, VideoClip } from '../types/match';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ANALYSIS_SECTION_ORDER,
  CLIP_LABELS,
  HIDDEN_CLIP_SECTIONS,
  MATCH_CLIP_GROUP_IDS,
  MATCH_CLIP_GROUP_LABEL_KEYS,
  MATCH_CLIP_OPTIONAL_SECTIONS,
  matchClipGroupFor,
  type ClipLabelId,
  type MatchClipGroupId,
} from '../i18n/clipLabels';
import MatchMedia from './MatchMedia';

function clipSortKey(clip: VideoClip): number {
  return clip.minute * 60 + (clip.second ?? 0);
}

type MediaLibrary = 'matches' | 'trainings';

/**
 * Clips library with Opposition-style phase toggles
 * (Attack / Defence / Transition / Set pieces).
 */
export default function PhaseClipsPanel({
  slug,
  clips,
  library = 'matches',
  emptyMessage,
  includeOtherSection = false,
  clipTabs,
  excludeSetPieces = false,
  setPieceLibraryHref,
}: {
  /** Per-match tab override (match.json `clipTabs`); replaces the phase tabs. */
  clipTabs?: MatchClipTabs;
  slug: string;
  clips: VideoClip[];
  library?: MediaLibrary;
  emptyMessage: string;
  /** Training often syncs uncategorized clips as `other`. */
  includeOtherSection?: boolean;
  /** Match pages send set-piece clips to the season library instead of this tab. */
  excludeSetPieces?: boolean;
  setPieceLibraryHref?: string;
}) {
  const { t, L } = useLanguage();
  const [activeGroups, setActiveGroups] = useState<Set<MatchClipGroupId>>(
    () =>
      new Set<MatchClipGroupId>(
        excludeSetPieces ? ['attack'] : ['attack', 'setPieces']
      )
  );

  const sectionOrder = useMemo(() => {
    const order = [...ANALYSIS_SECTION_ORDER];
    const progressIdx = order.indexOf('progress');
    const insertAt = progressIdx >= 0 ? progressIdx + 1 : order.length;
    for (const [i, id] of MATCH_CLIP_OPTIONAL_SECTIONS.entries()) {
      if (!order.includes(id)) order.splice(insertAt + i, 0, id);
    }
    if (includeOtherSection) order.push('other');
    return order;
  }, [includeOtherSection]);

  const clipsBySectionId = useMemo(() => {
    const map = new Map<ClipLabelId, VideoClip[]>();
    for (const clip of clips) {
      const key = (clip.section ?? clip.labels[0] ?? 'other') as ClipLabelId;
      if (!includeOtherSection && HIDDEN_CLIP_SECTIONS.has(key)) continue;
      if (key === 'other' && !includeOtherSection) continue;
      if (excludeSetPieces && matchClipGroupFor(key) === 'setPieces') continue;
      const list = map.get(key) ?? [];
      list.push(clip);
      map.set(key, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) => clipSortKey(a) - clipSortKey(b));
    }
    return map;
  }, [clips, includeOtherSection, excludeSetPieces]);

  const hasAnyClips = clipsBySectionId.size > 0;

  const sectionsToShow = useMemo(() => {
    return sectionOrder
      .filter((id) => {
        if (id === 'other') return includeOtherSection && activeGroups.has('attack');
        // Generic catch-all — only show when clips were tagged `set-piece`.
        if (
          (id === 'set-piece' ||
            MATCH_CLIP_OPTIONAL_SECTIONS.includes(id)) &&
          (clipsBySectionId.get(id)?.length ?? 0) === 0
        ) {
          return false;
        }
        if ((clipsBySectionId.get(id)?.length ?? 0) === 0) return false;
        return activeGroups.has(matchClipGroupFor(id));
      })
      .map((id) => ({
        id,
        clips: clipsBySectionId.get(id) ?? [],
      }));
  }, [sectionOrder, activeGroups, clipsBySectionId, includeOtherSection]);

  function toggleGroup(groupId: MatchClipGroupId) {
    setActiveGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  }

  if (clipTabs && clipTabs.tabs.length > 0 && !excludeSetPieces) {
    return <CustomClipTabs slug={slug} library={library} data={clipTabs} />;
  }

  const libraryLink = setPieceLibraryHref ? (
    <p className="video-hint set-piece-library-link">
      <Link to={setPieceLibraryHref}>{t('setPiecesOpenLibrary')}</Link>
    </p>
  ) : null;

  if (!hasAnyClips) {
    return (
      <div className="empty-clips">
        {libraryLink}
        {libraryLink ? null : emptyMessage}
      </div>
    );
  }

  const groupIds = excludeSetPieces
    ? MATCH_CLIP_GROUP_IDS.filter((id) => id !== 'setPieces')
    : MATCH_CLIP_GROUP_IDS;

  return (
    <div className="video-section">
      {libraryLink}

      <div
        className="opposition-clip-toggles"
        role="group"
        aria-label={t('oppositionClipFilterAria')}
      >
        {groupIds.map((groupId) => {
          const on = activeGroups.has(groupId);
          return (
            <button
              key={groupId}
              type="button"
              aria-pressed={on}
              className={`opposition-clip-toggle ${on ? 'active' : ''}`}
              onClick={() => toggleGroup(groupId)}
            >
              {t(MATCH_CLIP_GROUP_LABEL_KEYS[groupId])}
            </button>
          );
        })}
      </div>

      {sectionsToShow.length === 0 ? (
        <p className="home-empty">{t('oppositionClipFilterEmpty')}</p>
      ) : (
        sectionsToShow.map((section) => (
          <div className="opposition-clip-section" key={section.id}>
            <div className="section-title">
              {L(CLIP_LABELS[section.id] ?? { en: section.id, it: section.id })}
            </div>
            {section.clips.length === 0 ? (
              <p className="home-empty">{t('oppositionClipSectionEmpty')}</p>
            ) : (
              <div className="analysis-grid">
                {section.clips.map((clip) => (
                  <article className="analysis-card" key={clip.id}>
                    <MatchMedia
                      library={library}
                      slug={slug}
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
    </div>
  );
}

function CustomClipTabs({
  slug,
  library,
  data,
}: {
  slug: string;
  library: MediaLibrary;
  data: MatchClipTabs;
}) {
  const { t, L } = useLanguage();
  const [active, setActive] = useState(data.tabs[0].id);
  const tab = data.tabs.find((x) => x.id === active) ?? data.tabs[0];
  return (
    <div className="video-section clip-tabs-custom">
      <div className="opposition-clip-toggles" role="tablist">
        {data.tabs.map((x) => {
          const on = x.id === tab.id;
          const count = x.groups.reduce((n, g) => n + g.clips.length, 0);
          return (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={on}
              className={`opposition-clip-toggle ${on ? 'active' : ''}`}
              onClick={() => setActive(x.id)}
            >
              {L(x.label)} ({count})
            </button>
          );
        })}
      </div>
      {tab.groups
        .filter((g) => g.clips.length > 0)
        .map((g) => (
          <div className="opposition-clip-section" key={g.id}>
            <div className="section-title">
              {L(g.title)} ({g.clips.length})
            </div>
            <div className="analysis-grid">
              {g.clips.map((clip) => (
                <article className="analysis-card" key={clip.id}>
                  <MatchMedia
                    library={library}
                    slug={slug}
                    src={clip.videoFile}
                    kind="clips"
                    unsupportedLabel={t('videoUnsupported')}
                    playLabel={t('playVideo')}
                    title={L(clip.title)}
                  />
                  <div className="clip-card-body">
                    <div className="clip-card-title">
                      {L(clip.title)}
                      {clip.minute != null ? ` · ${clip.minute}'` : ''}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}
