import { useState } from 'react';
import {
  Play,
  RotateCcw,
  Code2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

import CssToolbar from './components/CssToolbar';
import CssEditor from './components/CssEditor';
import CssOutput from './components/CssOutput';

import { formatCss } from './utils/formatCss';
import { minifyCss } from './utils/minifyCss';
import { validateCss } from './utils/validateCss';
import { convertCssToScss } from './utils/convertCssToScss';

import type { CssOperation } from './css-toolkit-types';
import BackToTools from '@/shared/BackToTools';
import AppLayout from '@/components/layout/AppLayout';

const CssToolkit = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [activeOperation, setActiveOperation] =
    useState<CssOperation>('format');
  const [error, setError] = useState<string | null>(null);
  const [hasProcessed, setHasProcessed] = useState(false);

  const handleProcess = async () => {
    if (!input.trim()) {
      setError('Please enter CSS code first.');
      setOutput('');
      setHasProcessed(false);
      return;
    }

    try {
      setError(null);

      let result = '';

      switch (activeOperation) {
        case 'format':
          result = await formatCss(input);
          break;

        case 'minify':
          result = minifyCss(input);
          break;

        case 'validate': {
          const validation = await validateCss(input);

          result = validation.isValid
            ? 'CSS is valid. No syntax errors found.'
            : validation.errors.join('\n');
          break;
        }

        case 'scss':
          result = convertCssToScss(input);
          break;
      }

      setOutput(result);
      setHasProcessed(true);
    } catch (err) {
      setOutput('');
      setHasProcessed(false);
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  const handleReset = () => {
    setInput('');
    setOutput('');
    setError(null);
    setHasProcessed(false);
  };

  const handleOperationChange = (operation: CssOperation) => {
    setActiveOperation(operation);
    setInput('');
    setOutput('');
    setError(null);
    setHasProcessed(false);
  };

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <BackToTools />

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Code2 size={22} />
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-text-primary">
                CSS Toolkit
              </h1>
              <p className="mt-1 text-sm text-text-secondary">
                Format, minify, validate and convert CSS into SCSS.
              </p>
            </div>
          </div>

          <span className="w-fit  px-3 py-1 text-xs text-text-secondary">
            4 CSS utilities
          </span>
        </div>

        {/* Operation selector */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-text-primary">
            Select operation
          </h2>

          <CssToolbar
            activeOperation={activeOperation}
            onOperationChange={handleOperationChange}
          />
        </section>

        {/* Editor */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-text-primary">
              CSS Input
            </h2>

            <button
              type="button"
              onClick={handleReset}
              disabled={!input && !output}
              className="flex items-center gap-1.5 text-xs text-text-secondary transition-colors hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={13} />
              Clear all
            </button>
          </div>

          <CssEditor value={input} onChange={setInput} />
        </section>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleProcess}
            disabled={!input.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play size={16} />
            Process CSS
          </button>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-500"
          >
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {/* Output - visible after processing */}
        {hasProcessed && !error && (
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              {activeOperation === 'validate' ? (
                <CheckCircle2 size={17} className="text-green-500" />
              ) : (
                <Code2 size={17} className="text-primary" />
              )}

              <h2 className="text-sm font-semibold text-text-primary">
                {activeOperation === 'scss'
                  ? 'SCSS Output'
                  : 'Processed Output'}
              </h2>
            </div>

            <CssOutput
              value={output}
              title={activeOperation === 'scss' ? 'SCSS' : 'Result'}
            />
          </section>
        )}
      </div>
    </AppLayout>
  );
};

export default CssToolkit;
