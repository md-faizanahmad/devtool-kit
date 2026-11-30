import { ArrowRightLeft, Copy, RotateCcw, Trash2 } from 'lucide-react';
import { useHtmlToJsx } from '../hooks/useHtmlToJsx';

const HtmlToJsxConverter = () => {
  const { html, setHtml, result, options, updateOption, convert, clear } =
    useHtmlToJsx();

  const copyResult = async () => {
    if (!result.jsx) return;

    await navigator.clipboard.writeText(result.jsx);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-text-primary">
          HTML to JSX Converter
        </h2>

        <button
          type="button"
          onClick={clear}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary hover:bg-input"
        >
          <Trash2 size={16} />
          Clear
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="html-input"
            className="text-sm font-medium text-text-primary"
          >
            HTML Input
          </label>

          <textarea
            id="html-input"
            value={html}
            onChange={(event) => setHtml(event.target.value)}
            placeholder='<div class="container"><h1>Hello World</h1></div>'
            spellCheck={false}
            className="min-h-72 w-full resize-y rounded-xl border border-border bg-input p-4 font-mono text-sm text-text-primary outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="jsx-output"
              className="text-sm font-medium text-text-primary"
            >
              JSX Output
            </label>

            <button
              type="button"
              onClick={copyResult}
              disabled={!result.jsx}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary hover:bg-input disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Copy size={15} />
              Copy
            </button>
          </div>

          <textarea
            id="jsx-output"
            value={result.jsx}
            readOnly
            placeholder="Converted JSX will appear here..."
            spellCheck={false}
            className="min-h-72 w-full resize-y rounded-xl border border-border bg-input p-4 font-mono text-sm text-text-primary outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border p-4">
        <div className="flex items-center gap-2">
          <label htmlFor="quote-style" className="text-sm text-text-secondary">
            Quotes
          </label>

          <select
            id="quote-style"
            value={options.quoteStyle}
            onChange={(event) =>
              updateOption(
                'quoteStyle',
                event.target.value as 'single' | 'double',
              )
            }
            className="rounded-lg border border-border bg-input px-3 py-2 text-sm text-text-primary"
          >
            <option value="double">Double</option>
            <option value="single">Single</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="indent-size" className="text-sm text-text-secondary">
            Indentation
          </label>

          <select
            id="indent-size"
            value={options.indentSize}
            onChange={(event) =>
              updateOption('indentSize', Number(event.target.value))
            }
            className="rounded-lg border border-border bg-input px-3 py-2 text-sm text-text-primary"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input
            type="checkbox"
            checked={options.useFragment}
            onChange={(event) =>
              updateOption('useFragment', event.target.checked)
            }
            className="accent-primary"
          />
          Wrap in React Fragment
        </label>
      </div>

      {result.error && (
        <p className="text-sm text-red-500" role="alert">
          {result.error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={convert}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
        >
          <ArrowRightLeft size={16} />
          Convert to JSX
        </button>

        <button
          type="button"
          onClick={() => {
            clear();
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm text-text-secondary hover:bg-input"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
    </div>
  );
};

export default HtmlToJsxConverter;
