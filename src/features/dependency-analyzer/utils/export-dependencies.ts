import type { DependencyAnalysis } from '../dependency.types';

export type DependencyExportFormat = 'json' | 'csv';

export function exportDependencies(
  analysis: DependencyAnalysis,
  format: DependencyExportFormat,
): string {
  if (format === 'json') {
    return JSON.stringify(analysis, null, 2);
  }

  const headers = ['Package', 'Version', 'Type'];

  const rows = analysis.dependencies.map((dependency) => [
    dependency.name,
    dependency.version,
    dependency.type,
  ]);

  return [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','),
    )
    .join('\n');
}
