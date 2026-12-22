import type { Locale, Localized } from '../i18n/translations';
import { localize } from '../i18n/translations';
import type { SpPanel, SpSection, SpTaker, SpText } from '../data/setPieces';

export interface SpFactChip {
  key: string;
  label: string;
  value: string;
}

const ZONE_PATTERNS: Array<{ re: RegExp; en: string; it: string }> = [
  { re: /\bnear post\b|\bprimo palo\b/i, en: 'near post', it: 'primo palo' },
  { re: /\bfar post\b|\bsecondo palo\b/i, en: 'far post', it: 'secondo palo' },
  { re: /\b6[- ]yard\b|\b6 metri\b|\bdischetto\b|\bpenalty spot\b/i, en: 'six-yard box', it: 'area piccola' },
  { re: /\bpenalty area\b|\binto the (box|area)\b|\bin area\b|\barea di rigore\b|\bmezzo dell.area\b/i, en: 'penalty area', it: 'area di rigore' },
  { re: /\bedge of the box\b|\blimite dell.area\b/i, en: 'edge of the box', it: 'limite dell’area' },
  { re: /\bshort\b|\bcorto\b|\bcombinazione corta\b/i, en: 'short', it: 'corto' },
];

const FOOT_PATTERNS: Array<{ re: RegExp; en: string; it: string }> = [
  { re: /\bright[- ]foot|\bdestro\b|\bdi destro\b/i, en: 'right', it: 'destro' },
  { re: /\bleft[- ]foot|\bsinistro\b|\bdi sinistro\b/i, en: 'left', it: 'sinistro' },
];

const DELIVERY_PATTERNS: Array<{ re: RegExp; en: string; it: string }> = [
  { re: /\binswing/i, en: 'inswinger', it: 'rientrante' },
  { re: /\boutswing/i, en: 'outswinger', it: 'uscente' },
  { re: /\bdriven\b|\bteso\b/i, en: 'driven', it: 'teso' },
  { re: /\bdirect shot\b|\btiro diretto\b/i, en: 'direct shot', it: 'tiro diretto' },
];

const OUTCOME_PATTERNS: Array<{ re: RegExp; en: string; it: string }> = [
  { re: /\bgoal\b|\bgol\b/i, en: 'goal', it: 'gol' },
  { re: /\bwoodwork\b|\bpalo\b|\btraversa\b/i, en: 'woodwork', it: 'palo / traversa' },
  { re: /\bsaved\b|\bpunched\b|\bparato\b|\brespinto di pugno\b/i, en: 'saved', it: 'parato' },
  { re: /\boff target\b|\bfuori\b/i, en: 'off target', it: 'fuori bersaglio' },
  { re: /\bcleared\b|\brespinto\b/i, en: 'cleared', it: 'respinto' },
];

function textOf(value: SpText | undefined, locale: Locale): string {
  if (value == null) return '';
  return localize(value as Localized, locale).trim();
}

function unique(values: string[]): string[] {
  const out: string[] = [];
  for (const value of values) {
    const trimmed = value.trim();
    if (trimmed && !out.includes(trimmed)) out.push(trimmed);
  }
  return out;
}

function collectMatches(
  text: string,
  locale: Locale,
  patterns: Array<{ re: RegExp; en: string; it: string }>
): string[] {
  return unique(
    patterns.filter((p) => p.re.test(text)).map((p) => (locale === 'it' ? p.it : p.en))
  );
}

const CLUBISH = /^(benevento|spezia|ascoli|monopoli|perugia|latina|cosenza|palermo|bari|frosinone|napoli|pisa|pescara|catanzaro|avellino|salernitana|all|tutti|left|right|sinistra|destra|takers|battitori)$/i;

function parseTakerNote(note: string): string[] {
  if (!note) return [];
  const named: string[] = [];
  for (const chunk of note.split(/[.;]/)) {
    const m = chunk.trim().match(/^([A-ZÀ-ÖØ-ÝŠŽ][\wÀ-ÿ'’.-]+(?:\s+[A-ZÀ-ÖØ-ÝŠŽ][\wÀ-ÿ'’.-]+)*)\s*(?:\(|:|×)/);
    if (!m) continue;
    const name = m[1].trim();
    if (!CLUBISH.test(name)) named.push(name);
  }
  if (named.length) return unique(named);
  if (/unidentified|non identificat/i.test(note)) {
    return [note.length <= 48 ? note : note.split(/[.:]/)[0]];
  }
  return [];
}

function takerChips(
  takers: SpTaker[] | undefined,
  locale: Locale,
  labels: { taker: string; foot: string }
): SpFactChip[] {
  if (!takers?.length) return [];
  const chips: SpFactChip[] = [];
  for (const taker of takers) {
    const name = textOf(taker.player, locale);
    const foot = textOf(taker.foot, locale);
    if (name) chips.push({ key: `taker-${name}`, label: labels.taker, value: name });
    if (foot) chips.push({ key: `foot-${name}-${foot}`, label: labels.foot, value: foot });
  }
  return chips;
}

export function panelFactChips(
  panel: SpPanel | undefined,
  locale: Locale,
  labels: { taker: string; foot: string; zone: string; delivery: string; outcome: string }
): SpFactChip[] {
  if (!panel) return [];
  const note = textOf(panel.note, locale);
  const ordered = (panel.orderedNotes ?? []).map((n) => textOf(n, locale)).filter(Boolean);
  const corpus = [note, ...ordered].join(' · ');
  const chips: SpFactChip[] = [];

  for (const taker of parseTakerNote(note)) {
    chips.push({ key: `note-taker-${taker}`, label: labels.taker, value: taker });
  }
  for (const foot of collectMatches(corpus, locale, FOOT_PATTERNS)) {
    chips.push({ key: `foot-${foot}`, label: labels.foot, value: foot });
  }
  for (const zone of collectMatches(corpus, locale, ZONE_PATTERNS)) {
    chips.push({ key: `zone-${zone}`, label: labels.zone, value: zone });
  }
  for (const delivery of collectMatches(corpus, locale, DELIVERY_PATTERNS)) {
    chips.push({ key: `delivery-${delivery}`, label: labels.delivery, value: delivery });
  }
  for (const outcome of collectMatches(corpus, locale, OUTCOME_PATTERNS)) {
    chips.push({ key: `outcome-${outcome}`, label: labels.outcome, value: outcome });
  }
  return chips;
}

export function sectionFactChips(
  section: SpSection | undefined,
  locale: Locale,
  labels: { taker: string; foot: string; zone: string; delivery: string; outcome: string }
): SpFactChip[] {
  return takerChips(section?.takers, locale, labels);
}

export function keyFactChips(
  notes: SpText[] | undefined,
  locale: Locale,
  labels: { zone: string; delivery: string; outcome: string }
): SpFactChip[] {
  if (!notes?.length) return [];
  const chips: SpFactChip[] = [];
  for (const note of notes) {
    const text = textOf(note, locale);
    if (!text) continue;
    const zones = collectMatches(text, locale, ZONE_PATTERNS);
    const deliveries = collectMatches(text, locale, DELIVERY_PATTERNS);
    const outcomes = collectMatches(text, locale, OUTCOME_PATTERNS);
    for (const zone of zones) chips.push({ key: `key-zone-${zone}-${text.slice(0, 12)}`, label: labels.zone, value: zone });
    for (const delivery of deliveries) {
      chips.push({ key: `key-delivery-${delivery}-${text.slice(0, 12)}`, label: labels.delivery, value: delivery });
    }
    for (const outcome of outcomes) {
      chips.push({ key: `key-outcome-${outcome}-${text.slice(0, 12)}`, label: labels.outcome, value: outcome });
    }
    if (!zones.length && !deliveries.length && !outcomes.length && text.length <= 90) {
      chips.push({ key: `key-line-${text}`, label: '', value: text });
    }
  }
  const seen = new Set<string>();
  return chips.filter((chip) => {
    const id = `${chip.label}:${chip.value}`;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

export function compactSource(source: SpText | undefined, locale: Locale): string | null {
  const text = textOf(source, locale);
  if (!text) return null;
  if (text.length > 110) return null;
  return text;
}
