import type { ColorTheme, ThemeExportFormat } from '../color-studio.types';

const toKebabCase = (value: string): string =>
  value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export const generateCssVariables = (theme: ColorTheme): string => {
  const variables = Object.entries(theme.colors)
    .map(([key, value]) => `  --color-${toKebabCase(key)}: ${value};`)
    .join('\n');

  return `:root {\n${variables}\n}`;
};

export const generateTailwindTheme = (theme: ColorTheme): string => {
  const colors = Object.entries(theme.colors)
    .map(([key, value]) => `      '${toKebabCase(key)}': '${value}',`)
    .join('\n');

  return `export default {
  theme: {
    extend: {
      colors: {
${colors}
      },
    },
  },
};`;
};

export const generateJsonTheme = (theme: ColorTheme): string => {
  return JSON.stringify(theme, null, 2);
};

export const exportTheme = (
  theme: ColorTheme,
  format: ThemeExportFormat,
): string => {
  switch (format) {
    case 'tailwind':
      return generateTailwindTheme(theme);
    case 'json':
      return generateJsonTheme(theme);
    default:
      return generateCssVariables(theme);
  }
};
