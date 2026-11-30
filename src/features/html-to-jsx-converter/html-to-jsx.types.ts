export type JSXQuoteStyle = 'single' | 'double';

export interface HtmlToJsxOptions {
  quoteStyle: JSXQuoteStyle;
  indentSize: number;
  useFragment: boolean;
}

export interface HtmlToJsxResult {
  jsx: string;
  error: string | null;
}
