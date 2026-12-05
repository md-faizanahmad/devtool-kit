export type CssOperation = 'format' | 'minify' | 'validate' | 'scss';

export interface CssToolkitState {
  input: string;
  output: string;
  activeOperation: CssOperation;
  error: string | null;
}

export interface CssOperationOption {
  label: string;
  value: CssOperation;
  description: string;
}

export interface CssValidationResult {
  isValid: boolean;
  errors: string[];
}
