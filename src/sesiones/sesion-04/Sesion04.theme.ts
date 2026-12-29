import { MD3LightTheme, type MD3Theme } from 'react-native-paper';

export const palette = {
  background: '#F5F7FB',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  ink: '#0F172A',
  muted: '#64748B',
  subtle: '#94A3B8',
  border: '#E2E8F0',
  primary: '#2563EB',
  primarySoft: '#DBEAFE',
  favorite: '#E11D48',
  favoriteSoft: '#FFF1F2',
  favoriteBorder: '#FECDD3',
  badgeNew: '#0D9488',
  badgeOffer: '#EA580C',
  rating: '#B45309',
  ratingSoft: '#FEF3C7',
  heroText: '#CBD5E1',
  heroAccent: '#93C5FD',
  heroSurface: 'rgba(255, 255, 255, 0.14)',
  heroBorder: 'rgba(255, 255, 255, 0.2)',
  onPrimary: '#FFFFFF',
  error: '#DC2626',
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

export type AccentId = 'blue' | 'teal';

type AccentConfig = {
  primary: string;
  primaryContainer: string;
  heroAccent: string;
};

export const accentColors: Record<AccentId, AccentConfig> = {
  blue: {
    primary: palette.primary,
    primaryContainer: palette.primarySoft,
    heroAccent: palette.heroAccent,
  },
  teal: {
    primary: '#0D9488',
    primaryContainer: '#CCFBF1',
    heroAccent: '#5EEAD4',
  },
};

export function createAppTheme(accent: AccentId): MD3Theme {
  const accentConfig = accentColors[accent];

  return {
    ...MD3LightTheme,
    colors: {
      ...MD3LightTheme.colors,
      primary: accentConfig.primary,
      onPrimary: palette.onPrimary,
      primaryContainer: accentConfig.primaryContainer,
      onPrimaryContainer: palette.ink,
      secondaryContainer: palette.surfaceMuted,
      onSecondaryContainer: palette.ink,
      background: palette.background,
      onBackground: palette.ink,
      surface: palette.surface,
      onSurface: palette.ink,
      surfaceVariant: palette.surfaceMuted,
      onSurfaceVariant: palette.muted,
      outline: palette.border,
      outlineVariant: palette.border,
      error: palette.error,
      onError: palette.onPrimary,
      inverseSurface: palette.ink,
      inverseOnSurface: palette.surface,
    },
  };
}
