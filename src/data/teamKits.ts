/**
 * Authentic Home / Away kit colours for every club that appears on a 2D pitch
 * (or in standings / Coppa Italia / friendlies) in this repo.
 *
 * Shirt-number circles read these values so each side wears the kit that
 * matches whether they are Home or Away.
 */

export interface KitColors {
  fill: string;
  text: string;
  border: string;
  /** Optional ring so striped / two-tone clubs still read at small sizes. */
  accent?: string;
}

export interface TeamKit {
  name: string;
  home: KitColors;
  away: KitColors;
  /** Goalkeeper kit; always kept distinct from the outfield fill in use. */
  gk?: KitColors;
}

export type KitSide = 'home' | 'away';

const WHITE = '#FFFFFF';
const DARK = '#0F172A';
const LIGHT = '#F8FAFC';
const NAVY = '#1E3A8A';
const CHARCOAL = '#1F2937';

function kit(
  fill: string,
  text: string,
  border: string,
  accent?: string
): KitColors {
  return accent ? { fill, text, border, accent } : { fill, text, border };
}

const GK_CHARCOAL = kit(CHARCOAL, WHITE, '#FBBF24');
const GK_LIME = kit('#A3E635', DARK, DARK);
const GK_ORANGE = kit('#F97316', DARK, DARK);
const GK_PURPLE = kit('#7C3AED', WHITE, '#DDD6FE');
const GK_BLACK = kit('#111827', WHITE, '#F8FAFC');
const GK_NAVY = kit('#0F172A', WHITE, '#38BDF8');

/** Canonical club kits. Keys are the ids used in matches, opponents, and standings. */
export const TEAM_KITS: Record<string, TeamKit> = {
  napoli: {
    name: 'Napoli',
    home: kit('#0EA5E9', WHITE, WHITE),
    away: kit('#DC2626', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  'napoli-u18': {
    name: 'Napoli U18',
    home: kit('#0EA5E9', WHITE, WHITE),
    away: kit('#16A34A', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  'napoli-u17': {
    name: 'Napoli U17',
    home: kit('#0EA5E9', WHITE, WHITE),
    away: kit('#F8FAFC', DARK, '#0EA5E9'),
    gk: GK_CHARCOAL,
  },
  'napoli-blu': {
    name: 'Napoli Blu',
    home: kit('#0EA5E9', WHITE, WHITE),
    away: kit('#DC2626', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  'napoli-green': {
    name: 'Napoli Verde',
    home: kit('#16A34A', WHITE, WHITE),
    away: kit('#F8FAFC', DARK, '#16A34A'),
    gk: GK_ORANGE,
  },

  // Primavera 2 Girone B
  ascoli: {
    name: 'Ascoli',
    home: kit(LIGHT, DARK, '#111827'),
    away: kit('#DC2626', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  avellino: {
    name: 'Avellino',
    home: kit('#15803D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#15803D'),
    gk: GK_ORANGE,
  },
  bari: {
    name: 'Bari',
    home: kit(LIGHT, DARK, '#DC2626'),
    away: kit('#DC2626', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  benevento: {
    name: 'Benevento',
    home: kit('#FACC15', DARK, '#DC2626', '#DC2626'),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_CHARCOAL,
  },
  catanzaro: {
    name: 'Catanzaro',
    home: kit('#FACC15', DARK, '#DC2626', '#DC2626'),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_NAVY,
  },
  cosenza: {
    name: 'Cosenza',
    home: kit('#DC2626', WHITE, '#1D4ED8', '#1D4ED8'),
    away: kit(LIGHT, DARK, '#1D4ED8'),
    gk: GK_LIME,
  },
  frosinone: {
    name: 'Frosinone',
    home: kit('#FACC15', DARK, '#1E3A8A'),
    away: kit(LIGHT, DARK, '#1E3A8A'),
    gk: GK_CHARCOAL,
  },
  latina: {
    name: 'Latina',
    home: kit('#1E3A8A', WHITE, '#0F172A', '#0F172A'),
    away: kit(LIGHT, DARK, '#1E3A8A'),
    gk: GK_ORANGE,
  },
  monopoli: {
    name: 'Monopoli',
    home: kit('#15803D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#15803D'),
    gk: GK_ORANGE,
  },
  palermo: {
    name: 'Palermo',
    home: kit('#F9A8D4', DARK, '#111827'),
    away: kit('#111827', WHITE, '#F9A8D4'),
    gk: GK_LIME,
  },
  perugia: {
    name: 'Perugia',
    home: kit('#DC2626', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_CHARCOAL,
  },
  pescara: {
    name: 'Pescara',
    home: kit(LIGHT, DARK, '#38BDF8'),
    away: kit('#0F274F', WHITE, '#FACC15'),
    gk: GK_ORANGE,
  },
  pisa: {
    name: 'Pisa',
    home: kit('#1E3A8A', WHITE, '#0F172A', '#0F172A'),
    away: kit(LIGHT, DARK, '#1E3A8A'),
    gk: GK_ORANGE,
  },
  salernitana: {
    name: 'Salernitana',
    home: kit('#7F1D1D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#7F1D1D'),
    gk: GK_LIME,
  },
  spezia: {
    name: 'Spezia',
    home: kit(LIGHT, DARK, '#111827'),
    away: kit('#111827', WHITE, WHITE),
    gk: GK_ORANGE,
  },

  // UEFA Youth League opponents of Napoli
  arsenal: {
    name: 'Arsenal',
    home: kit('#DC2626', WHITE, WHITE),
    away: kit('#111827', WHITE, '#F8FAFC'),
    gk: GK_LIME,
  },
  'bodo-glimt': {
    name: 'Bodø/Glimt',
    home: kit('#FACC15', DARK, DARK),
    away: kit('#111827', WHITE, '#FACC15'),
    gk: GK_PURPLE,
  },
  'club-brugge': {
    name: 'Club Brugge',
    home: kit('#0F2D6B', WHITE, '#111827', '#111827'),
    away: kit(LIGHT, DARK, '#0F2D6B'),
    gk: GK_ORANGE,
  },
  'man-city': {
    name: 'Manchester City',
    home: kit('#6CABDD', DARK, '#1C2C5B'),
    away: kit('#1C2C5B', WHITE, '#6CABDD'),
    gk: GK_ORANGE,
  },
  porto: {
    name: 'Porto',
    home: kit('#00428C', WHITE, WHITE),
    away: kit('#F97316', DARK, WHITE),
    gk: GK_LIME,
  },
  villarreal: {
    name: 'Villarreal',
    home: kit('#FACC15', DARK, NAVY),
    away: kit('#1E3A8A', WHITE, '#7F1D1D'),
    gk: GK_PURPLE,
  },

  // Remaining UEFA Youth League league-phase clubs
  aek: {
    name: 'AEK Athens',
    home: kit('#FACC15', DARK, '#111827', '#111827'),
    away: kit('#111827', WHITE, '#FACC15'),
    gk: GK_PURPLE,
  },
  'aston-villa': {
    name: 'Aston Villa',
    home: kit('#670E36', WHITE, '#95BFE5'),
    away: kit(LIGHT, DARK, '#670E36'),
    gk: GK_LIME,
  },
  atletico: {
    name: 'Atlético Madrid',
    home: kit('#CB3524', WHITE, WHITE, WHITE),
    away: kit('#1E3A8A', WHITE, WHITE),
    gk: GK_LIME,
  },
  barcelona: {
    name: 'Barcelona',
    home: kit('#A50044', WHITE, '#004D98', '#004D98'),
    away: kit('#FACC15', DARK, '#A50044'),
    gk: GK_LIME,
  },
  bayern: {
    name: 'Bayern Munich',
    home: kit('#DC052D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#DC052D'),
    gk: GK_CHARCOAL,
  },
  betis: {
    name: 'Real Betis',
    home: kit('#0BB363', WHITE, WHITE, WHITE),
    away: kit(LIGHT, DARK, '#0BB363'),
    gk: GK_ORANGE,
  },
  como: {
    name: 'Como',
    home: kit('#1D4ED8', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#1D4ED8'),
    gk: GK_ORANGE,
  },
  dortmund: {
    name: 'Borussia Dortmund',
    home: kit('#FDE100', DARK, '#111827'),
    away: kit('#111827', WHITE, '#FDE100'),
    gk: GK_PURPLE,
  },
  fenerbahce: {
    name: 'Fenerbahçe',
    home: kit('#FACC15', DARK, '#0F2D6B', '#0F2D6B'),
    away: kit(LIGHT, DARK, '#0F2D6B'),
    gk: GK_NAVY,
  },
  feyenoord: {
    name: 'Feyenoord',
    home: kit('#DC2626', WHITE, WHITE, WHITE),
    away: kit(LIGHT, DARK, '#111827'),
    gk: GK_CHARCOAL,
  },
  galatasaray: {
    name: 'Galatasaray',
    home: kit('#FACC15', DARK, '#DC2626', '#DC2626'),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_NAVY,
  },
  inter: {
    name: 'Inter',
    home: kit('#010E80', WHITE, '#0F172A', '#0F172A'),
    away: kit(LIGHT, DARK, '#010E80'),
    gk: GK_ORANGE,
  },
  lask: {
    name: 'LASK',
    home: kit('#111827', WHITE, WHITE, WHITE),
    away: kit(LIGHT, DARK, '#111827'),
    gk: GK_LIME,
  },
  leipzig: {
    name: 'RB Leipzig',
    home: kit(LIGHT, DARK, '#DD0741'),
    away: kit('#DD0741', WHITE, WHITE),
    gk: GK_NAVY,
  },
  lens: {
    name: 'Lens',
    home: kit('#FACC15', DARK, '#DC2626', '#DC2626'),
    away: kit('#111827', WHITE, '#FACC15'),
    gk: GK_PURPLE,
  },
  lille: {
    name: 'Lille',
    home: kit('#E01E13', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#0F2D6B'),
    gk: GK_CHARCOAL,
  },
  liverpool: {
    name: 'Liverpool',
    home: kit('#C8102E', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#C8102E'),
    gk: GK_CHARCOAL,
  },
  'man-utd': {
    name: 'Manchester United',
    home: kit('#DA291C', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#111827'),
    gk: GK_CHARCOAL,
  },
  psg: {
    name: 'Paris Saint-Germain',
    home: kit('#004170', WHITE, '#DA291C'),
    away: kit(LIGHT, DARK, '#004170'),
    gk: GK_ORANGE,
  },
  psv: {
    name: 'PSV',
    home: kit('#ED1C24', WHITE, WHITE, WHITE),
    away: kit('#111827', WHITE, WHITE),
    gk: GK_LIME,
  },
  'real-madrid': {
    name: 'Real Madrid',
    home: kit(LIGHT, DARK, '#1E3A8A'),
    away: kit('#4C1D95', WHITE, WHITE),
    gk: GK_ORANGE,
  },
  roma: {
    name: 'Roma',
    home: kit('#8E1F2F', WHITE, '#F0BC42'),
    away: kit(LIGHT, DARK, '#8E1F2F'),
    gk: GK_LIME,
  },
  sabah: {
    name: 'Sabah',
    home: kit('#111827', WHITE, '#F9A8D4', '#F9A8D4'),
    away: kit(LIGHT, DARK, '#F9A8D4'),
    gk: GK_LIME,
  },
  shakhtar: {
    name: 'Shakhtar Donetsk',
    home: kit('#F97316', DARK, '#111827', '#111827'),
    away: kit('#111827', WHITE, '#F97316'),
    gk: GK_LIME,
  },
  'slavia-prague': {
    name: 'Slavia Prague',
    home: kit('#DC2626', WHITE, WHITE, WHITE),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_CHARCOAL,
  },
  'slovan-bratislava': {
    name: 'Slovan Bratislava',
    home: kit('#7DD3FC', DARK, '#1E3A8A'),
    away: kit('#1E3A8A', WHITE, WHITE),
    gk: GK_ORANGE,
  },
  sporting: {
    name: 'Sporting CP',
    home: kit('#008057', WHITE, WHITE, WHITE),
    away: kit('#111827', WHITE, '#008057'),
    gk: GK_ORANGE,
  },
  stuttgart: {
    name: 'Stuttgart',
    home: kit(LIGHT, DARK, '#E32219'),
    away: kit('#E32219', WHITE, WHITE),
    gk: GK_NAVY,
  },
  viking: {
    name: 'Viking',
    home: kit('#0B1F4D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#0B1F4D'),
    gk: GK_ORANGE,
  },

  // Friendlies
  portici: {
    name: 'Portici',
    home: kit('#7DD3FC', DARK, WHITE),
    away: kit(LIGHT, DARK, '#0EA5E9'),
    gk: GK_ORANGE,
  },
  'virtus-stabia': {
    name: 'Virtus Stabia',
    home: kit('#FACC15', DARK, '#1E3A8A'),
    away: kit('#1E3A8A', WHITE, '#FACC15'),
    gk: GK_CHARCOAL,
  },

  // Coppa Italia clubs that appear by name in standings
  albinoleffe: {
    name: 'AlbinoLeffe',
    home: kit('#1D4ED8', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#1D4ED8'),
    gk: GK_ORANGE,
  },
  atalanta: {
    name: 'Atalanta',
    home: kit('#1E3A8A', WHITE, '#0F172A', '#0F172A'),
    away: kit(LIGHT, DARK, '#1E3A8A'),
    gk: GK_ORANGE,
  },
  bologna: {
    name: 'Bologna',
    home: kit('#A32020', WHITE, '#1E3A8A', '#1E3A8A'),
    away: kit(LIGHT, DARK, '#A32020'),
    gk: GK_LIME,
  },
  brescia: {
    name: 'Brescia',
    home: kit('#1D4ED8', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#1D4ED8'),
    gk: GK_ORANGE,
  },
  cagliari: {
    name: 'Cagliari',
    home: kit('#A32020', WHITE, '#1E3A8A', '#1E3A8A'),
    away: kit(LIGHT, DARK, '#A32020'),
    gk: GK_LIME,
  },
  cesena: {
    name: 'Cesena',
    home: kit(LIGHT, DARK, '#111827'),
    away: kit('#111827', WHITE, WHITE),
    gk: GK_ORANGE,
  },
  cittadella: {
    name: 'Cittadella',
    home: kit('#7F1D1D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#7F1D1D'),
    gk: GK_LIME,
  },
  cremonese: {
    name: 'Cremonese',
    home: kit('#DC2626', WHITE, '#9CA3AF', '#9CA3AF'),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_CHARCOAL,
  },
  empoli: {
    name: 'Empoli',
    home: kit('#1D4ED8', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#1D4ED8'),
    gk: GK_ORANGE,
  },
  fiorentina: {
    name: 'Fiorentina',
    home: kit('#5B2C6F', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#5B2C6F'),
    gk: GK_LIME,
  },
  genoa: {
    name: 'Genoa',
    home: kit('#A32020', WHITE, '#1E3A8A', '#1E3A8A'),
    away: kit(LIGHT, DARK, '#A32020'),
    gk: GK_LIME,
  },
  juventus: {
    name: 'Juventus',
    home: kit(LIGHT, DARK, '#111827', '#111827'),
    away: kit('#111827', WHITE, WHITE),
    gk: GK_ORANGE,
  },
  lazio: {
    name: 'Lazio',
    home: kit('#7DD3FC', DARK, WHITE),
    away: kit(LIGHT, DARK, '#0EA5E9'),
    gk: GK_ORANGE,
  },
  lecce: {
    name: 'Lecce',
    home: kit('#FACC15', DARK, '#DC2626', '#DC2626'),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_NAVY,
  },
  lecco: {
    name: 'Lecco',
    home: kit('#7DD3FC', DARK, WHITE),
    away: kit(LIGHT, DARK, '#0EA5E9'),
    gk: GK_ORANGE,
  },
  mantova: {
    name: 'Mantova',
    home: kit('#DC2626', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_CHARCOAL,
  },
  milan: {
    name: 'Milan',
    home: kit('#DC2626', WHITE, '#111827', '#111827'),
    away: kit(LIGHT, DARK, '#111827'),
    gk: GK_LIME,
  },
  modena: {
    name: 'Modena',
    home: kit('#FACC15', DARK, '#1E3A8A'),
    away: kit('#1E3A8A', WHITE, '#FACC15'),
    gk: GK_CHARCOAL,
  },
  monza: {
    name: 'Monza',
    home: kit('#DC2626', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_CHARCOAL,
  },
  padova: {
    name: 'Padova',
    home: kit(LIGHT, DARK, '#DC2626'),
    away: kit('#DC2626', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  parma: {
    name: 'Parma',
    home: kit('#FACC15', DARK, '#1E3A8A'),
    away: kit('#1E3A8A', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  'pro-vercelli': {
    name: 'Pro Vercelli',
    home: kit(LIGHT, DARK, '#111827'),
    away: kit('#111827', WHITE, WHITE),
    gk: GK_ORANGE,
  },
  reggiana: {
    name: 'Reggiana',
    home: kit('#7F1D1D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#7F1D1D'),
    gk: GK_LIME,
  },
  renate: {
    name: 'Renate',
    home: kit('#111827', WHITE, '#7DD3FC'),
    away: kit(LIGHT, DARK, '#111827'),
    gk: GK_LIME,
  },
  sampdoria: {
    name: 'Sampdoria',
    home: kit('#1D4ED8', WHITE, WHITE, WHITE),
    away: kit(LIGHT, DARK, '#1D4ED8'),
    gk: GK_ORANGE,
  },
  sassuolo: {
    name: 'Sassuolo',
    home: kit('#15803D', WHITE, '#111827', '#111827'),
    away: kit(LIGHT, DARK, '#15803D'),
    gk: GK_ORANGE,
  },
  sudtirol: {
    name: 'Südtirol',
    home: kit(LIGHT, DARK, '#DC2626'),
    away: kit('#DC2626', WHITE, WHITE),
    gk: GK_CHARCOAL,
  },
  torino: {
    name: 'Torino',
    home: kit('#7F1D1D', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#7F1D1D'),
    gk: GK_LIME,
  },
  udinese: {
    name: 'Udinese',
    home: kit('#111827', WHITE, WHITE, WHITE),
    away: kit(LIGHT, DARK, '#111827'),
    gk: GK_LIME,
  },
  venezia: {
    name: 'Venezia',
    home: kit('#F97316', DARK, '#111827', '#15803D'),
    away: kit('#111827', WHITE, '#F97316'),
    gk: GK_LIME,
  },
  verona: {
    name: 'Verona',
    home: kit('#FACC15', DARK, '#1E3A8A', '#1E3A8A'),
    away: kit('#1E3A8A', WHITE, '#FACC15'),
    gk: GK_CHARCOAL,
  },
  vicenza: {
    name: 'Vicenza',
    home: kit('#DC2626', WHITE, WHITE),
    away: kit(LIGHT, DARK, '#DC2626'),
    gk: GK_CHARCOAL,
  },
  'virtus-entella': {
    name: 'Virtus Entella',
    home: kit('#7DD3FC', DARK, WHITE),
    away: kit(LIGHT, DARK, '#0EA5E9'),
    gk: GK_ORANGE,
  },
};

const TEAM_ALIASES: Record<string, string> = {
  u19: 'napoli',
  napoli: 'napoli',
  'napoli-primavera': 'napoli',
  u18: 'napoli-u18',
  u17: 'napoli-u17',
  blu: 'napoli-blu',
  green: 'napoli-green',
  verde: 'napoli-green',
  'bodo/glimt': 'bodo-glimt',
  bodoglimt: 'bodo-glimt',
  'manchester-city': 'man-city',
  mancity: 'man-city',
  'club-brugge-kv': 'club-brugge',
  brugge: 'club-brugge',
  'fc-porto': 'porto',
  'villarreal-cf': 'villarreal',
  'v-stabia': 'virtus-stabia',
  sudtirol: 'sudtirol',
  'südtirol': 'sudtirol',
  albinoleffe: 'albinoleffe',
  'manchester-united': 'man-utd',
  'man-united': 'man-utd',
  'atletico-madrid': 'atletico',
  'real-betis': 'betis',
  'bayern-munich': 'bayern',
  'borussia-dortmund': 'dortmund',
  'rb-leipzig': 'leipzig',
  'paris-saint-germain': 'psg',
  'sporting-cp': 'sporting',
  'aek-athens': 'aek',
  'slavia-praha': 'slavia-prague',
};

const FALLBACK_KIT: TeamKit = {
  name: 'Unknown',
  home: kit('#1E3A8A', WHITE, WHITE),
  away: kit(LIGHT, DARK, '#1E3A8A'),
  gk: GK_CHARCOAL,
};

const KNOWN_IDS = Object.keys(TEAM_KITS).sort((a, b) => b.length - a.length);

function slugifyTeamName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Map match / opponent / composite pitch ids onto a kit key. */
export function canonicalTeamId(rawId: string | null | undefined): string {
  if (!rawId) return 'napoli';
  const slug = slugifyTeamName(rawId);
  if (TEAM_ALIASES[slug]) return TEAM_ALIASES[slug];
  if (TEAM_KITS[slug]) return slug;
  for (const id of KNOWN_IDS) {
    if (slug === id || slug.startsWith(`${id}-`)) return id;
  }
  for (const [alias, id] of Object.entries(TEAM_ALIASES)) {
    if (slug === alias || slug.startsWith(`${alias}-`)) return id;
  }
  return slug;
}

export function teamKitFor(rawId: string | null | undefined): TeamKit {
  const id = canonicalTeamId(rawId);
  return TEAM_KITS[id] ?? FALLBACK_KIT;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const raw = hex.replace('#', '');
  const full =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw;
  if (full.length !== 6) return null;
  const n = Number.parseInt(full, 16);
  if (!Number.isFinite(n)) return null;
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function luminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  return (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
}

function saturation(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const max = Math.max(rgb.r, rgb.g, rgb.b) / 255;
  const min = Math.min(rgb.r, rgb.g, rgb.b) / 255;
  if (max === 0) return 0;
  return (max - min) / max;
}

function hue(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d === 0) return 0;
  let h = 0;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

export type KitFamily =
  | 'white'
  | 'black'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'red'
  | 'pink'
  | 'orange'
  | 'purple'
  | 'other';

export function kitFamily(fill: string): KitFamily {
  const lum = luminance(fill);
  const sat = saturation(fill);
  if (lum >= 0.82 && sat < 0.25) return 'white';
  if (lum <= 0.18) return 'black';
  const h = hue(fill);
  if (h < 18 || h >= 345) return 'red';
  if (h < 40) return 'orange';
  if (h < 70) return 'yellow';
  if (h < 165) return 'green';
  if (h < 255) return 'blue';
  if (h < 290) return 'purple';
  if (h < 345) return 'pink';
  return 'other';
}

function kitsClash(a: KitColors, b: KitColors): boolean {
  return kitFamily(a.fill) === kitFamily(b.fill);
}

function isNapoliId(rawId: string): boolean {
  const id = canonicalTeamId(rawId);
  return id === 'napoli' || id.startsWith('napoli-');
}

function distinctGk(outfield: KitColors, preferred?: KitColors): KitColors {
  const candidates = [preferred, GK_CHARCOAL, GK_LIME, GK_ORANGE, GK_PURPLE, GK_BLACK, GK_NAVY].filter(
    (c): c is KitColors => Boolean(c)
  );
  for (const candidate of candidates) {
    if (!kitsClash(candidate, outfield) && kitFamily(candidate.fill) !== kitFamily(outfield.fill)) {
      return candidate;
    }
  }
  return luminance(outfield.fill) < 0.45 ? GK_LIME : GK_CHARCOAL;
}

export function kitColorsFor(
  rawId: string | null | undefined,
  side: KitSide,
  isGk = false
): KitColors {
  const team = teamKitFor(rawId);
  const outfield = side === 'away' ? team.away : team.home;
  if (!isGk) return outfield;
  return distinctGk(outfield, team.gk);
}

export interface ResolvedMatchKits {
  homeTeamId: string;
  awayTeamId: string;
  homeSide: KitSide;
  awaySide: KitSide;
  home: KitColors;
  away: KitColors;
}

/**
 * Home team wears Home, away team wears Away.
 * If those two fills share a colour family, swap the non-Napoli side
 * (Napoli Home stays blue, Napoli Away stays red).
 */
export function resolveMatchKits(
  homeTeamId: string,
  awayTeamId: string
): ResolvedMatchKits {
  const homeId = canonicalTeamId(homeTeamId);
  const awayId = canonicalTeamId(awayTeamId);
  let homeSide: KitSide = 'home';
  let awaySide: KitSide = 'away';
  let home = kitColorsFor(homeId, homeSide);
  let away = kitColorsFor(awayId, awaySide);

  if (kitsClash(home, away)) {
    if (isNapoliId(awayId) && !isNapoliId(homeId)) {
      homeSide = 'away';
      home = kitColorsFor(homeId, homeSide);
    } else {
      awaySide = 'home';
      away = kitColorsFor(awayId, awaySide);
    }
    if (kitsClash(home, away)) {
      if (isNapoliId(awayId) && !isNapoliId(homeId)) {
        home = kitFamily(away.fill) === 'white' ? kit('#111827', WHITE, WHITE) : kit(LIGHT, DARK, DARK);
      } else {
        away = kitFamily(home.fill) === 'white' ? kit('#111827', WHITE, WHITE) : kit(LIGHT, DARK, DARK);
      }
    }
  }

  return { homeTeamId: homeId, awayTeamId: awayId, homeSide, awaySide, home, away };
}

export function pitchKitStyle(colors: KitColors): {
  background: string;
  color: string;
  borderColor: string;
  boxShadow: string;
} {
  const ring = colors.accent
    ? `0 0 0 2px ${colors.accent}, 0 2px 4px rgba(0, 0, 0, 0.28)`
    : '0 2px 4px rgba(0, 0, 0, 0.28)';
  return {
    background: colors.fill,
    color: colors.text,
    borderColor: colors.border,
    boxShadow: ring,
  };
}

const HOME_HINT = /\b(home|casa|in casa)\b/i;
const AWAY_HINT = /\b(away|trasferta|fuori casa)\b/i;
const AT_HINT = /(?:^|[\s,(])at\s+[A-ZÀ-Ü]/;
const PROBABLE_HINT = /\b(probable xi|xi probabile|most likely xi|probabile xi)\b/i;

export function isProbableXiLabel(label: string): boolean {
  return PROBABLE_HINT.test(label);
}

/**
 * Decide Home vs Away for a scouted XI from its label / notes.
 * `lookupSide` can resolve a named opponent + optional date from fixtures.
 */
export function kitSideFromScoutedText(
  text: string,
  lookupSide?: (opponentName: string) => KitSide | null
): KitSide | null {
  if (!text.trim()) return null;
  if (isProbableXiLabel(text)) return null;
  if (AWAY_HINT.test(text) || AT_HINT.test(text)) return 'away';
  if (HOME_HINT.test(text)) return 'home';

  const vs = text.match(/\b(?:vs\.?|contro)\s+([A-Za-zÀ-ÿ0-9.'’/ -]{2,40})/i);
  if (vs && lookupSide) {
    const opponent = vs[1].replace(/\s*\(.*$/, '').replace(/\s+\d.*$/, '').trim();
    const side = lookupSide(opponent);
    if (side) return side;
  }
  return null;
}

export function kitSummaryRows(): {
  id: string;
  name: string;
  home: string;
  away: string;
}[] {
  return Object.entries(TEAM_KITS)
    .map(([id, team]) => ({
      id,
      name: team.name,
      home: `${team.home.fill} / ${team.home.text}`,
      away: `${team.away.fill} / ${team.away.text}`,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
