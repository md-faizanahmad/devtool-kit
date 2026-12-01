import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { ColorTheme, ThemeExportFormat } from '../color-studio.types';
import { exportTheme } from '../utils/theme-export';

interface ThemeExportProps {
  theme: ColorTheme;
}

const EXPORT_OPTIONS: {
  label: string;
  value: ThemeExportFormat;
}[] = [
  { label: 'CSS Variables', value: 'css' },
  { label: 'Tailwind Config', value: 'tailwind' },
  { label: 'JSON Tokens', value: 'json' },
];

export default function ThemeExport({ theme }: ThemeExportProps) {
  const [format, setFormat] = useState<ThemeExportFormat>('css');
  const [copied, setCopied] = useState(false);

  const generatedCode = exportTheme(theme, format);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="space-y-4 rounded-xl border border-border p-4">
      <div>
        <h3 className="font-semibold text-text">Export Theme</h3>
        <p className="mt-1 text-sm text-text-secondary">
          Generate reusable theme code for your project.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {EXPORT_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              setFormat(option.value);
              setCopied(false);
            }}
            aria-pressed={format === option.value}
            className={`rounded-lg border px-3 py-2 text-sm transition ${
              format === option.value
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border text-text-secondary hover:bg-input'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <pre className="max-h-80 overflow-auto rounded-lg bg-input p-4 text-xs leading-6 text-text">
          <code>{generatedCode}</code>
        </pre>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? 'Copied!' : 'Copy Code'}
      </button>
    </section>
  );
}
