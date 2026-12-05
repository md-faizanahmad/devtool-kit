import prettier from 'prettier/standalone';
import cssPlugin from 'prettier/plugins/postcss';
import type { CssValidationResult } from '../css-toolkit-types';

export const validateCss = async (
  css: string,
): Promise<CssValidationResult> => {
  try {
    await prettier.format(css, {
      parser: 'css',
      plugins: [cssPlugin],
    });

    return {
      isValid: true,
      errors: [],
    };
  } catch (error) {
    return {
      isValid: false,
      errors: [error instanceof Error ? error.message : 'Invalid CSS syntax.'],
    };
  }
};
