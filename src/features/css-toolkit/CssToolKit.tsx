import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

import CssToolbar from './components/CssToolbar';
import CssEditor from './components/CssEditor';
import CssOutput from './components/CssOutput';

import { formatCss } from './utils/formatCss';
import { minifyCss } from './utils/minifyCss';
import { validateCss } from './utils/validateCss';
import { convertCssToScss } from './utils/convertCssToScss';
import type { CssOperation } from './css-toolkit-types';

const CssToolkit = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [activeOperation, setActiveOperation] =
    useState<CssOperation>('format');
  const [error, setError] = useState<string | null>(null);

  const handleProcess = async () => {
    if (!input.trim()) {
      setError('Please enter CSS code first.');
      setOutput('');
      return;
    }

    try {
      setError(null);

      switch (activeOperation) {
        case 'format':
          setOutput(await formatCss(input));
          break;

        case 'minify':
          setOutput(minifyCss(input));
          break;

        case 'validate': {
          const result = await validateCss(input);

          setOutput(
            result.isValid
              ? 'CSS is valid. No syntax errors found.'
              : result.errors.join('\n'),
          );
          break;
        }

        case 'scss':
          setOutput(convertCssToScss(input));
          break;
      }
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  const handleReset = () => {
    setInput('');
    setOutput('');
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">
          CSS Toolkit
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Format, minify, validate and convert CSS into SCSS.
        </p>
      </div>

      <CssToolbar
        activeOperation={activeOperation}
        onOperationChange={(operation) => {
          setActiveOperation(operation);
          setOutput('');
          setError(null);
        }}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CssEditor value={input} onChange={setInput} />

        <CssOutput
          value={output}
          title={activeOperation === 'scss' ? 'SCSS Output' : 'Output'}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-text-secondary hover:bg-surface-secondary"
        >
          <RotateCcw size={16} />
          Reset
        </button>

        <button
          type="button"
          onClick={handleProcess}
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          <Play size={16} />
          Process CSS
        </button>
      </div>
    </div>
  );
};

export default CssToolkit;
