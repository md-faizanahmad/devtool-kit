import prettier from 'prettier/standalone';
import cssPlugin from 'prettier/plugins/postcss';

export const formatCss = async (css: string): Promise<string> => {
  return prettier.format(css, {
    parser: 'css',
    plugins: [cssPlugin],
    tabWidth: 2,
    semi: true,
    singleQuote: false,
  });
};
