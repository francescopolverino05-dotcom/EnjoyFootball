import type {
  OppositionScoutedFormation,
  OppositionSquadDepth,
  OppositionSquadPlayer,
} from '../types/opposition';
import {
  localizePdfPosition,
  localizePreferredFoot,
  sortOppositionSquadByDepth,
} from '../i18n/positions';
import { localize, type Locale } from '../i18n/translations';
import { withGoalkeeperInSystem } from './formationSystem';
import type { MostSubRow } from './mostSubs';
import { applyPrimavera2PitchNumbers, shirtNumberForPrimavera2Role } from './primavera2Shirts';
import { splitSquadListName } from './playerNameFormat';
import { kitColorsFor } from '../data/teamKits';
import { kitSideForScoutedFormation } from './pitchKits';
import { birthYearOfPlayer } from './squadBirthYear';
import blankPitch from '../assets/blank-pitch.png?inline';

/** Page-2 squad list name as "SURNAME, Given" (HTML); see splitSquadListName for the rules. */
function squadListNameHtml(name: string, squad: OppositionSquadPlayer[], teamId: string): string {
  const n = splitSquadListName(name, squad, teamId);
  const surname = `<span class="sn">${esc(n.surname.toLocaleUpperCase())}</span>`;
  const given = n.given ? `, ${esc(n.given)}` : '';
  const alias = n.alias ? ` <span class="alias">(${esc(n.alias)})</span>` : '';
  return `${surname}${given}${alias}`;
}

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export interface OppositionSquadPdfLabels {
  title: string;
  depthTitle: string;
  depthPitchTitle: string;
  depthNote?: string;
  colNumber: string;
  colPlayer: string;
  colRole: string;
  colHeight: string;
  colFoot: string;
  colDob?: string;
  heightUnit: string;
  generatedLabel: string;
  subsTitle?: string;
  subsColPlayer?: string;
  subsColRole?: string;
  subsColApps?: string;
}

function playerDotColor(
  teamId: string,
  side: 'home' | 'away' = 'home',
  isGk = false
): { fill: string; border: string; text: string } {
  const colors = kitColorsFor(teamId, side, isGk);
  return { fill: colors.fill, border: colors.border, text: colors.text };
}

/** Match depth short name (e.g. "Strand") to a squad shirt number. */
function shirtNumberForDepthName(
  shortName: string,
  squad: OppositionSquadPlayer[]
): number | null {
  const needle = shortName.trim().toLowerCase();
  if (!needle) return null;

  const scored = squad
    .map((p) => {
      const full = p.name.toLowerCase();
      const parts = full.split(/[\s-]+/).filter(Boolean);
      const last = parts[parts.length - 1] ?? '';
      let score = 0;
      if (last === needle) score = 3;
      else if (parts.some((part) => part === needle)) score = 2;
      else if (full.includes(needle)) score = 1;
      return { number: p.number ?? null, score };
    })
    .filter((x) => x.score > 0 && x.number != null)
    .sort((a, b) => b.score - a.score);

  return scored[0]?.number ?? null;
}

function formatDepthPlayerLabel(
  name: string,
  starts: number,
  number: number | null
): string {
  const prefix = number != null ? `${number}. ` : '';
  return `${prefix}${name} - ${starts}`;
}

function renderDepthSection(
  depth: OppositionSquadDepth,
  teamId: string,
  labels: OppositionSquadPdfLabels,
  squad: OppositionSquadPlayer[],
  positionShirtsOnDepth = false
): string {
  const colors = playerDotColor(teamId);
  const slots = depth.slots
    .map((slot) => {
      const isGk = slot.role === 'GK';
      const slotColors = playerDotColor(teamId, 'home', isGk);
      const slotNumber = positionShirtsOnDepth
        ? (slot.shirt ?? shirtNumberForPrimavera2Role(slot.role, depth.system, teamId))
        : null;
      const names = slot.players
        .map((p, index) => {
          const number = positionShirtsOnDepth
            ? null
            : shirtNumberForDepthName(p.name, squad);
          const label = formatDepthPlayerLabel(p.name, p.starts, number);
          return `<div class="depth-name ${index === 0 ? 'primary' : ''}">
              <span class="depth-label">${esc(label)}</span>
            </div>`;
        })
        .join('');
      const dotNum =
        positionShirtsOnDepth && slotNumber != null ? esc(String(slotNumber)) : '';
      return `<div class="depth-slot ${isGk ? 'is-gk' : ''}" style="top:${esc(slot.top)};left:${esc(slot.left)}">
        <div class="depth-dot" title="${esc(slot.role)}" style="background:${slotColors.fill};border-color:${slotColors.border};color:${slotColors.text}">${dotNum}</div>
        <div class="depth-stack">${names}</div>
      </div>`;
    })
    .join('\n');

  return `
  <section class="depth-section">
    <div class="pitch-card">
      <div class="pitch-header">${esc(labels.depthPitchTitle)} (${esc(withGoalkeeperInSystem(depth.system))})</div>
      <div class="pitch">
        <div class="pitch-center-line"></div>
        <div class="pitch-center-circle"></div>
        <div class="pitch-box top"></div>
        <div class="pitch-box bottom"></div>
        ${slots}
      </div>
    </div>
  </section>
  <style>
    .depth-dot {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: ${colors.fill};
      border: 2px solid ${colors.border};
      color: ${colors.text};
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8pt;
      font-weight: 700;
      line-height: 1;
    }
  </style>`;
}

/** Page-1 "most subbed on" table is capped at the top 12 (rows arrive sorted by appearances, then name). */
const PAGE1_SUBS_CAP = 12;

function renderSubsSection(
  allRows: MostSubRow[],
  labels: OppositionSquadPdfLabels,
  locale: Locale,
  cap?: number
): string {
  if (!allRows.length || !labels.subsTitle) return '';
  const rows = cap != null ? allRows.slice(0, cap) : allRows;
  const body = rows
    .map(
      (r) => `<tr>
        <td class="name">${esc(r.name)}</td>
        <td class="role">${esc(localizePdfPosition(r.role, locale))}</td>
        <td class="meta apps">${esc(String(r.count))}</td>
      </tr>`
    )
    .join('\n');
  return `
  <section class="subs-section${rows.length > 10 ? ' subs-many' : ''}">
    <h2>${esc(labels.subsTitle)}</h2>
    <table>
      <thead>
        <tr>
          <th>${esc(labels.subsColPlayer ?? labels.colPlayer)}</th>
          <th>${esc(labels.subsColRole ?? labels.colRole)}</th>
          <th class="apps">${esc(labels.subsColApps ?? '')}</th>
        </tr>
      </thead>
      <tbody>
        ${body}
      </tbody>
    </table>
  </section>`;
}

/**
 * Players with no squad position borrow their usual sub role (from "most subs"),
 * matched by the short name used in sub notes (e.g. "Ettorre" → Angelo Ettorre).
 * Ambiguous short names are skipped.
 */
function withSubRoleFallback(
  players: OppositionSquadPlayer[],
  mostSubs: MostSubRow[]
): OppositionSquadPlayer[] {
  const nameParts = (full: string) =>
    full.toLowerCase().split(/[\s-]+/).filter(Boolean);
  return players.map((p) => {
    if (p.position) return p;
    const parts = nameParts(p.name);
    const hit = mostSubs.find((s) => {
      if (!s.role) return false;
      const needle = s.name.trim().toLowerCase();
      if (!parts.includes(needle)) return false;
      const owners = players.filter((o) => nameParts(o.name).includes(needle));
      return owners.length === 1;
    });
    return hit?.role ? { ...p, position: hit.role } : p;
  });
}

export interface OppositionSquadPdfOptions {
  depth?: OppositionSquadDepth;
  teamId?: string;
  locale?: Locale;
  mostSubs?: MostSubRow[];
  /** Primavera 2: omit the shirt-number column on squad list tables. */
  hideShirtNumbers?: boolean;
  /** Primavera 2: number depth-pitch tokens by position map, not squad shirts. */
  positionShirtsOnDepth?: boolean;
  /** Recent scouted formations (first 3 populate the 3 right-hand vertical pitches on page 1). */
  recentFormations?: OppositionScoutedFormation[];
}

const MONTH_MAP: Record<string, string> = {
  jan: '01', gen: '01', feb: '02', mar: '03', apr: '04', may: '05', mag: '05',
  jun: '06', giu: '06', jul: '07', lug: '07', aug: '08', ago: '08',
  sep: '09', set: '09', oct: '10', ott: '10', nov: '11', dec: '12', dic: '12',
};

function extractShortDate(notes: OppositionScoutedFormation['notes'], locale: Locale): string | null {
  const text = notes ? localize(notes, locale) : '';
  if (!text) return null;
  const slash = text.match(/\b(\d{1,2})\/(\d{1,2})(?:\/\d{2,4})?\b/);
  if (slash) return `${slash[1].padStart(2, '0')}/${slash[2].padStart(2, '0')}`;
  const named = text.match(/\b(\d{1,2})\s+([A-Za-zÀ-ÿ]{3})[A-Za-zÀ-ÿ]*\s+20\d{2}\b/);
  if (named) {
    const mm = MONTH_MAP[named[2].toLowerCase()];
    if (mm) return `${named[1].padStart(2, '0')}/${mm}`;
  }
  return null;
}

function clampMiniLeft(left: string): string {
  const pct = parseFloat(left);
  if (!Number.isFinite(pct)) return left;
  const clamped = Math.max(14, Math.min(86, pct));
  return `${clamped}%`;
}

function renderMiniFormationCard(
  formation: OppositionScoutedFormation,
  teamId: string,
  locale: Locale,
  positionShirtsOnDepth: boolean
): string {
  const rawPlayers = positionShirtsOnDepth
    ? applyPrimavera2PitchNumbers(formation.players, formation.system, teamId)
    : formation.players;
  const placed = rawPlayers.filter((p) => !p.positionUnknown);
  if (placed.length === 0) return '';
  const scoutedLabel = `${localize(formation.label, 'en')} ${localize(formation.label, 'it')}`;
  const scoutedNotes =
    typeof formation.notes === 'string'
      ? formation.notes
      : `${formation.notes?.en ?? ''} ${formation.notes?.it ?? ''}`;
  const kitSide = kitSideForScoutedFormation(teamId, scoutedLabel, scoutedNotes);
  const colors = playerDotColor(teamId, kitSide);
  const gkColors = playerDotColor(teamId, kitSide, true);
  const label = localize(formation.label, locale);
  const dateStr = extractShortDate(formation.notes, locale);
  const sys = formation.system.trim() ? withGoalkeeperInSystem(formation.system) : '';
  const meta = [dateStr, sys].filter(Boolean).join(' · ');

  const tokens = placed
    .map((p) => {
      const topStyle = p.top ? `top:${esc(p.top)};` : p.bottom ? `bottom:${esc(p.bottom)};` : 'top:50%;';
      const leftStyle = `left:${esc(clampMiniLeft(p.left))};`;
      const num = p.number != null && p.number > 0 ? esc(String(p.number)) : '';
      const token = p.isGk ? gkColors : colors;
      const dotStyle = `background:${token.fill};border-color:${token.border};color:${token.text};`;
      return `<div class="mini-player${p.isGk ? ' is-gk' : ''}" style="${topStyle}${leftStyle}">
        <div class="mini-dot" style="${dotStyle}">${num}</div>
        <div class="mini-name">${esc(p.name)}</div>
      </div>`;
    })
    .join('');

  return `<div class="mini-form-card">
    <div class="mini-form-header">
      <span class="mini-form-title">${esc(label)}</span>
      ${meta ? `<span class="mini-form-meta">${esc(meta)}</span>` : ''}
    </div>
    <div class="mini-pitch">
      <div class="mini-center-line"></div>
      <div class="mini-center-circle"></div>
      <div class="mini-box top"></div>
      <div class="mini-box bottom"></div>
      ${tokens}
    </div>
  </div>`;
}


/** Open vertical pitch drawn to the page-2 slot size (74 × 77 mm) so markings stay in proportion. */
function openPitchSvg(): string {
  const W = 74, H = 77, s = 'stroke="#1f2937" stroke-width="0.35" fill="none"';
  const pbW = 44, pbD = 12.5, gaW = 20, gaD = 4.2, cx = W / 2;
  const box = (y: number, d: number, w: number) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${d}" ${s}/>`;
  return `<svg class="open-pitch" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" ${s}/>
    <line x1="0.5" y1="${H / 2}" x2="${W - 0.5}" y2="${H / 2}" ${s}/>
    <circle cx="${cx}" cy="${H / 2}" r="6.5" ${s}/>
    <circle cx="${cx}" cy="${H / 2}" r="0.45" fill="#1f2937"/>
    ${box(0.5, pbD, pbW)}${box(0.5, gaD, gaW)}
    ${box(H - 0.5 - pbD, pbD, pbW)}${box(H - 0.5 - gaD, gaD, gaW)}
    <circle cx="${cx}" cy="${0.5 + 8.5}" r="0.45" fill="#1f2937"/>
    <circle cx="${cx}" cy="${H - 0.5 - 8.5}" r="0.45" fill="#1f2937"/>
    <path d="M ${cx - 5.2} ${0.5 + pbD} A 6.5 6.5 0 0 0 ${cx + 5.2} ${0.5 + pbD}" ${s}/>
    <path d="M ${cx - 5.2} ${H - 0.5 - pbD} A 6.5 6.5 0 0 1 ${cx + 5.2} ${H - 0.5 - pbD}" ${s}/>
  </svg>`;
}

/** Opens a print-ready squad sheet (browser “Save as PDF”). */
export function openOppositionSquadPdf(
  teamName: string,
  players: OppositionSquadPlayer[],
  labels: OppositionSquadPdfLabels,
  options?: OppositionSquadPdfOptions
): void {
  const html = buildOppositionSquadPdfHtml(teamName, players, labels, options);
  const win = window.open('', '_blank');
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}

/** Rows that fit page 2 at the standard density (A4 landscape, v5 layout). */
const SQUAD_FULL_ROWS = 28;
/** Rows that fit page 2 at the compact density; beyond this the table splits in two columns. */
const SQUAD_COMPACT_ROWS = 32;

export function buildOppositionSquadPdfHtml(
  teamName: string,
  players: OppositionSquadPlayer[],
  labels: OppositionSquadPdfLabels,
  options?: OppositionSquadPdfOptions
): string {
  const locale = options?.locale ?? 'en';
  const yearColHeader = locale === 'it' ? 'Anno' : 'Yr';
  const heightColHeader = locale === 'it' ? 'Alt.' : 'Ht';
  const page2Title = locale === 'it' ? 'Rosa' : 'Squad';
  const showYear = players.some((p) => birthYearOfPlayer(p) != null);
  const rowList = sortOppositionSquadByDepth(
    withSubRoleFallback(players, options?.mostSubs ?? [])
  ).map((p) => {
      const height =
        p.heightCm != null ? `${p.heightCm} ${labels.heightUnit}` : '—';
      const year = birthYearOfPlayer(p);
      const numCell = options?.hideShirtNumbers
        ? ''
        : `<td class="num">${p.number != null ? esc(String(p.number)) : '—'}</td>`;
      const dobCell = showYear
        ? `<td class="meta dob">${esc(year != null ? String(year) : '—')}</td>`
        : '';
      return `<tr>
        ${numCell}
        <td class="name">${squadListNameHtml(p.name, players, options?.teamId ?? '')}${p.diffida ? ` <span class="pdf-diffida">${locale === 'it' ? 'Diff.' : 'Warn'}</span>` : ''}</td>
        <td class="role">${esc(localizePdfPosition(p.position, locale))}</td>
        ${dobCell}
        <td class="meta">${esc(height)}</td>
        <td class="meta">${esc(localizePreferredFoot(p.preferredFoot, locale))}</td>
      </tr>`;
  });
  // Page 2 must always hold the full squad on ONE page (v5 two-page layout):
  // up to SQUAD_FULL_ROWS keep the original density, then tighter rows, then two columns.
  const squadDensity: 'normal' | 'compact' | 'two-col' =
    options?.depth && options.teamId
      ? 'two-col'
      : rowList.length <= SQUAD_FULL_ROWS
        ? 'normal'
        : rowList.length <= SQUAD_COMPACT_ROWS
          ? 'compact'
          : 'two-col';
  const rows = rowList.join('\n');
  const half = Math.ceil(rowList.length / 2);
  const rowsLeft = rowList.slice(0, half).join('\n');
  const rowsRight = rowList.slice(half).join('\n');
  const hideShirtNumbers = options?.hideShirtNumbers === true;
  const theadHtml = `<thead>
        <tr>
          ${hideShirtNumbers ? '' : `<th>${esc(labels.colNumber)}</th>`}
          <th>${esc(labels.colPlayer)}</th>
          <th>${esc(labels.colRole)}</th>
          ${showYear ? `<th class="dob">${esc(yearColHeader)}</th>` : ''}
          <th>${esc(heightColHeader)}</th>
          <th>${esc(labels.colFoot)}</th>
        </tr>
      </thead>`;
  // Compact / two-col apply whenever the squad exceeds SQUAD_FULL_ROWS, including
  // one-page (no-depth) PDFs, so the full list still fits on a single sheet.
  const useColumns = squadDensity === 'two-col';
  const squadClass = [
    squadDensity !== 'normal' ? `squad-${squadDensity}` : '',
    hideShirtNumbers ? 'squad-no-num' : '',
    showYear ? 'has-dob' : '',
  ]
    .filter(Boolean)
    .map((c) => ` ${c}`)
    .join('');

  const dateLine = new Date().toLocaleDateString(
    locale === 'it' ? 'it-IT' : 'en-GB',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }
  );

  const depthHtml =
    options?.depth && options.teamId
      ? renderDepthSection(
          options.depth,
          options.teamId,
          labels,
          players,
          options.positionShirtsOnDepth === true
        )
      : '';

  const subsHtml = renderSubsSection(
    options?.mostSubs ?? [],
    labels,
    locale,
    depthHtml ? PAGE1_SUBS_CAP : undefined
  );
  const recentTop3 = (options?.recentFormations ?? []).slice(0, 3);
  const drawSlotsHtml = [0, 1, 2]
    .map((idx) => {
      const f = recentTop3[idx];
      const card =
        f && options?.teamId
          ? renderMiniFormationCard(
              f,
              options.teamId,
              locale,
              options.positionShirtsOnDepth === true
            )
          : '';
      return card
        ? `<div class="draw-slot">${card}</div>`
        : `<div class="draw-slot"><img src="${blankPitch}" alt="" /></div>`;
    })
    .join('\n    ');


  return `<!DOCTYPE html>
<html lang="${locale === 'it' ? 'it' : 'en'}">
<head>
  <meta charset="utf-8" />
  <title>${esc(teamName)} — ${esc(labels.title)}</title>
  <style>
    @page { margin: 9mm 11mm; size: A4 landscape; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      color: #0f172a;
      font-size: 11pt;
    }
    header { margin-bottom: 14px; }
    .eyebrow {
      font-size: 9pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #64748b;
      margin: 0 0 4px;
    }
    h1 {
      margin: 0;
      font-size: 18pt;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    h2 {
      margin: 0 0 6px;
      font-size: 13pt;
      font-weight: 700;
    }
    .meta-line {
      margin: 8px 0 0;
      font-size: 9pt;
      color: #64748b;
    }
    .page-1 { margin-bottom: 0; }
    .depth-section { margin-bottom: 0; }
    .depth-note {
      margin: 0 0 10px;
      font-size: 9pt;
      color: #475569;
      line-height: 1.35;
    }
    .pitch-card {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      overflow: hidden;
      background: #fff;
    }
    .pitch-header {
      padding: 8px 12px;
      font-size: 10pt;
      font-weight: 700;
      border-bottom: 1px solid #e2e8f0;
      background: #f8fafc;
    }
    .pitch {
      position: relative;
      height: 520px;
      background: linear-gradient(180deg, #1f7a3a 0%, #176530 100%);
      overflow: hidden;
    }
    .pitch-center-line {
      position: absolute;
      left: 0; right: 0; top: 50%;
      height: 1px;
      background: rgba(255,255,255,0.45);
    }
    .pitch-center-circle {
      position: absolute;
      left: 50%; top: 50%;
      width: 72px; height: 72px;
      margin: -36px 0 0 -36px;
      border: 1px solid rgba(255,255,255,0.45);
      border-radius: 50%;
    }
    .pitch-box {
      position: absolute;
      left: 50%;
      width: 42%;
      height: 16%;
      margin-left: -21%;
      border: 1px solid rgba(255,255,255,0.4);
    }
    .pitch-box.top { top: 0; border-top: none; }
    .pitch-box.bottom { bottom: 0; border-bottom: none; }
    .depth-slot {
      position: absolute;
      transform: translate(-50%, -10px);
      display: flex;
      flex-direction: column;
      align-items: center;
      width: max-content;
      max-width: 168px;
      z-index: 2;
    }
    .depth-slot.is-gk {
      z-index: 3;
      width: 22px;
      max-width: 22px;
    }
    .depth-slot.is-gk .depth-stack {
      position: absolute;
      right: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%);
      margin-top: 0;
      align-items: flex-end;
      text-align: right;
      width: max-content;
      max-width: 180px;
    }
    .depth-stack {
      margin-top: 5px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      text-align: center;
      padding: 4px 7px 5px;
      border-radius: 4px;
      background: rgba(255,255,255,0.95);
      border: 1px solid rgba(0,0,0,0.08);
      font-size: 9pt;
      line-height: 1.25;
    }
    .depth-name {
      display: flex;
      align-items: baseline;
      justify-content: center;
      color: #475569;
      width: 100%;
    }
    .depth-name.primary {
      font-weight: 700;
      color: #0f172a;
      font-size: 9.5pt;
    }
    .depth-label {
      max-width: 160px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .squad-section.page-break {
      page-break-before: always;
      break-before: page;
    }
    .squad-section header { margin-bottom: 12px; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 6px;
    }
    th, td {
      padding: 6px 7px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
    }
    th {
      font-size: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #475569;
      border-bottom: 1.5px solid #94a3b8;
    }
    .num {
      width: 36px;
      font-variant-numeric: tabular-nums;
      font-weight: 700;
    }
    .name { font-weight: 600; }
    .meta {
      white-space: nowrap;
      color: #334155;
      font-variant-numeric: tabular-nums;
    }
    tr:nth-child(even) td { background: #f8fafc; }
    .subs-section { margin-top: 10px; break-inside: avoid; page-break-inside: avoid; }
    .subs-section .apps { width: 80px; text-align: right; }
    .subs-section h2 { font-size: 11pt; margin-bottom: 2px; }
    .subs-section th, .subs-section td { padding: 3px 7px; font-size: 9.5pt; }

    /* --- page 1 redesign: depth left, subs right, 3 blank pitches at bottom --- */
    .page-1 { display: flex; flex-direction: column; height: 272mm; overflow: hidden; }
    .page-1 header { margin-bottom: 10px; }
    .top-row { display: flex; gap: 14px; align-items: stretch; flex: 1 1 0; min-height: 0; margin-bottom: 8px; }
    .top-left { flex: 0 0 62%; max-width: 62%; display: flex; flex-direction: column; min-height: 0; }
    .top-left .depth-section, .top-left .pitch-card { flex: 1 1 auto; display: flex; flex-direction: column; min-height: 0; }
    .top-left .depth-section { margin-bottom: 0; }
    .top-left.solo { flex: 1 1 auto; max-width: 100%; }
    .top-right { flex: 1 1 0; min-width: 0; align-self: flex-start; }
    .top-left .depth-section h2 { margin-bottom: 4px; }
    .top-left .depth-note { margin-bottom: 8px; }
    .top-left .pitch { flex: 1 1 auto; height: auto; min-height: 340px; }
    .top-left .depth-slot { max-width: 140px; }
    .top-left .depth-label { max-width: 140px; }
    .top-left .depth-stack { padding: 4px 5px 5px; font-size: 8.5pt; }
    .top-left .depth-name.primary { font-size: 9pt; }
    .top-right .subs-section { margin-top: 0; }
    .top-right .subs-section h2 { font-size: 13pt; margin-bottom: 4px; }
    .top-right .subs-section table { margin-top: 0; table-layout: fixed; width: 100%; }
    .top-right .subs-section th:nth-child(1), .top-right .subs-section td:nth-child(1) { width: 32%; }
    .top-right .subs-section th:nth-child(3), .top-right .subs-section td:nth-child(3) { width: 28%; white-space: nowrap; }
    .top-right .subs-section th { font-size: 6.5pt; letter-spacing: 0; overflow: visible; vertical-align: bottom; }
    .top-right .subs-section th, .top-right .subs-section td { padding: 6px 4px; font-size: 10pt; }
    
    .draw-row {
      flex: none;
      display: flex;
      gap: 3mm;
      justify-content: space-between;
    }
    .draw-row img { display: block; flex: none; width: calc((100% - 6mm) / 3); height: auto; }
    .role { line-height: 1.25; }
    .top-right .subs-section td { vertical-align: middle; }
    .top-right .subs-section td.role { font-size: 9pt; }
    .squad-section td.role { width: 34%; }

    /* --- A4 landscape: depth pitch left, subs top-left of a 2x2 grid on the right, 3 blank vertical pitches --- */
    body { font-size: 10pt; }
    .page-1 { display: grid; grid-template-columns: 1fr 63mm 63mm; grid-template-rows: auto 84mm 84mm; column-gap: 4mm; row-gap: 3mm; height: 190mm; align-content: start; overflow: visible; }
    .page-1 header { grid-column: 1 / -1; display: flex; align-items: baseline; gap: 14px; margin-bottom: 0; }
    .page-1 header .eyebrow { order: 3; margin: 0 0 0 auto; }
    .page-1 header h1 { font-size: 17pt; }
    .page-1 header .meta-line { margin: 0; order: 2; }
    .top-row { display: contents; }
    .top-left { grid-column: 1; grid-row: 2 / 4; max-width: none; flex: none; min-height: 0; margin-right: 4mm; }
    .top-right { grid-column: 2; grid-row: 2; max-width: none; flex: none; align-self: stretch; overflow: hidden; }
    .draw-row { display: contents; }
    .draw-row .draw-slot { width: 63mm; height: 84mm; overflow: hidden; }
    .draw-row .draw-slot > img { width: 63mm; height: 84mm; display: block; }
    .draw-row .draw-slot:nth-child(1) { grid-column: 3; grid-row: 2; }
    .draw-row .draw-slot:nth-child(2) { grid-column: 2; grid-row: 3; }
    .draw-row .draw-slot:nth-child(3) { grid-column: 3; grid-row: 3; }
    .mini-form-card {
      width: 63mm;
      height: 84mm;
      display: flex;
      flex-direction: column;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      overflow: hidden;
      background: #ffffff;
    }
    .mini-form-header {
      flex: none;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 4px;
      padding: 3px 6px;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
      color: #0f172a;
      line-height: 1.15;
    }
    .mini-form-title {
      font-size: 7pt;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mini-form-meta {
      font-size: 6pt;
      font-weight: 600;
      color: #475569;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .mini-pitch {
      position: relative;
      flex: 1 1 auto;
      min-height: 0;
      background: linear-gradient(180deg, #1f7a3a 0%, #176530 100%);
      overflow: hidden;
    }
    .mini-center-line {
      position: absolute;
      left: 0; right: 0; top: 50%;
      height: 1px;
      background: rgba(255,255,255,0.45);
    }
    .mini-center-circle {
      position: absolute;
      left: 50%; top: 50%;
      width: 34px; height: 34px;
      margin: -17px 0 0 -17px;
      border: 1px solid rgba(255,255,255,0.45);
      border-radius: 50%;
    }
    .mini-box {
      position: absolute;
      left: 50%;
      width: 44%;
      height: 15%;
      margin-left: -22%;
      border: 1px solid rgba(255,255,255,0.4);
    }
    .mini-box.top { top: 0; border-top: none; }
    .mini-box.bottom { bottom: 0; border-bottom: none; }
    .mini-player {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5px;
      z-index: 2;
    }
    .mini-player.is-gk { z-index: 3; }
    .mini-dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 1.5px solid #0f172a;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 6pt;
      font-weight: 700;
      line-height: 1;
    }
    .mini-name {
      font-size: 5.3pt;
      font-weight: 700;
      color: #0f172a;
      background: rgba(255,255,255,0.93);
      border: 0.5px solid rgba(15,23,42,0.16);
      border-radius: 2px;
      padding: 0.5px 2.5px;
      line-height: 1.15;
      white-space: nowrap;
      max-width: 15.5mm;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .top-right .subs-section h2 { font-size: 11pt; margin-bottom: 2px; }
    .top-right .subs-section th, .top-right .subs-section td { padding: 3.6px 3px; font-size: 8.5pt; line-height: 1.2; }
    .top-right .subs-section td.role { font-size: 7.5pt; }
    .top-right .subs-section th { font-size: 5.5pt; letter-spacing: 0; }
    .top-right .subs-section th:nth-child(1), .top-right .subs-section td:nth-child(1) { width: 27%; }
    .top-right .subs-section th:nth-child(2), .top-right .subs-section td:nth-child(2) { width: 46%; text-align: center; }
    .top-right .subs-section th:nth-child(3), .top-right .subs-section td:nth-child(3) { width: 27%; text-align: right; white-space: nowrap; }
    .squad-section header { display: flex; align-items: baseline; gap: 14px; margin-bottom: 6px; }
    .squad-section header .eyebrow { order: 3; margin: 0 0 0 auto; }
    .squad-section header .meta-line { margin: 0; order: 2; }
    .squad-section td, .squad-section th { padding: 2.6px 8px; font-size: 9pt; }
    .squad-section table { table-layout: fixed; }
    .squad-section th:nth-child(1), .squad-section td:nth-child(1) { width: 6%; }
    .squad-section th:nth-child(2), .squad-section td:nth-child(2) { width: 28%; }
    .squad-section th:nth-child(3), .squad-section td:nth-child(3) { width: 32%; text-align: center; }
    .squad-section th:nth-child(4), .squad-section td:nth-child(4) { width: 17%; }
    .squad-section th:nth-child(5), .squad-section td:nth-child(5) { width: 17%; }
    /* Adaptive page 2: only applied when the squad is larger than the standard page holds. */
    .squad-section td.name { font-weight: 500; }
    .squad-section td.name .sn { font-weight: 700; }
    .squad-section td.name .alias { color: #64748b; font-weight: 400; }
    .squad-compact td, .squad-compact th { padding-top: 1.3px; padding-bottom: 1.3px; font-size: 8.5pt; }
    .squad-compact header { margin-bottom: 3px; }
    .squad-compact table { margin-top: 2px; }
    .squad-two-col .squad-cols { display: grid; grid-template-columns: 1fr 1fr; column-gap: 8mm; align-items: start; }
    .squad-two-col .squad-cols table { margin-top: 2px; }
    .squad-two-col td, .squad-two-col th { padding: 2.6px 5px; font-size: 9pt; }
    .squad-two-col th:nth-child(1), .squad-two-col td:nth-child(1) { width: 8%; }
    .squad-two-col th:nth-child(2), .squad-two-col td:nth-child(2) { width: 34%; }
    .squad-two-col th:nth-child(3), .squad-two-col td:nth-child(3) { width: 22%; text-align: center; }
    .squad-two-col th:nth-child(4), .squad-two-col td:nth-child(4) { width: 18%; }
    .squad-two-col th:nth-child(5), .squad-two-col td:nth-child(5) { width: 18%; }
    .squad-two-col .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* Primavera 2: no shirt-number column; Ruolo stays centred. */
    .squad-no-num th:nth-child(1), .squad-no-num td:nth-child(1) { width: 32%; }
    .squad-no-num th:nth-child(2), .squad-no-num td:nth-child(2) { width: 34%; text-align: center; }
    .squad-no-num th:nth-child(3), .squad-no-num td:nth-child(3) { width: 17%; text-align: left; }
    .squad-no-num th:nth-child(4), .squad-no-num td:nth-child(4) { width: 17%; text-align: left; }
    .squad-two-col.squad-no-num th:nth-child(1), .squad-two-col.squad-no-num td:nth-child(1) { width: 40%; }
    .squad-two-col.squad-no-num th:nth-child(2), .squad-two-col.squad-no-num td:nth-child(2) { width: 24%; text-align: center; }
    .squad-two-col.squad-no-num th:nth-child(3), .squad-two-col.squad-no-num td:nth-child(3) { width: 18%; text-align: left; }
    .squad-two-col.squad-no-num th:nth-child(4), .squad-two-col.squad-no-num td:nth-child(4) { width: 18%; text-align: left; }
    /* Date-of-birth column: only when at least one player has a full date. */
    .squad-section td.dob, .squad-section th.dob { white-space: nowrap; font-variant-numeric: tabular-nums; }
    .squad-section.has-dob th:nth-child(1), .squad-section.has-dob td:nth-child(1) { width: 5%; }
    .squad-section.has-dob th:nth-child(2), .squad-section.has-dob td:nth-child(2) { width: 24%; }
    .squad-section.has-dob th:nth-child(3), .squad-section.has-dob td:nth-child(3) { width: 18%; text-align: center; }
    .squad-section.has-dob th:nth-child(4), .squad-section.has-dob td:nth-child(4) { width: 18%; }
    .squad-section.has-dob th:nth-child(5), .squad-section.has-dob td:nth-child(5) { width: 17%; }
    .squad-section.has-dob th:nth-child(6), .squad-section.has-dob td:nth-child(6) { width: 18%; }
    .squad-two-col.has-dob th:nth-child(1), .squad-two-col.has-dob td:nth-child(1) { width: 7%; }
    .squad-two-col.has-dob th:nth-child(2), .squad-two-col.has-dob td:nth-child(2) { width: 28%; }
    .squad-two-col.has-dob th:nth-child(3), .squad-two-col.has-dob td:nth-child(3) { width: 16%; text-align: center; }
    .squad-two-col.has-dob th:nth-child(4), .squad-two-col.has-dob td:nth-child(4) { width: 17%; }
    .squad-two-col.has-dob th:nth-child(5), .squad-two-col.has-dob td:nth-child(5) { width: 16%; }
    .squad-two-col.has-dob th:nth-child(6), .squad-two-col.has-dob td:nth-child(6) { width: 16%; }
    .squad-no-num.has-dob th:nth-child(1), .squad-no-num.has-dob td:nth-child(1) { width: 28%; }
    .squad-no-num.has-dob th:nth-child(2), .squad-no-num.has-dob td:nth-child(2) { width: 22%; text-align: center; }
    .squad-no-num.has-dob th:nth-child(3), .squad-no-num.has-dob td:nth-child(3) { width: 18%; text-align: left; }
    .squad-no-num.has-dob th:nth-child(4), .squad-no-num.has-dob td:nth-child(4) { width: 16%; text-align: left; }
    .squad-no-num.has-dob th:nth-child(5), .squad-no-num.has-dob td:nth-child(5) { width: 16%; text-align: left; }
    .squad-two-col.squad-no-num.has-dob th:nth-child(1), .squad-two-col.squad-no-num.has-dob td:nth-child(1) { width: 32%; }
    .squad-two-col.squad-no-num.has-dob th:nth-child(2), .squad-two-col.squad-no-num.has-dob td:nth-child(2) { width: 18%; text-align: center; }
    .squad-two-col.squad-no-num.has-dob th:nth-child(3), .squad-two-col.squad-no-num.has-dob td:nth-child(3) { width: 18%; text-align: left; }
    .squad-two-col.squad-no-num.has-dob th:nth-child(4), .squad-two-col.squad-no-num.has-dob td:nth-child(4) { width: 16%; text-align: left; }
    .squad-two-col.squad-no-num.has-dob th:nth-child(5), .squad-two-col.squad-no-num.has-dob td:nth-child(5) { width: 16%; text-align: left; }
    /* Page 2 with 3 open vertical pitches at the bottom (A4 landscape, single-page fit) */
    .squad-section.has-open-pitches {
      display: flex;
      flex-direction: column;
      height: 190mm;
      overflow: hidden;
    }
    .squad-section.has-open-pitches header {
      flex: none;
      margin-bottom: 3px;
    }
    .squad-section.has-open-pitches header h1 {
      font-size: 13.5pt;
    }
    .squad-section.has-open-pitches header .meta-line {
      font-size: 8pt;
    }
    .squad-section.has-open-pitches .squad-cols {
      flex: 1 1 auto;
      min-height: 0;
      overflow: hidden;
      column-gap: 6mm;
    }
    .squad-section.has-open-pitches table {
      margin-top: 0;
    }
    .squad-section.has-open-pitches th {
      font-size: 6.5pt;
      padding: 2px 4px;
    }
    .squad-section.has-open-pitches td {
      font-size: 7.8pt;
      padding: 1.55px 4px;
      line-height: 1.15;
    }
    .squad-section.has-open-pitches.squad-dense td {
      font-size: 7.3pt;
      padding: 1.1px 4px;
      line-height: 1.1;
    }
    .squad-section.has-open-pitches .role {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(1),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(1) { width: 34%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(2),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(2) { width: 29%; text-align: center; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(3),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(3) { width: 10%; text-align: center; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(4),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(4) { width: 14%; text-align: left; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(5),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(5) { width: 13%; text-align: left; }
    .pdf-diffida {
      display: inline-block;
      margin-left: 3px;
      padding: 0 3px;
      border-radius: 2px;
      background: #fef3c7;
      border: 0.5px solid #d97706;
      color: #92400e;
      font-size: 6pt;
      font-weight: 700;
      vertical-align: middle;
    }
    .page2-pitches {
      flex: none;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 6mm;
      margin-top: 3mm;
      height: 78mm;
    }
    .page2-pitches img {
      display: block;
      height: 78mm;
      width: auto;
      max-width: calc((100% - 12mm) / 3);
      object-fit: contain;
    }
    /* Page 2 bigger names + pitches that fill the remaining height */
    .squad-section.has-open-pitches header h1 { font-size: 15pt; }
    .squad-section.has-open-pitches .squad-cols { flex: none; }
    .squad-section.has-open-pitches th { font-size: 7.5pt; padding: 2.5px 5px; }
    .squad-section.has-open-pitches td { font-size: 9.6pt; padding: 2.6px 5px; line-height: 1.2; }
    .squad-section.has-open-pitches.squad-dense td { font-size: 8.8pt; padding: 1.6px 5px; line-height: 1.15; }
    .squad-section.has-open-pitches td.name { font-size: 10.2pt; }
    .squad-section.has-open-pitches.squad-dense td.name { font-size: 9.3pt; }
    .squad-section.has-open-pitches .pdf-diffida { font-size: 7pt; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(1),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(1) { width: 33%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(2),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(2) { width: 32%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(3),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(3) { width: 9%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(4),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(4) { width: 12%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(5),
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(5) { width: 14%; }
    .squad-section.has-open-pitches .name, .squad-section.has-open-pitches .role { white-space: normal; overflow: visible; text-overflow: clip; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(1), .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(1) { width: 38%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(2), .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(2) { width: 29%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(3), .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(3) { width: 8%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(4), .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(4) { width: 11%; }
    .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob td:nth-child(5), .squad-section.has-open-pitches.squad-two-col.squad-no-num.has-dob th:nth-child(5) { width: 14%; }
    .page2-pitches { flex: 1 1 auto; min-height: 0; height: auto; margin-top: 4mm; justify-content: space-evenly; gap: 4mm; align-items: stretch; }
    .page2-pitches img { height: 100%; max-height: 100%; width: auto; max-width: calc((100% - 8mm) / 3); object-fit: contain; }
    .page2-pitches .open-pitch { display: block; width: 74mm; height: 100%; max-height: 100%; flex: none; }
    .squad-section.has-open-pitches td:last-child, .squad-section.has-open-pitches th:last-child { padding-right: 8px; }
    /* Page 1 most-subbed table: a little bigger to fill its quadrant (fits the 12-row cap) */
    .page-1 .top-right .subs-section h2 { font-size: 13pt; margin-bottom: 4px; }
    .page-1 .top-right .subs-section th { font-size: 6.8pt; padding: 3px 3px; }
    .page-1 .top-right .subs-section td { font-size: 10pt; padding: 4.4px 3px; line-height: 1.2; }
    .page-1 .top-right .subs-section td.role { font-size: 8.6pt; }
    .page-1 .top-right .subs-section td.name { white-space: nowrap; }
    .page-1 .top-right .subs-section th:nth-child(1), .page-1 .top-right .subs-section td:nth-child(1) { width: 31%; }
    .page-1 .top-right .subs-section th:nth-child(2), .page-1 .top-right .subs-section td:nth-child(2) { width: 49%; }
    .page-1 .top-right .subs-section th:nth-child(3), .page-1 .top-right .subs-section td:nth-child(3) { width: 20%; }
    .page-1 .top-right .subs-section.subs-many td { font-size: 9.2pt; padding: 3.3px 3px; }
    .page-1 .top-right .subs-section.subs-many td.role { font-size: 7.9pt; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .page-1, .depth-section { break-inside: avoid; page-break-inside: avoid; }
      .squad-section.page-break {
        page-break-before: always;
        break-before: page;
      }
    }
  </style>
</head>
<body>
  ${
    depthHtml
      ? `<div class="page-1">
  <header>
    <p class="eyebrow">Enjoy Football</p>
    <h1>${esc(teamName)}</h1>
    <p class="meta-line">${esc(labels.generatedLabel)} ${esc(dateLine)}</p>
  </header>
  <div class="top-row">
    <div class="top-left${subsHtml ? '' : ' solo'}">${depthHtml}</div>
    ${subsHtml ? `<div class="top-right">${subsHtml}</div>` : ''}
  </div>
  <div class="draw-row">
    ${drawSlotsHtml}
  </div>
</div>${
      rowList.length > 0
        ? `
  <section class="squad-section page-break has-open-pitches${rowList.length > 34 ? ' squad-dense' : ''}${squadClass}">
    <header>
      <p class="eyebrow">Enjoy Football</p>
      <h1>${esc(teamName)} — ${esc(page2Title)}</h1>
      <p class="meta-line">${esc(dateLine)}</p>
    </header>
    ${useColumns ? '<div class="squad-cols"><table>' : '<table>'}
      ${theadHtml}
      <tbody>
        ${useColumns ? rowsLeft : rows}
      </tbody>
    </table>${
      useColumns
        ? `<table>
      ${theadHtml}
      <tbody>
        ${rowsRight}
      </tbody>
    </table></div>`
        : ''
    }
    <div class="page2-pitches">
      ${openPitchSvg()}${openPitchSvg()}${openPitchSvg()}
    </div>
  </section>`
        : ''
    }`
      : `<header>
    <p class="eyebrow">Enjoy Football</p>
    <h1>${esc(teamName)} — ${esc(labels.title)}</h1>
    <p class="meta-line">${esc(labels.generatedLabel)} ${esc(dateLine)}</p>
  </header>
  ${subsHtml}
  <section class="squad-section${squadClass}">
    ${useColumns ? '<div class="squad-cols"><table>' : '<table>'}
      ${theadHtml}
      <tbody>
        ${useColumns ? rowsLeft : rows}
      </tbody>
    </table>${
      useColumns
        ? `<table>
      ${theadHtml}
      <tbody>
        ${rowsRight}
      </tbody>
    </table></div>`
        : ''
    }
  </section>`
  }
  <script>
    window.addEventListener('load', function () {
      setTimeout(function () { window.print(); }, 80);
    });
  </script>
</body>
</html>`;
}
