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
    <section className="w-full space-y-4">
      <div>
        <h2 className="text-base font-semibold text-text">Export Theme</h2>
        <p className="mt-1 text-xs text-text-secondary">
          Choose a format to copy or download your generated theme.
        </p>
      </div>

      {/* Export Formats */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Export format"
      >
        {EXPORT_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => handleFormatChange(option.value)}
            aria-pressed={format === option.value}
            className={`min-h-9 px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              format === option.value
                ? 'bg-primary text-white'
                : 'bg-input text-text-secondary hover:text-text'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Generated Code */}
      <div className="min-w-0 space-y-2">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-medium text-text">Generated Output</h3>

          <span className="shrink-0 text-xs text-text-secondary">
            .{selectedOption.extension}
          </span>
        </div>

        <pre className="max-h-105 min-h-48 overflow-auto bg-input p-3 text-xs leading-6 text-text sm:p-4 sm:text-sm">
          <code>{generatedCode}</code>
        </pre>
      </div>

      {downloadError && (
        <p className="text-xs text-danger" role="alert">
          {downloadError}
        </p>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-10 items-center justify-center gap-2 bg-primary px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex min-h-10 items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Download size={15} />
          Download File
        </button>
      </div>
    </section>
  );
}
