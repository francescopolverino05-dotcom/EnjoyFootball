import {
  squadDepthMatchCount,
  type OppositionScoutedFormation,
  type OppositionSquadDepth,
  type OppositionSquadPlayer,
} from '../types/opposition';
import { useLanguage } from '../i18n/LanguageContext';
import {
  localizePdfPosition,
  localizePosition,
  sortOppositionSquadByDepth,
} from '../i18n/positions';
import {
  localize,
  ui,
  type Locale,
} from '../i18n/translations';
import { openOppositionSquadPdf } from '../utils/oppositionSquadPdf';
import { formatDateOfBirth, squadHasDateOfBirth } from '../utils/dateOfBirth';
import { isPrimavera2TeamId } from '../data/opposition';
import type { MostSubRow } from '../utils/mostSubs';
import { activeSuspension } from '../utils/availability';
import { todayIsoDate } from '../data/opposition';
import { DiffidaTag, SuspensionTag } from './AvailabilityTags';

interface OppositionSquadTableProps {
  players: OppositionSquadPlayer[];
  /** Team display name used in the PDF title (e.g. Villarreal). */
  teamName: string;
  teamId?: string;
  /** When set, PDF also includes the squad-depth pitch. */
  depth?: OppositionSquadDepth;
  /** Most frequent substitutes (shown as a PDF section). */
  mostSubs?: MostSubRow[];
  /** Recent scouted formations (first 3 shown on page 1 of the PDF). */
  recentFormations?: OppositionScoutedFormation[];
}

function cell(value: string | number | null | undefined): string {
  if (value == null || value === '') return '—';
  return String(value);
}

function pdfLabelsFor(locale: Locale, teamName: string, depth?: OppositionSquadDepth) {
  const pitchTitle =
    locale === 'it' ? `Rosa ${teamName}` : `${teamName} Squad`;
  return {
    title: ui(locale, 'oppositionSquad'),
    depthTitle: ui(locale, 'oppositionSquadDepth').replace(
      '{n}',
      String(depth ? squadDepthMatchCount(depth) : 0),
    ),
    depthPitchTitle: pitchTitle,
    depthNote: depth?.note
      ? localize(depth.note, locale)
      : depth
        ? ui(locale, 'oppositionSquadDepthHint')
        : undefined,
    colNumber: ui(locale, 'oppositionSquadColNumber'),
    colPlayer: ui(locale, 'oppositionSquadColPlayer'),
    colRole: ui(locale, 'oppositionSquadColRole'),
    colHeight: ui(locale, 'oppositionSquadColHeight'),
    colFoot: ui(locale, 'oppositionSquadColFoot'),
    colDob: ui(locale, 'oppositionSquadColDob'),
    heightUnit: 'cm',
    generatedLabel: ui(locale, 'oppositionSquadPdfGenerated'),
    subsTitle: ui(locale, 'oppositionMostSubbedOn'),
    subsColPlayer: ui(locale, 'statsColPlayer'),
    subsColRole: ui(locale, 'oppositionUsualRole'),
    subsColApps: ui(locale, 'oppositionSubApps'),
  };
}

export default function OppositionSquadTable({
  players,
  teamName,
  teamId,
  depth,
  mostSubs,
  recentFormations,
}: OppositionSquadTableProps) {
  const { t, locale } = useLanguage();
  const hideShirtNumbers = Boolean(teamId && isPrimavera2TeamId(teamId));
  const showDob = squadHasDateOfBirth(players);
  const ordered = sortOppositionSquadByDepth(players);
  const today = todayIsoDate();

  const downloadPdf = (pdfLocale: Locale) => {
    openOppositionSquadPdf(
      teamName,
      players,
      pdfLabelsFor(pdfLocale, teamName, depth),
      {
        locale: pdfLocale,
        ...(depth && teamId ? { depth, teamId } : {}),
        mostSubs,
        recentFormations,
        hideShirtNumbers: Boolean(teamId && isPrimavera2TeamId(teamId)),
        positionShirtsOnDepth: Boolean(teamId && isPrimavera2TeamId(teamId)),
      }
    );
  };

  return (
    <div className="opposition-squad-table-wrap">
      <div className="opposition-squad-toolbar">
        <span className="opposition-squad-pdf-label">{t('oppositionSquadPdf')}</span>
        <div className="opposition-squad-pdf-langs" role="group" aria-label={t('oppositionSquadPdf')}>
          <button
            type="button"
            className="opposition-squad-pdf-btn"
            onClick={() => downloadPdf('en')}
          >
            {t('oppositionSquadPdfEn')}
          </button>
          <button
            type="button"
            className="opposition-squad-pdf-btn"
            onClick={() => downloadPdf('it')}
          >
            {t('oppositionSquadPdfIt')}
          </button>
        </div>
      </div>
      {players.length === 0 ? (
        <p className="home-empty">{t('oppositionSquadEmpty')}</p>
      ) : (
      <table className={`opposition-squad-table${hideShirtNumbers ? ' no-shirt-numbers' : ''}`}>
        <thead>
          <tr>
            {hideShirtNumbers ? null : (
              <th scope="col">{t('oppositionSquadColNumber')}</th>
            )}
            <th scope="col">{t('oppositionSquadColPlayer')}</th>
            <th scope="col">{t('oppositionSquadColRole')}</th>
            {showDob ? <th scope="col">{t('oppositionSquadColDob')}</th> : null}
            <th scope="col">{t('oppositionSquadColHeight')}</th>
            <th scope="col">{t('oppositionSquadColFoot')}</th>
          </tr>
        </thead>
        <tbody>
          {ordered.map((p) => (
            <tr key={`squad-${p.number ?? 'x'}-${p.name}`}>
              {hideShirtNumbers ? null : (
                <td className="opposition-squad-num">
                  {p.number != null ? p.number : '—'}
                </td>
              )}
              <td className="opposition-squad-name">
                {(() => {
                  const suspension = activeSuspension(p, today);
                  return (
                    <>
                      <span className={suspension ? 'squad-name-suspended' : undefined}>{p.name}</span>
                      {suspension ? <SuspensionTag suspension={suspension} /> : null}
                      {!suspension && p.diffida ? <DiffidaTag /> : null}
                    </>
                  );
                })()}
              </td>
              <td>
                {teamId === 'porto'
                  ? localizePdfPosition(p.position, locale)
                  : localizePosition(p.position, locale)}
              </td>
              {showDob ? (
                <td className="opposition-squad-meta">
                  {formatDateOfBirth(p.dateOfBirth) || '—'}
                </td>
              ) : null}
              <td className="opposition-squad-meta">
                {p.heightCm != null ? `${p.heightCm} cm` : '—'}
              </td>
              <td className="opposition-squad-meta">
                {cell(p.preferredFoot)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      )}
    </div>
  );
}
