export type ThemePreference = 'light' | 'dark' | 'system';
export type AppThemeMode = 'light' | 'dark';

const lightColors = {
  accent: '#D6A84F',
  accentSoft: '#F1D58A',
  background: '#F8FAFC',
  backgroundAlt: '#FFFFFF',
  border: '#E5E7EB',
  borderSoft: '#F1F5F9',
  borderStrong: '#CBD5E1',
  card: '#FFFFFF',
  danger: '#DC2626',
  darkTop: '#071014',
  elevated: '#FFFFFF',
  gold: '#D6A84F',
  muted: '#94A3B8',
  mutedStrong: '#64748B',
  overlay: 'rgba(15, 23, 42, 0.35)',
  primary: '#14B8A6',
  primaryMuted: '#5EEAD4',
  primarySoft: '#DDF8EF',
  success: '#49D3A0',
  surface: '#FFFFFF',
  teal: '#14B8A6',
  tealSoft: '#49D3A0',
  patientProfileIcon: '#0F766E',
  text: '#111827',
  textSecondary: '#64748B',
  textSoft: '#64748B',
  subtle: '#F1F5F9',
  warning: '#D97706'
};

const darkColors = {
  accent: '#FBBF24',
  accentSoft: '#FCD34D',
  background: '#0F172A',
  backgroundAlt: '#111827',
  border: '#334155',
  borderSoft: '#263244',
  borderStrong: '#475569',
  card: '#1E293B',
  danger: '#F87171',
  darkTop: '#0F172A',
  elevated: '#243044',
  gold: '#FBBF24',
  muted: '#94A3B8',
  mutedStrong: '#94A3B8',
  overlay: 'rgba(15, 23, 42, 0.65)',
  primary: '#14B8A6',
  primaryMuted: '#5EEAD4',
  primarySoft: 'rgba(20, 184, 166, 0.14)',
  success: '#49D3A0',
  surface: '#111827',
  teal: '#14B8A6',
  tealSoft: '#5EEAD4',
  patientProfileIcon: '#7DD3C7',
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textSoft: '#CBD5E1',
  subtle: '#243044',
  warning: '#FBBF24'
};

export const lightTheme = {
  colors: lightColors,
  mode: 'light' as const
};

export const darkTheme = {
  colors: darkColors,
  mode: 'dark' as const
};

export type AppTheme = typeof lightTheme | typeof darkTheme;
export type AppThemeColors = typeof lightColors;
