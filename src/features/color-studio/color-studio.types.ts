export type ColorFormat = 'hex' | 'rgb' | 'hsl';

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  success: string;
  warning: string;
  danger: string;
}

export interface ColorTheme {
  name: string;
  mode: 'light' | 'dark';
  colors: ThemeColors;
}

export type ThemeExportFormat = 'css' | 'tailwind' | 'json';
