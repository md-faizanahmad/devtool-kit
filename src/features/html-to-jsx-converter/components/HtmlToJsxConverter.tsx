import {
  ArrowRight,
  Check,
  Clipboard,
  Copy,
  Download,
  RotateCcw,
  Trash2,
  WandSparkles,
} from 'lucide-react';
import { useState } from 'react';
import { useHtmlToJsx } from '../hooks/useHtmlToJsx';

const HTML_EXAMPLES = [
  {
    label: 'Simple Card',
    value: `<div class="card">
  <img src="/image.png" alt="Product" />
  <h2>Product Title</h2>
  <p>Product description goes here.</p>
  <button class="primary-btn">Learn More</button>
</div>`,
  },
  {
    label: 'Form',
    value: `<form class="contact-form">
  <label for="email">Email Address</label>
  <input
    type="email"
    id="email"
    placeholder="Enter your email"
    required
  />
  <button type="submit">Submit</button>
</form>`,
  },
  {
    label: 'Navigation',
    value: `<nav class="navbar">
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</nav>`,
  },
];

const HtmlToJsxConverter = () => {
  const { html, setHtml, result, options, updateOption, convert, clear } =
    useHtmlToJsx();

  const [hasConverted, setHasConverted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedExample, setSelectedExample] = useState('');

  const handleInputChange = (value: string) => {
    setHtml(value);
    setHasConverted(false);
    setCopied(false);
    setSelectedExample('');
  };

  const handleConvert = () => {
    convert();
    setHasConverted(true);
    setCopied(false);
  };

  const handleClear = () => {
    clear();
    setHasConverted(false);
    setCopied(false);
    setSelectedExample('');
  };

  const handleCopy = async () => {
    if (!result.jsx) return;

    try {
      await navigator.clipboard.writeText(result.jsx);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!result.jsx) return;

    const blob = new Blob([result.jsx], {
      type: 'text/plain;charset=utf-8',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'converted-component.jsx';

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const handleExampleSelect = (example: (typeof HTML_EXAMPLES)[number]) => {
    setHtml(example.value);
    setSelectedExample(example.label);
    setHasConverted(false);
    setCopied(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            HTML to JSX Converter
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Paste HTML, customize your preferences, and convert it into JSX.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClear}
          disabled={!html && !result.jsx}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-input disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Trash2 size={15} />
          Clear all
        </button>
      </div>

      {/* Examples */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-text-secondary">Try an example:</span>

        {HTML_EXAMPLES.map((example) => (
          <button
            key={example.label}
            type="button"
            onClick={() => handleExampleSelect(example)}
            className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${
              selectedExample === example.label
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border text-text-secondary hover:bg-input'
            }`}
          >
            {example.label}
          </button>
        ))}
      </div>

      {/* Conversion Options */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-input/30 p-4">
        <div className="flex items-center gap-2">
          <label htmlFor="quote-style" className="text-sm text-text-secondary">
            Quotes
          </label>

          <select
            id="quote-style"
            value={options.quoteStyle}
            onChange={(event) => {
              updateOption(
                'quoteStyle',
                event.target.value as 'single' | 'double',
              );
              setHasConverted(false);
              setCopied(false);
            }}
            className="rounded-lg border border-border bg-input px-3 py-2 text-sm text-text-primary outline-none focus:border-primary"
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
            onChange={(event) => {
              updateOption('indentSize', Number(event.target.value));
              setHasConverted(false);
              setCopied(false);
            }}
            className="rounded-lg border border-border bg-input px-3 py-2 text-sm text-text-primary outline-none focus:border-primary"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary">
          <input
            type="checkbox"
            checked={options.useFragment}
            onChange={(event) => {
              updateOption('useFragment', event.target.checked);
              setHasConverted(false);
              setCopied(false);
            }}
            className="accent-primary"
          />
          Wrap in React Fragment
        </label>
      </div>

      {/* Editor Panels */}
      <div
        className={`grid gap-5 ${
          hasConverted ? 'lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {/* HTML Input */}
        <section className="min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                HTML Input
              </h3>
              <p className="text-xs text-text-secondary">
                Paste or edit your HTML markup
              </p>
            </div>

            <span className="rounded-md bg-input px-2 py-1 text-xs text-text-secondary">
              {html.length} characters
            </span>
          </div>

          <textarea
            id="html-input"
            value={html}
            onChange={(event) => handleInputChange(event.target.value)}
            placeholder={`Paste your HTML here...

Example:
<div class="container">
  <h1>Hello World</h1>
  <button class="btn">Click me</button>
</div>`}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            className="min-h-80 w-full resize-y rounded-xl border border-border bg-input p-4 font-mono text-sm leading-6 text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-primary"
          />

          <p className="text-xs text-text-secondary">
            You can paste complete HTML snippets or individual elements.
          </p>
        </section>

        {/* JSX Output */}
        {hasConverted && (
          <section className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">
                  JSX Output
                </h3>
                <p className="text-xs text-text-secondary">
                  Converted React-compatible markup
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!result.jsx}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-input disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!result.jsx}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-input disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download size={15} />
                  Download
                </button>
              </div>
            </div>

            {result.error ? (
              <div
                className="flex min-h-80 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/5 p-5 text-center"
                role="alert"
              >
                <p className="text-sm text-red-500">{result.error}</p>
              </div>
            ) : (
              <textarea
                id="jsx-output"
                value={result.jsx}
                readOnly
                spellCheck={false}
                className="min-h-80 w-full resize-y rounded-xl border border-border bg-input p-4 font-mono text-sm leading-6 text-text-primary outline-none"
              />
            )}

            {result.jsx && (
              <p className="text-xs text-text-secondary">
                {result.jsx.length} characters generated
              </p>
            )}
          </section>
        )}
      </div>

      {/* Conversion Error */}
      {!hasConverted && result.error && (
        <p className="text-sm text-red-500" role="alert">
          {result.error}
        </p>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleConvert}
          disabled={!html.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <WandSparkles size={16} />
          Convert to JSX
          <ArrowRight size={15} />
        </button>

        {hasConverted && result.jsx && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-input"
          >
            <Clipboard size={15} />
            Copy JSX
          </button>
        )}

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-input"
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>
    </div>
  );
};

export default HtmlToJsxConverter;
