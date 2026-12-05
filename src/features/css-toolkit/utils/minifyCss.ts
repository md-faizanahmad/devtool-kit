import { transform } from 'lightningcss';

export const minifyCss = (css: string): string => {
  const result = transform({
    filename: 'input.css',
    code: new TextEncoder().encode(css),
    minify: true,
  });

  return new TextDecoder().decode(result.code);
};
