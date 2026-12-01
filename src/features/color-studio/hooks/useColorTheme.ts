import { useState } from 'react';
import type { ColorTheme, ThemeColors } from '../color-studio.types';
import {
  DEFAULT_DARK_THEME,
  DEFAULT_LIGHT_THEME,
} from '../constants/theme-presets';

export const useColorTheme = () => {
  const [theme, setTheme] = useState<ColorTheme>(DEFAULT_LIGHT_THEME);

  const updateColor = (key: keyof ThemeColors, value: string) => {
    setTheme((currentTheme) => ({
      ...currentTheme,
      colors: {
        ...currentTheme.colors,
        [key]: value,
      },
    }));
  };

  const updateThemeName = (name: string) => {
    setTheme((currentTheme) => ({
      ...currentTheme,
      name,
    }));
  };

  const switchMode = (mode: 'light' | 'dark') => {
    const preset = mode === 'light' ? DEFAULT_LIGHT_THEME : DEFAULT_DARK_THEME;

    setTheme((currentTheme) => ({
      ...preset,
      name: currentTheme.name,
    }));
  };

  const resetTheme = () => {
    setTheme(theme.mode === 'light' ? DEFAULT_LIGHT_THEME : DEFAULT_DARK_THEME);
  };

  return {
    theme,
    updateColor,
    updateThemeName,
    switchMode,
    resetTheme,
  };
};
