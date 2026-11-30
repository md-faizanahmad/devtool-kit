import { useState } from 'react';
import type { HtmlToJsxOptions, HtmlToJsxResult } from '../html-to-jsx.types';
import { convertHtmlToJsx } from '../utils/html-to-jsx';

const DEFAULT_OPTIONS: HtmlToJsxOptions = {
  quoteStyle: 'double',
  indentSize: 2,
  useFragment: false,
};

export const useHtmlToJsx = () => {
  const [html, setHtml] = useState('');
  const [result, setResult] = useState<HtmlToJsxResult>({
    jsx: '',
    error: null,
  });
  const [options, setOptions] = useState<HtmlToJsxOptions>(DEFAULT_OPTIONS);

  const convert = () => {
    const conversionResult = convertHtmlToJsx(html, options);
    setResult(conversionResult);
  };

  const updateOption = <K extends keyof HtmlToJsxOptions>(
    key: K,
    value: HtmlToJsxOptions[K],
  ) => {
    setOptions((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const clear = () => {
    setHtml('');
    setResult({ jsx: '', error: null });
  };

  return {
    html,
    setHtml,
    result,
    options,
    updateOption,
    convert,
    clear,
  };
};
