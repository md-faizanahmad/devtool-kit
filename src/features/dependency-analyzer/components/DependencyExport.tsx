import { useState } from 'react';
import { Download } from 'lucide-react';
import type { DependencyAnalysis } from '../dependency.types';
import {
  exportDependencies,
  type DependencyExportFormat,
} from '../utils/export-dependencies';

interface DependencyExportProps {
  analysis: DependencyAnalysis;
}

export default function DependencyExport({ analysis }: DependencyExportProps) {
  const [format, setFormat] = useState<DependencyExportFormat>('json');
  const [error, setError] = useState('');

  const handleDownload = () => {
    try {
      const content = exportDependencies(analysis, format);
      const blob = new Blob([content], {
        type:
          format === 'json' ? 'application/json' : 'text/csv;charset=utf-8;',
      });

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const safeName =
        analysis.packageName
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-') || 'dependencies';

      anchor.href = url;
      anchor.download = `${safeName}-dependencies.${format}`;

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setError('');
    } catch {
      setError('Unable to export dependency analysis.');
    }
  };

  return (
    <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-sm font-semibold text-text">Export Analysis</h2>
        <p className="mt-1 text-xs text-text-secondary">
          Download your dependency report.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="dependency-export-format" className="sr-only">
          Export format
        </label>

        <select
          id="dependency-export-format"
          value={format}
          onChange={(event) =>
            setFormat(event.target.value as DependencyExportFormat)
          }
          className="h-9 border-b border-border bg-transparent px-2 text-xs text-text outline-none focus:border-primary"
        >
          <option value="json">JSON</option>
          <option value="csv">CSV</option>
        </select>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex min-h-9 items-center justify-center gap-2 bg-primary px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Download size={14} />
          Download
        </button>
      </div>

      {error && (
        <p className="text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
