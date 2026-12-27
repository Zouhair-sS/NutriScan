export const colors = {
  // Brand palette (aligned with NutriScan Cahier des Charges)
  primary: '#0D7A5F',
  primaryDark: '#095A46',
  primarySoft: '#E6F4F0',
  primaryBorder: '#B7DFD3',

  // Neutral surfaces & text
  background: '#F6F9F7',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF3F0',
  border: '#DCE4E0',
  borderStrong: '#C2CEC8',
  text: '#111A16',
  textSecondary: '#4B5B54',
  textMuted: '#73837C',
  textInverse: '#FFFFFF',

  // Semantic & NutriScan score colors
  scoreGood: '#16A34A',
  scoreGoodSoft: '#DCFCE7',
  scoreMedium: '#EA580C',
  scoreMediumSoft: '#FFEDD5',
  scoreBad: '#DC2626',
  scoreBadSoft: '#FEE2E2',

  // AI accent
  ai: '#5B4BDB',
  aiSoft: '#EEECFC',

  // Status
  info: '#0284C7',
  infoSoft: '#E0F2FE',
  warning: '#B45309',
  warningSoft: '#FEF3C7',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
};

export const typography = {
  hero: { fontSize: 32, fontWeight: '700', lineHeight: 38, letterSpacing: -0.5 },
  title: { fontSize: 24, fontWeight: '700', lineHeight: 30, letterSpacing: -0.3 },
  heading: { fontSize: 18, fontWeight: '700', lineHeight: 24 },
  subheading: { fontSize: 15, fontWeight: '600', lineHeight: 20 },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  bodySmall: { fontSize: 13, fontWeight: '400', lineHeight: 19 },
  caption: { fontSize: 12, fontWeight: '600', lineHeight: 16 },
};

export const shadows = {
  card: {
    shadowColor: '#0B1F18',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#0D7A5F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 12,
    elevation: 6,
  },
};

export function getScorePalette(score) {
  if (score === null || score === undefined) {
    return { color: colors.textMuted, bg: colors.surfaceMuted, label: 'Indisponible' };
  }
  if (score >= 70) {
    return { color: colors.scoreGood, bg: colors.scoreGoodSoft, label: 'Bon choix' };
  }
  if (score >= 40) {
    return { color: colors.scoreMedium, bg: colors.scoreMediumSoft, label: 'Moyen' };
  }
  return { color: colors.scoreBad, bg: colors.scoreBadSoft, label: 'À limiter' };
}

export const theme = { colors, spacing, radii, typography, shadows };
