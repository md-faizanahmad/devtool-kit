import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import type { ColorTheme, ThemeExportFormat } from '../color-studio.types';
import { exportTheme } from '../utils/theme-export';

interface ThemeExportProps {
  theme: ColorTheme;
  initialFormat?: ThemeExportFormat;
}

const EXPORT_OPTIONS: {
  label: string;
  value: ThemeExportFormat;
  extension: string;
}[] = [
  { label: 'CSS Variables', value: 'css', extension: 'css' },
  { label: 'Tailwind CSS', value: 'tailwind', extension: 'js' },
  { label: 'JSON Tokens', value: 'json', extension: 'json' },
];

export default function ThemeExport({
  theme,
  initialFormat = 'css',
}: ThemeExportProps) {
  const [format, setFormat] = useState<ThemeExportFormat>(initialFormat);
  const [copied, setCopied] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const selectedOption = EXPORT_OPTIONS.find(
    (option) => option.value === format,
  )!;

  const generatedCode = exportTheme(theme, format);

  const handleFormatChange = (nextFormat: ThemeExportFormat) => {
    setFormat(nextFormat);
    setCopied(false);
    setDownloadError('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setDownloadError('');

      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setDownloadError('Unable to copy code. Please copy it manually.');
    }
  };

  const handleDownload = () => {
    try {
      const blob = new Blob([generatedCode], {
        type: format === 'json' ? 'application/json' : 'text/plain',
      });

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');

      const safeName =
        theme.name
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-') || 'custom-theme';

      anchor.href = url;
      anchor.download = `${safeName}.${selectedOption.extension}`;

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDownloadError('');
    } catch {
      setDownloadError('Unable to download the generated file.');
    }
  };

  return (
    <section className="space-y-4 rounded-xl border border-border p-4 sm:p-5">
      <div>
        <h2 className="font-semibold text-text">Export Theme</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Choose your preferred format, then copy or download your generated
          theme.
        </p>
      </div>

      <div
        className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        role="group"
        aria-label="Export format"
      >
        {EXPORT_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => handleFormatChange(option.value)}
            aria-pressed={format === option.value}
            className={`min-h-11 rounded-lg border px-3 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              format === option.value
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border text-text-secondary hover:bg-input hover:text-text'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-text">
            Generated Output
          </span>
          <span className="text-xs text-text-secondary">
            {selectedOption.extension.toUpperCase()} format
          </span>
        </div>

        <pre className="max-h-105 min-h-48 overflow-auto rounded-lg border border-border bg-input p-4 text-xs leading-6 text-text sm:text-sm">
          <code>{generatedCode}</code>
        </pre>
      </div>

      {downloadError && (
        <p className="text-sm text-danger" role="alert">
          {downloadError}
        </p>
      )}

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text transition hover:bg-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Download size={16} />
          Download File
        </button>
      </div>
    </section>
  );
}
