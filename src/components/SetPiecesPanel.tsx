import SetPiecePitch, { SP_OUTCOME_COLOR } from '../components/SetPiecePitch';
import type { OppositionSetPieces, SpPanel, SpSection } from '../data/setPieces';
import { localizePreferredFoot } from '../i18n/positions';
import { useLanguage } from '../i18n/LanguageContext';
import {
  compactSource,
  keyFactChips,
  panelFactChips,
  sectionFactChips,
  type SpFactChip,
} from '../utils/setPieceFacts';

function FactChips({ chips }: { chips: SpFactChip[] }) {
  if (!chips.length) return null;
  return (
    <div className="sp-fact-chips">
      {chips.map((chip) => (
        <span key={chip.key} className="sp-fact-chip">
          {chip.label ? <b>{chip.label}:</b> : null} {chip.value}
        </span>
      ))}
    </div>
  );
}

function Panel({
  title,
  panel,
}: {
  title: string;
  panel?: SpPanel;
}) {
  const { t, locale } = useLanguage();
  const chips = panelFactChips(panel, locale, {
    taker: t('spFactTaker'),
    foot: t('spFactFoot'),
    zone: t('spFactZone'),
    delivery: t('spFactDelivery'),
    outcome: t('spFactOutcome'),
  });
  return (
    <div className="sp-panel-card">
      <h4 className="sp-panel-title">{title}</h4>
      <SetPiecePitch panel={panel} label={title} />
      <FactChips chips={chips} />
    </div>
  );
}

function Legend({ data }: { data?: SpSection }) {
  const { t } = useLanguage();
  const arrows = [data?.left, data?.right, data?.centre].flatMap((p) => p?.arrows ?? []);
  const hasHeader = arrows.some((a) => a.headerWon);
  if (!arrows.some((a) => a.outcome || a.swing) && !hasHeader) return null;
  const items: [string, string, string][] = [
    ['goal', SP_OUTCOME_COLOR.goal, t('spLegendGoal')],
    ['woodwork', SP_OUTCOME_COLOR.woodwork, t('spLegendWoodwork')],
    ['save', SP_OUTCOME_COLOR.save, t('spLegendSave')],
    ['cleared', SP_OUTCOME_COLOR.cleared, t('spLegendCleared')],
    ['offTarget', SP_OUTCOME_COLOR.offTarget, t('spLegendOff')],
    ['short', '#38BDF8', t('spLegendShort')],
  ].filter(([k]) =>
    k === 'short' ? arrows.some((a) => a.swing === 'short') : arrows.some((a) => a.outcome === k)
  ) as [string, string, string][];
  return (
    <div className="sp-legend">
      <span className="sp-legend-label">{t('spLegend')}</span>
      {items.map(([k, c, label]) => (
        <span key={k} className="sp-legend-item">
          <span
            className="sp-legend-swatch"
            style={{ borderTop: `3px ${k === 'short' ? 'dashed' : 'solid'} ${c}` }}
          />
          {label}
        </span>
      ))}
      {arrows.some((a) => a.headerWon === 'confirmed') && (
        <span className="sp-legend-item">
          <span className="sp-legend-header is-confirmed" />
          {t('spLegendHeaderConfirmed')}
        </span>
      )}
      {arrows.some((a) => a.headerWon === 'possible') && (
        <span className="sp-legend-item">
          <span className="sp-legend-header is-possible" />
          {t('spLegendHeaderPossible')}
        </span>
      )}
    </div>
  );
}

function Section({ kind, data }: { kind: 'corners' | 'freeKicks'; data?: SpSection }) {
  const { t, L, locale } = useLanguage();
  const corners = kind === 'corners';
  const title = t(corners ? 'spCorners' : 'spFreeKicks');
  const showCentre = !!data?.takers?.some((tk) => tk.fromCentre != null);
  const takerChips = sectionFactChips(data, locale, {
    taker: t('spFactTaker'),
    foot: t('spFactFoot'),
    zone: t('spFactZone'),
    delivery: t('spFactDelivery'),
    outcome: t('spFactOutcome'),
  });
  return (
    <section className="sp-section">
      <div className="section-title">{title}</div>
      <FactChips chips={takerChips} />
      <div className="sp-panel-grid">
        <Panel title={t(corners ? 'spLeftCorners' : 'spLeftFreeKicks')} panel={data?.left} />
        <Panel title={t(corners ? 'spRightCorners' : 'spRightFreeKicks')} panel={data?.right} />
        {data?.centre && <Panel title={t('spCentreFreeKicks')} panel={data.centre} />}
      </div>
      <Legend data={data} />
      <div className="sp-takers-wrap">
        <table className="sp-takers-table">
          <thead>
            <tr>
              <th>{t(corners ? 'spCornersTakers' : 'spFreeKicksTakers')}</th>
              <th>{t('spFoot')}</th>
              <th>{title}</th>
              <th>{t('spFromLeft')}</th>
              <th>{t('spFromRight')}</th>
              {showCentre && <th>{t('spFromCentre')}</th>}
            </tr>
          </thead>
          <tbody>
            {data?.takers?.length ? (
              data.takers.map((tk, i) => (
                <tr key={i}>
                  <td>{L(tk.player)}</td>
                  <td>{localizePreferredFoot(L(tk.foot), locale)}</td>
                  <td>{tk.total}</td>
                  <td>{tk.fromLeft}</td>
                  <td>{tk.fromRight}</td>
                  {showCentre && <td>{tk.fromCentre ?? 0}</td>}
                </tr>
              ))
            ) : (
              <tr>
                <td className="sp-empty" colSpan={showCentre ? 6 : 5}>
                  {t('spNotFilled')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function SetPiecesPanel({
  data,
  hideMissingSections = false,
}: {
  data?: OppositionSetPieces;
  hideMissingSections?: boolean;
}) {
  const { t, locale } = useLanguage();
  const showCorners = !hideMissingSections || Boolean(data?.corners);
  const showFreeKicks = !hideMissingSections || Boolean(data?.freeKicks);
  const source = compactSource(data?.source, locale);
  const keyChips = keyFactChips(data?.keyNotes, locale, {
    zone: t('spFactZone'),
    delivery: t('spFactDelivery'),
    outcome: t('spFactOutcome'),
  });
  return (
    <div className="set-pieces-panel">
      {source ? <p className="video-hint">{source}</p> : null}
      {keyChips.length ? (
        <section className="sp-key-facts">
          <FactChips chips={keyChips} />
        </section>
      ) : null}
      {showCorners ? <Section kind="corners" data={data?.corners} /> : null}
      {showFreeKicks ? <Section kind="freeKicks" data={data?.freeKicks} /> : null}
    </div>
  );
}
