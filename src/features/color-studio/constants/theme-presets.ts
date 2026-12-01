import type { ColorTheme } from '../color-studio.types';

export const DEFAULT_LIGHT_THEME: ColorTheme = {
  name: 'Default Light',
  mode: 'light',
  colors: {
    primary: '#6366F1',
    secondary: '#64748B',
    background: '#FFFFFF',
    surface: '#F8FAFC',
    text: '#0F172A',
    mutedText: '#64748B',
    border: '#E2E8F0',
    success: '#16A34A',
    warning: '#D97706',
    danger: '#DC2626',
  },
};

export const DEFAULT_DARK_THEME: ColorTheme = {
  name: 'Default Dark',
  mode: 'dark',
  colors: {
    primary: '#818CF8',
    secondary: '#94A3B8',
    background: '#0F172A',
    surface: '#1E293B',
    text: '#F8FAFC',
    mutedText: '#94A3B8',
    border: '#334155',
    success: '#4ADE80',
    warning: '#FBBF24',
    danger: '#F87171',
  },
};

export const THEME_PRESETS: ColorTheme[] = [
  DEFAULT_LIGHT_THEME,
  DEFAULT_DARK_THEME,
];
