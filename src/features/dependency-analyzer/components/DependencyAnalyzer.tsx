import { useDependencyAnalyzer } from '../hooks/useDependencyAnalyzer';
import PackageFileUpload from './PackageFileUpload';
import DependencyOverview from './DependencyOverview';
import DependencyList from './DependencyList';
import DependencyExport from './DependencyExport';

export default function DependencyAnalyzer() {
  const { analysis, error, fileName, analyzePackage, resetAnalysis } =
    useDependencyAnalyzer();

  return (
    <div className="w-full space-y-8">
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-text">
            Analyze Dependencies
          </h2>
          <p className="mt-1 text-xs text-text-secondary">
            Upload your package.json to inspect project dependencies.
          </p>
        </div>

        <PackageFileUpload onFileSelect={analyzePackage} />
      </section>

      {error && (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}

      {analysis && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-text-secondary">
              Analyzed file: {fileName}
            </p>

            <button
              type="button"
              onClick={resetAnalysis}
              className="text-xs font-medium text-text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Clear analysis
            </button>
          </div>

          <DependencyOverview analysis={analysis} />

          <DependencyList dependencies={analysis.dependencies} />

          <DependencyExport analysis={analysis} />
        </>
      )}
    </div>
  );
}
