import { minify } from 'csso';

export const minifyCss = (css: string): string => {
  return minify(css).css;
};
