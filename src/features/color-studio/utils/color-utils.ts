import type { ColorFormat } from '../color-studio.types';

const HEX_REGEX = /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

export const isValidHex = (color: string): boolean => {
  return HEX_REGEX.test(color.trim());
};

export const normalizeHex = (color: string): string => {
  const hex = color.trim().replace(/^#/, '');

  if (!isValidHex(hex)) {
    throw new Error('Invalid HEX color');
  }

  const expanded =
    hex.length === 3
      ? hex
          .split('')
          .map((char) => char + char)
          .join('')
      : hex;

  return `#${expanded.toUpperCase()}`;
};

export const hexToRgb = (color: string): string => {
  const hex = normalizeHex(color).slice(1);

  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);

  return `rgb(${red}, ${green}, ${blue})`;
};

export const hexToHsl = (color: string): string => {
  const hex = normalizeHex(color).slice(1);

  const red = parseInt(hex.slice(0, 2), 16) / 255;
  const green = parseInt(hex.slice(2, 4), 16) / 255;
  const blue = parseInt(hex.slice(4, 6), 16) / 255;

  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);

  let hue = 0;
  let saturation = 0;
  const lightness = (max + min) / 2;

  if (max !== min) {
    const difference = max - min;

    saturation =
      lightness > 0.5 ? difference / (2 - max - min) : difference / (max + min);

    switch (max) {
      case red:
        hue = (green - blue) / difference + (green < blue ? 6 : 0);
        break;
      case green:
        hue = (blue - red) / difference + 2;
        break;
      default:
        hue = (red - green) / difference + 4;
    }

    hue /= 6;
  }

  return `hsl(${Math.round(hue * 360)}, ${Math.round(
    saturation * 100,
  )}%, ${Math.round(lightness * 100)}%)`;
};

export const convertColor = (color: string, format: ColorFormat): string => {
  switch (format) {
    case 'rgb':
      return hexToRgb(color);
    case 'hsl':
      return hexToHsl(color);
    default:
      return normalizeHex(color);
  }
};
